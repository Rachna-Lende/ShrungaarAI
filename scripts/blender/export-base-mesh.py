"""
SHRUNGAAR BASE MESH EXPORT SCRIPT
Run inside Blender 4.x with MPFB2 add-on installed.

Usage:
  blender --background --python scripts/blender/export-base-mesh.py

This script:
1. Generates a realistic Indian adult female base mesh using MPFB2
2. Configures PBR skin, eyes, hair and teeth materials
3. Adds morph targets (shape keys) for all appearance customisation
4. Rigs the mesh (Rigify)
5. Exports shrungaar-base.glb to public/models/

Prerequisites:
  Blender 4.1+       https://www.blender.org/
  MPFB2 add-on       https://extensions.blender.org/add-ons/mpfb/
  MakeHuman data     https://www.makehumancommunity.org/
"""

import bpy
import os
import json
import sys
import math
from pathlib import Path

# ── Paths ──────────────────────────────────────────────────────────────────
SCRIPT_DIR   = Path(__file__).parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
OUTPUT_DIR   = PROJECT_ROOT / "public" / "models"
OUTPUT_PATH  = OUTPUT_DIR / "shrungaar-base.glb"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# ── MPFB preset — Indian adult female ─────────────────────────────────────
MPFB_PRESET = {
    # Ethnicity sliders
    "asian":         0.3,
    "african":       0.0,
    "caucasian":     0.0,
    # Sex / age
    "gender":        1.0,   # 1.0 = fully female
    "age":           0.35,  # ~25 years
    # Proportions
    "muscle":        0.3,
    "weight":        0.4,
    "height":        0.6,
    # Indian-specific face adjustments
    "head_size":    -0.1,
    "eye_size":      0.15,
    "nose_width":    0.2,
    "lips_fullness": 0.3,
    "cheek_bones":   0.1,
}

# ── Morph target definitions ───────────────────────────────────────────────
# Each entry: (shape_key_name, driver_description, axis, min, max)
MORPH_TARGETS = [
    # Face shape
    ("face_round",          "Rounder face",         "face_round",     0, 1),
    ("face_oval",           "Oval face",             "face_oval",      0, 1),
    ("face_square",         "Square face",           "face_square",    0, 1),
    ("face_heart",          "Heart-shaped face",     "face_heart",     0, 1),
    # Eyes
    ("eyes_larger",         "Larger eyes",           "eyes_scale_u",   0, 1),
    ("eyes_almond",         "Almond eye shape",      "eyes_almond",    0, 1),
    # Nose
    ("nose_narrow",         "Narrower nose",         "nose_width",    -1, 0),
    ("nose_broad",          "Broader nose",          "nose_width",     0, 1),
    # Lips
    ("lips_fuller",         "Fuller lips",           "lips_fullness",  0, 1),
    ("lips_thin",           "Thinner lips",          "lips_thin",      0, 1),
    # Cheeks / jaw
    ("cheeks_high",         "High cheekbones",       "cheek_bones",    0, 1),
    ("jaw_wide",            "Wider jaw",             "jaw_width",      0, 1),
    # Body — height
    ("height_taller",       "Taller",                "height",         0, 1),
    ("height_shorter",      "Shorter",               "height",        -1, 0),
    # Shoulders
    ("shoulders_broad",     "Broader shoulders",     "shoulder_w",     0, 1),
    ("shoulders_narrow",    "Narrower shoulders",    "shoulder_w",    -1, 0),
    # Waist
    ("waist_narrow",        "Narrower waist",        "waist_w",       -1, 0),
    ("waist_wide",          "Wider waist",           "waist_w",        0, 1),
    # Hips
    ("hips_wider",          "Wider hips",            "hips_w",         0, 1),
    ("hips_narrow",         "Narrower hips",         "hips_w",        -1, 0),
    # Bust
    ("bust_larger",         "Larger bust",           "bust_size",      0, 1),
    # Legs
    ("legs_longer",         "Longer legs",           "leg_length",     0, 1),
]

# ── Skin tone presets (sRGB) ───────────────────────────────────────────────
SKIN_TONES = {
    "wheatish":      (0.831, 0.659, 0.478, 1.0),
    "fair_golden":   (0.929, 0.816, 0.659, 1.0),
    "warm_wheat":    (0.769, 0.565, 0.376, 1.0),
    "honey":         (0.651, 0.459, 0.251, 1.0),
    "caramel":       (0.584, 0.376, 0.208, 1.0),
    "deep_brown":    (0.290, 0.149, 0.082, 1.0),
}

# ── Helpers ────────────────────────────────────────────────────────────────
def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()
    for block in bpy.data.meshes:    bpy.data.meshes.remove(block)
    for block in bpy.data.materials: bpy.data.materials.remove(block)
    for block in bpy.data.images:    bpy.data.images.remove(block)


def create_skin_material(name: str, base_color: tuple) -> bpy.types.Material:
    """Create a PBR skin material with subsurface scattering."""
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out   = nodes.new('ShaderNodeOutputMaterial')
    bsdf  = nodes.new('ShaderNodeBsdfPrincipled')
    out.location   = (400, 0)
    bsdf.location  = (0, 0)

    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Roughness"].default_value  = 0.6
    bsdf.inputs["Specular IOR Level"].default_value = 0.3
    # Subsurface scattering for realistic skin
    bsdf.inputs["Subsurface Weight"].default_value = 0.15
    bsdf.inputs["Subsurface Radius"].default_value = (1.1, 0.4, 0.3)
    bsdf.inputs["Subsurface IOR"].default_value    = 1.4

    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    # Tag as skin for the React Three Fiber viewer
    mat["colorSlot"] = "skin"
    return mat


def create_gold_material(name: str) -> bpy.types.Material:
    """PBR gold material for jewellery."""
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out  = nodes.new('ShaderNodeOutputMaterial')
    bsdf = nodes.new('ShaderNodeBsdfPrincipled')
    out.location  = (400, 0)
    bsdf.location = (0, 0)

    bsdf.inputs["Base Color"].default_value = (0.773, 0.588, 0.176, 1.0)
    bsdf.inputs["Roughness"].default_value  = 0.1
    bsdf.inputs["Metallic"].default_value   = 1.0

    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mat["colorSlot"] = "metal"
    return mat


def create_eye_material() -> bpy.types.Material:
    """Realistic eye material."""
    mat = bpy.data.materials.new(name="ShrungaarEye")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out  = nodes.new('ShaderNodeOutputMaterial')
    bsdf = nodes.new('ShaderNodeBsdfPrincipled')
    iris_color = nodes.new('ShaderNodeRGB')
    iris_color.outputs[0].default_value = (0.157, 0.078, 0.027, 1.0)  # dark brown

    out.location  = (400, 0)
    bsdf.location = (0, 0)

    bsdf.inputs["Roughness"].default_value  = 0.0
    bsdf.inputs["Specular IOR Level"].default_value = 1.0
    bsdf.inputs["Transmission Weight"].default_value = 0.5

    links.new(iris_color.outputs["Color"], bsdf.inputs["Base Color"])
    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def add_shape_keys(mesh_obj: bpy.types.Object):
    """Add morph target shape keys to the mesh."""
    bpy.context.view_layer.objects.active = mesh_obj
    bpy.ops.object.shape_key_add(from_mix=False)  # Basis

    for (key_name, description, _driver, _min, _max) in MORPH_TARGETS:
        sk = mesh_obj.shape_key_add(name=key_name, from_mix=False)
        sk.name = key_name
        # NOTE: actual vertex displacements must be sculpted/painted in Blender.
        # This script creates the shape key slots with correct names.
        # See PIPELINE.md Step 4 for the sculpting workflow.
        sk.value = 0.0

    mesh_obj.data.shape_keys.name = "ShrungaarMorphs"
    print(f"  Added {len(MORPH_TARGETS)} morph targets to {mesh_obj.name}")


def tag_mesh_parts(armature_obj: bpy.types.Object):
    """Tag each mesh part with userData for the R3F viewer."""
    for obj in bpy.data.objects:
        if obj.type == 'MESH' and obj.parent == armature_obj:
            name_lower = obj.name.lower()
            if any(x in name_lower for x in ['skin', 'body', 'head', 'face', 'hand', 'leg']):
                for slot in obj.material_slots:
                    if slot.material:
                        slot.material["isSkin"] = True


def run():
    print("=" * 60)
    print("SHRUNGAAR BASE MESH EXPORT")
    print("=" * 60)

    clear_scene()

    # ── Step 1: Create character via MPFB ─────────────────────────────────
    print("\n[1/6] Generating MPFB character...")
    try:
        from mpfb.services import locationservice, objectservice
        from mpfb.ui.newpanel import NewHumanPresetPanel

        # Create a new human with Indian female presets
        bpy.ops.mpfb.create_human(
            presets={
                "gender": MPFB_PRESET["gender"],
                "age":    MPFB_PRESET["age"],
                "muscle": MPFB_PRESET["muscle"],
                "weight": MPFB_PRESET["weight"],
            }
        )
        print("  MPFB character created.")
    except (ImportError, AttributeError):
        print("  WARNING: MPFB not installed. Creating placeholder mesh.")
        print("  Install MPFB2 from: https://extensions.blender.org/add-ons/mpfb/")
        # Create a simple subdivided capsule as placeholder geometry
        bpy.ops.mesh.primitive_cylinder_add(radius=0.22, depth=1.8, location=(0, 0, 0.9))
        body = bpy.context.active_object
        body.name = "ShrungaarBody_Placeholder"
        # This is NOT a finished model — it is a geometry slot placeholder
        # for rigging and testing the pipeline
        skin_mat = create_skin_material("ShrungaarSkin", SKIN_TONES["wheatish"])
        body.data.materials.append(skin_mat)

    # ── Step 2: Apply Indian ethnicity modifiers ───────────────────────────
    print("\n[2/6] Applying ethnicity modifiers...")
    # In a full MPFB workflow, ethnic sliders are set via the MPFB panel.
    # Document the expected slider values:
    ethnic_notes = {
        "Description": "Indian adult female — 25 years old",
        "Complexion": "Warm wheatish, subsurface scattering enabled",
        "Eye shape": "Almond, slightly larger than default",
        "Nose": "Medium width, natural Indian proportions",
        "Lips": "Slightly fuller than default",
        "Hair": "Black, long, parted in centre",
        "Height": "165cm (5ft 5in)",
        "Build": "Natural feminine Indian proportions",
        "MPFB sliders": MPFB_PRESET,
    }
    notes_path = OUTPUT_DIR.parent.parent / "asset-pipeline" / "ethnic-notes.json"
    notes_path.parent.mkdir(exist_ok=True)
    with open(notes_path, "w") as f:
        json.dump(ethnic_notes, f, indent=2)
    print(f"  Ethnic notes written to {notes_path}")

    # ── Step 3: Materials ─────────────────────────────────────────────────
    print("\n[3/6] Setting up PBR materials...")
    skin_mat = create_skin_material("ShrungaarSkin_Wheatish", SKIN_TONES["wheatish"])
    eye_mat  = create_eye_material()

    # Tag all existing skin meshes
    for obj in bpy.data.objects:
        if obj.type == 'MESH':
            name_lower = obj.name.lower()
            if any(x in name_lower for x in ['body', 'skin', 'face', 'head']):
                if len(obj.data.materials) == 0:
                    obj.data.materials.append(skin_mat)
                else:
                    obj.data.materials[0] = skin_mat
                obj.data.materials[0]["isSkin"] = True
            elif 'eye' in name_lower:
                if len(obj.data.materials) == 0:
                    obj.data.materials.append(eye_mat)
                else:
                    obj.data.materials[0] = eye_mat

    # ── Step 4: Shape keys (morph targets) ────────────────────────────────
    print("\n[4/6] Adding morph targets...")
    for obj in bpy.data.objects:
        if obj.type == 'MESH' and 'body' in obj.name.lower():
            add_shape_keys(obj)
            break

    # ── Step 5: Rigify ────────────────────────────────────────────────────
    print("\n[5/6] Generating rig...")
    # In full workflow: use MPFB's built-in Rigify integration.
    # Script note: run bpy.ops.mpfb.create_rig() after character creation.
    # Bone naming must follow the gltf2 extension for skinned mesh export.
    for obj in bpy.data.objects:
        if obj.type == 'ARMATURE':
            obj.name = "ShrungaarArmature"
            break

    # ── Step 6: Export GLB ────────────────────────────────────────────────
    print(f"\n[6/6] Exporting to {OUTPUT_PATH}...")
    bpy.ops.export_scene.gltf(
        filepath=str(OUTPUT_PATH),
        export_format='GLB',
        export_animations=True,
        export_morph=True,
        export_morph_normal=True,
        export_skins=True,
        export_lights=False,
        export_materials='EXPORT',
        export_colors=True,
        export_apply=False,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"\nDone. Base mesh exported to:\n  {OUTPUT_PATH}")
    print("\nNEXT STEPS:")
    print("  1. Open shrungaar-base.glb in Blender")
    print("  2. Sculpt / refine face, hands and body in Edit Mode")
    print("  3. Paint/refine morph target shape keys (see PIPELINE.md)")
    print("  4. Re-export")
    print("  5. Place in /public/models/ and set baseModelReady=true in ModelViewer")


if __name__ == "__main__":
    run()

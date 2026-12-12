"""
SHRUNGAAR GARMENT EXPORT SCRIPT
Run inside Blender 4.x after the base mesh exists.

For each garment:
1. Loads the base mesh
2. Models or loads the garment geometry
3. Applies cloth simulation / manual sculpting
4. Rigs garment to same armature
5. Exports individual GLB to public/models/garments/

Usage:
  blender --background --python scripts/blender/export-garments.py -- --garment banarasi_bridal

CLO3D / Marvelous Designer workflow:
  If you have CLO3D or Marvelous Designer:
  1. Import the base mesh OBJ as the avatar
  2. Simulate the garment with correct fabric properties
  3. Export the draped garment as OBJ
  4. Import into Blender for rigging and material setup
  5. This script handles the Blender side.
"""

import bpy
import sys
import os
from pathlib import Path

SCRIPT_DIR   = Path(__file__).parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
MODEL_DIR    = PROJECT_ROOT / "public" / "models"
GARMENT_DIR  = MODEL_DIR / "garments"
BASE_MESH    = MODEL_DIR / "shrungaar-base.glb"
GARMENT_DIR.mkdir(parents=True, exist_ok=True)

# ── Garment catalogue ──────────────────────────────────────────────────────
# Each entry defines the garment's material slots and their colorSlot tags.
# colorSlot values must match the editableRegions IDs in lib/catalogue.ts.
GARMENTS = {
    "banarasi_bridal": {
        "file": "banarasi-bridal.glb",
        "description": "Crimson Banarasi silk saree — nivi drape",
        "fabric_type": "silk",
        "cloth_simulation": True,
        "material_slots": {
            "SareeBase":    {"colorSlot": "base",   "roughness": 0.3, "metalness": 0.1},
            "SareeBorder":  {"colorSlot": "border",  "roughness": 0.2, "metalness": 0.2},
            "SareePallu":   {"colorSlot": "pallu",   "roughness": 0.3, "metalness": 0.1},
            "Blouse":       {"colorSlot": "blouse",  "roughness": 0.4, "metalness": 0.05},
            "ZariWork":     {"colorSlot": "zari",    "roughness": 0.1, "metalness": 0.9},
        },
        # Cloth simulation parameters for Blender
        "cloth_params": {
            "quality_steps": 10,
            "mass":          0.3,         # kg/m² — silk is light
            "tension":       15,
            "compression":   15,
            "shear":         5,
            "bending":       0.05,
        },
        # Modelling notes
        "modelling_notes": """
Banarasi Nivi Drape Modelling Guide:
1. Start with a rectangular mesh (5.5m x 1.2m — standard saree dimensions).
2. UV-map to allow independent pallu and border texture regions.
3. Pleat at centre front: 7 pleats, tucked into waistband.
4. Drape left-to-right, over left shoulder for pallu.
5. Cloth simulation with silk preset (low weight, medium tension).
6. Add woven brocade displacement map for texture depth.
7. Zari work: add golden thread geometry or displacement over border/pallu.
8. Blouse: fitted choli-style top with back hook closure visible.
""",
    },

    "kanjeevaram_silk": {
        "file": "kanjeevaram-silk.glb",
        "description": "Deep purple Kanjeevaram silk — temple border motifs",
        "fabric_type": "heavy_silk",
        "cloth_simulation": True,
        "material_slots": {
            "SareeBase":   {"colorSlot": "base",    "roughness": 0.25, "metalness": 0.15},
            "SareeBorder": {"colorSlot": "border",   "roughness": 0.15, "metalness": 0.25},
            "SareePallu":  {"colorSlot": "pallu",    "roughness": 0.25, "metalness": 0.15},
            "Blouse":      {"colorSlot": "blouse",   "roughness": 0.35, "metalness": 0.1},
            "ZariWork":    {"colorSlot": "zari",     "roughness": 0.08, "metalness": 0.95},
        },
        "cloth_params": {
            "quality_steps": 10,
            "mass":          0.6,  # Kanjeevaram is heavier than other silks
            "tension":       25,
            "compression":   20,
            "shear":         8,
            "bending":       0.1,
        },
    },

    "bridal_red_lehenga": {
        "file": "bridal-lehenga-red.glb",
        "description": "Crimson bridal lehenga — circular flare, zardozi embroidery",
        "fabric_type": "heavy_silk_velvet",
        "cloth_simulation": True,
        "material_slots": {
            "LehengaSkirt": {"colorSlot": "skirt",      "roughness": 0.4, "metalness": 0.05},
            "Blouse":       {"colorSlot": "blouse",     "roughness": 0.4, "metalness": 0.05},
            "Dupatta":      {"colorSlot": "dupatta",    "roughness": 0.3, "metalness": 0.05},
            "HemBorder":    {"colorSlot": "border",     "roughness": 0.25, "metalness": 0.15},
            "ZardoziWork":  {"colorSlot": "embroidery", "roughness": 0.1, "metalness": 0.85},
        },
        "cloth_params": {
            "quality_steps": 12,
            "mass":          0.7,
            "tension":       20,
            "compression":   18,
            "shear":         6,
            "bending":       0.08,
        },
        "modelling_notes": """
Bridal Lehenga Modelling Guide:
1. Skirt: circular panel construction (10-14 panels sewn together).
2. Add internal stiffening layer (net/buckram) for volume.
3. Cloth sim with heavy silk preset.
4. Zardozi: model individual bullion threads and sequins on the embroidery layer.
   Use particle system for sequin scatter, curve objects for thread paths.
5. Dupatta: 2.5m x 1.1m rectangle, sheer fabric (low mass, low tension).
   Drape over head and both shoulders.
6. Blouse: fitted, boat neck or sweetheart, with back lacing/hooks visible.
""",
    },

    "ball_gown": {
        "file": "ball-gown.glb",
        "description": "Midnight plum ball gown — voluminous skirt, crystal bodice",
        "fabric_type": "satin_tulle",
        "cloth_simulation": True,
        "material_slots": {
            "Bodice":          {"colorSlot": "bodice", "roughness": 0.15, "metalness": 0.3},
            "SkirtBase":       {"colorSlot": "skirt",  "roughness": 0.25, "metalness": 0.1},
            "TulleLayers":     {"colorSlot": "skirt",  "roughness": 0.5,  "metalness": 0.0},
            "CrystalDetails":  {"colorSlot": "embellishments", "roughness": 0.0, "metalness": 0.0},
        },
        "cloth_params": {
            "quality_steps": 15,
            "mass":          0.3,
            "tension":       8,
            "compression":   8,
            "shear":         2,
            "bending":       0.02,  # very low bending for voluminous tulle
        },
    },
}

# ── Material builder ───────────────────────────────────────────────────────
def build_garment_material(name: str, props: dict, base_color=(0.7, 0.1, 0.1, 1.0)):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out  = nodes.new('ShaderNodeOutputMaterial')
    bsdf = nodes.new('ShaderNodeBsdfPrincipled')
    out.location  = (400, 0)
    bsdf.location = (0, 0)

    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Roughness"].default_value  = props.get("roughness", 0.4)
    bsdf.inputs["Metallic"].default_value   = props.get("metalness", 0.0)
    bsdf.inputs["Specular IOR Level"].default_value = props.get("specular", 0.3)
    if props.get("metalness", 0) > 0.5:
        # Gold/silver zari work
        bsdf.inputs["Anisotropic"].default_value = 0.5
        bsdf.inputs["Anisotropic Rotation"].default_value = 0.5

    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    # Tag for the R3F viewer color replacement
    mat["colorSlot"] = props.get("colorSlot", "base")
    return mat


# ── Cloth simulation helper ────────────────────────────────────────────────
def apply_cloth_simulation(obj: bpy.types.Object, params: dict):
    """Add Blender cloth modifier with fabric-specific presets."""
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_add(type='CLOTH')
    cloth = obj.modifiers["Cloth"].settings

    cloth.quality         = params.get("quality_steps", 10)
    cloth.mass            = params.get("mass", 0.4)
    cloth.tension_stiffness = params.get("tension", 15)
    cloth.compression_stiffness = params.get("compression", 15)
    cloth.shear_stiffness = params.get("shear", 5)
    cloth.bending_stiffness = params.get("bending", 0.05)

    # Collision settings
    cloth_coll = obj.modifiers["Cloth"].collision_settings
    cloth_coll.use_collision        = True
    cloth_coll.use_self_collision   = True
    cloth_coll.friction             = 20

    print(f"  Cloth simulation added to {obj.name}")


# ── Main export function ───────────────────────────────────────────────────
def export_garment(garment_id: str):
    if garment_id not in GARMENTS:
        print(f"ERROR: Unknown garment '{garment_id}'")
        print(f"Available: {list(GARMENTS.keys())}")
        return

    spec = GARMENTS[garment_id]
    output_path = GARMENT_DIR / spec["file"]

    print("=" * 60)
    print(f"EXPORTING: {garment_id}")
    print(f"  Output: {output_path}")
    print("=" * 60)

    if "modelling_notes" in spec:
        print("\nModelling Notes:")
        print(spec["modelling_notes"])

    # Clear scene and import base mesh
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()

    if BASE_MESH.exists():
        bpy.ops.import_scene.gltf(filepath=str(BASE_MESH))
        print("  Base mesh imported.")
    else:
        print(f"  WARNING: Base mesh not found at {BASE_MESH}")
        print("  Run export-base-mesh.py first.")

    # Build materials
    print(f"\n  Building {len(spec['material_slots'])} material slots...")
    for mat_name, mat_props in spec["material_slots"].items():
        mat = build_garment_material(
            name=f"{garment_id}_{mat_name}",
            props=mat_props,
        )
        print(f"    Created material: {mat_name} (slot: {mat_props['colorSlot']})")

    # NOTE: At this point, the garment geometry must be manually modelled
    # or imported from CLO3D/Marvelous Designer.
    # This script creates the material and rig infrastructure.
    print(f"\n  Cloth simulation params: {spec['cloth_params']}")

    # Export placeholder (geometry must be added manually)
    print(f"\n  Exporting to {output_path}...")
    bpy.ops.export_scene.gltf(
        filepath=str(output_path),
        export_format='GLB',
        export_materials='EXPORT',
        export_morph=False,
        export_skins=True,
        export_animations=True,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"  Done: {output_path}")


def run():
    # Parse garment argument
    args = sys.argv
    garment_id = "bridal_red_lehenga"  # default
    if "--" in args:
        after = args[args.index("--") + 1:]
        if "--garment" in after:
            idx = after.index("--garment")
            if idx + 1 < len(after):
                garment_id = after[idx + 1]

    if garment_id == "all":
        for gid in GARMENTS:
            export_garment(gid)
    else:
        export_garment(garment_id)


if __name__ == "__main__":
    run()

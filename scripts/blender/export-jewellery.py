"""
SHRUNGAAR JEWELLERY EXPORT SCRIPT
Run inside Blender 4.x.

Usage:
  blender --background --python scripts/blender/export-jewellery.py -- --piece kundan_choker
  blender --background --python scripts/blender/export-jewellery.py -- --piece all

Each jewellery piece is a separate GLB with two named material slots:
  - metal  (gold / silver / rose-gold)
  - stone  (ruby / emerald / diamond / meenakari enamel)

The React Three Fiber viewer replaces these at runtime by userData.material tag.
"""

import bpy
import sys
from pathlib import Path
import math

SCRIPT_DIR   = Path(__file__).parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
JEWELLERY_DIR = PROJECT_ROOT / "public" / "models" / "jewellery"
JEWELLERY_DIR.mkdir(parents=True, exist_ok=True)

# ── Jewellery catalogue ────────────────────────────────────────────────────
# Each entry: file, description, geometry notes, material slots
JEWELLERY = {
    "kundan_choker": {
        "file": "kundan-choker.glb",
        "description": "Kundan choker — 5cm wide, 7 rows of stones, yellow gold base",
        "region": "neck",
        "attachment_bone": "neck",    # bone name in the base armature
        "attachment_offset": (0, 0.03, 1.72),  # xyz offset from bone head
        "material_slots": {
            "KundanMetal": {"tag": "metal", "default": (0.773, 0.588, 0.176, 1.0), "metalness": 1.0, "roughness": 0.1},
            "KundanStone": {"tag": "stone", "default": (0.698, 0.071, 0.071, 1.0), "metalness": 0.0, "roughness": 0.05},
        },
        "geometry_notes": """
Kundan Choker Modelling Guide:
1. Base: curved band mesh conforming to neck radius (~6cm).
2. Kundan cells: array of oval bezier-curve outlines extruded 1mm.
   Each cell is a bezel setting filled with a flat gem (Kundan style = foil-backed glass).
3. Rows: 5-7 rows of decreasing width, graduated necklace style.
4. Back: hook-and-string closure visible from behind.
5. Pendant (optional): central larger Kundan drop with pearl chain.
Poly count target: 8,000-15,000 triangles (viewer budget).
""",
    },

    "temple_necklace": {
        "file": "temple-necklace.glb",
        "description": "South Indian temple necklace — lakshmi coin pendants, ruby accents",
        "region": "neck",
        "attachment_bone": "neck",
        "attachment_offset": (0, 0.04, 1.65),
        "material_slots": {
            "TempleMetal": {"tag": "metal", "default": (0.773, 0.588, 0.176, 1.0), "metalness": 0.95, "roughness": 0.12},
            "TempleStone": {"tag": "stone", "default": (0.698, 0.071, 0.071, 1.0), "metalness": 0.0, "roughness": 0.04},
        },
        "geometry_notes": """
Temple Necklace Modelling Guide:
1. Chain: individual loop links — use array modifier with curve.
2. Lakshmi coins: circular disc (3cm diameter) with embossed relief.
   Model one coin, array horizontally (5-7 coins).
3. Ruby drops: oval cabochon gems hanging from each coin.
4. Granulation beads: tiny gold spheres clustered at joins.
5. Length: sits at 40cm (chest level on the model).
Poly count target: 12,000-20,000 triangles.
""",
    },

    "rani_haar": {
        "file": "rani-haar.glb",
        "description": "Rani haar — 90cm opera length, emerald drops, diamond spacers",
        "region": "neck",
        "attachment_bone": "spine_02",
        "attachment_offset": (0, 0.05, 1.45),
        "material_slots": {
            "RaaniMetal":   {"tag": "metal", "default": (0.773, 0.588, 0.176, 1.0), "metalness": 0.95, "roughness": 0.1},
            "RaaniEmerald": {"tag": "stone", "default": (0.133, 0.545, 0.133, 1.0), "metalness": 0.0, "roughness": 0.03},
        },
        "geometry_notes": """
Rani Haar Modelling Guide:
1. Opera-length chain (90cm): interlocking oval links, 3mm each.
2. Emerald drops: marquise-cut emerald gems (1cm), hanging every 4cm.
3. Diamond rondelle spacers between emerald drops.
4. Central pendant: large emerald (2cm) surrounded by diamond halo.
5. Doubles over itself when worn — model in natural fall position.
Poly count target: 18,000-25,000 triangles.
""",
    },

    "jhumka_classic": {
        "file": "jhumka-classic.glb",
        "description": "Classic gold jhumka — dome base, hanging bells, pearl drops",
        "region": "ears",
        "attachment_bone": "ear.L",
        "attachment_offset": (-0.08, 0.0, 1.73),
        "is_paired": True,  # mirror for right ear
        "material_slots": {
            "JhumkaMetal": {"tag": "metal", "default": (0.773, 0.588, 0.176, 1.0), "metalness": 0.95, "roughness": 0.12},
            "JhumkaPearl": {"tag": "stone", "default": (0.95, 0.95, 0.9, 1.0), "metalness": 0.0, "roughness": 0.1},
        },
        "geometry_notes": """
Classic Jhumka Modelling Guide:
1. Stud top: flat circular disc (1.5cm) with granulation border.
2. Dome (jhumka body): hemisphere 2cm diameter, granulation rows.
3. Hanging bells: 5-7 small teardrop bells on chain fringe.
4. Pearl drops: 3mm pearl hanging from each bell.
5. Hook fitting: earring post or fishhook visible at top.
6. Model LEFT ear piece only — mirror in script for right ear.
Poly count target: 4,000-6,000 triangles per piece (×2 for pair).
""",
    },

    "chandbali": {
        "file": "chandbali.glb",
        "description": "Chandbali earring — crescent moon shape, polki diamonds",
        "region": "ears",
        "attachment_bone": "ear.L",
        "attachment_offset": (-0.09, 0.0, 1.73),
        "is_paired": True,
        "material_slots": {
            "ChandbaliMetal": {"tag": "metal", "default": (0.773, 0.588, 0.176, 1.0), "metalness": 0.95, "roughness": 0.1},
            "ChandbaliStone": {"tag": "stone", "default": (0.9, 0.9, 1.0, 1.0), "metalness": 0.0, "roughness": 0.02},
        },
    },

    "maangtikka_simple": {
        "file": "maangtikka-simple.glb",
        "description": "Classic maang tikka — small pendant, sits at hair parting",
        "region": "head",
        "attachment_bone": "head",
        "attachment_offset": (0, -0.01, 1.92),
        "material_slots": {
            "TikkaMetal": {"tag": "metal", "default": (0.773, 0.588, 0.176, 1.0), "metalness": 0.95, "roughness": 0.12},
            "TikkaStone": {"tag": "stone", "default": (0.698, 0.071, 0.071, 1.0), "metalness": 0.0, "roughness": 0.04},
        },
        "geometry_notes": """
Maang Tikka Modelling Guide:
1. Chain: 10cm delicate link chain running along hair parting.
2. Pendant: round medallion (2cm) with central stone, Kundan border.
3. Pin: decorative pin fitting at top (clips into hair).
4. Central stone: round ruby or emerald cabochon.
Poly count target: 2,000-4,000 triangles.
""",
    },

    "matha_patti": {
        "file": "matha-patti.glb",
        "description": "Matha patti — full forehead headpiece with central tikka",
        "region": "head",
        "attachment_bone": "head",
        "attachment_offset": (0, -0.02, 1.90),
        "material_slots": {
            "MathaMetal": {"tag": "metal", "default": (0.773, 0.588, 0.176, 1.0), "metalness": 0.95, "roughness": 0.1},
            "MathaStone": {"tag": "stone", "default": (0.698, 0.071, 0.071, 1.0), "metalness": 0.0, "roughness": 0.04},
        },
    },

    "gold_bangles": {
        "file": "gold-bangles.glb",
        "description": "Set of 6 gold bangles — right wrist, 2.5mm diameter",
        "region": "wrist",
        "attachment_bone": "hand.R",
        "attachment_offset": (0.3, 0.0, 1.35),
        "material_slots": {
            "BangleMetal": {"tag": "metal", "default": (0.773, 0.588, 0.176, 1.0), "metalness": 0.95, "roughness": 0.1},
            "BangleStone": {"tag": "stone", "default": (0.9, 0.9, 1.0, 1.0), "metalness": 0.0, "roughness": 0.02},
        },
        "geometry_notes": """
Bangles Modelling Guide:
1. Single bangle: torus (outer radius 3cm, tube 0.25cm).
2. Stack 6 bangles with 1mm spacing.
3. Slight rotation variation (5-10°) on each for natural look.
4. Engraving detail: simple floral pattern on outer surface (normal map).
5. Apply to right wrist bone; left wrist can be mirrored independently.
Poly count target: 1,500 triangles per bangle × 6 = 9,000 total.
""",
    },

    "kamarbandh": {
        "file": "kamarbandh.glb",
        "description": "Waist belt (kamarbandh) — broad ornamental belt, lotus motifs",
        "region": "waist",
        "attachment_bone": "pelvis",
        "attachment_offset": (0, 0.0, 1.05),
        "material_slots": {
            "BeltMetal": {"tag": "metal", "default": (0.773, 0.588, 0.176, 1.0), "metalness": 0.95, "roughness": 0.12},
            "BeltStone": {"tag": "stone", "default": (0.133, 0.545, 0.133, 1.0), "metalness": 0.0, "roughness": 0.04},
        },
    },

    "payal": {
        "file": "payal.glb",
        "description": "Silver anklet (payal) — both ankles, bell drops",
        "region": "ankles",
        "attachment_bone": "foot.R",
        "attachment_offset": (0.07, 0.0, 0.08),
        "is_paired": True,
        "material_slots": {
            "PayalMetal": {"tag": "metal", "default": (0.75, 0.75, 0.75, 1.0), "metalness": 0.95, "roughness": 0.15},
            "PayalBell":  {"tag": "stone", "default": (0.75, 0.75, 0.75, 1.0), "metalness": 0.95, "roughness": 0.15},
        },
    },
}

# ── Material builder ───────────────────────────────────────────────────────
def build_jewellery_material(name: str, props: dict) -> bpy.types.Material:
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out  = nodes.new('ShaderNodeOutputMaterial')
    bsdf = nodes.new('ShaderNodeBsdfPrincipled')
    out.location  = (400, 0)
    bsdf.location = (0, 0)

    bsdf.inputs["Base Color"].default_value = props["default"]
    bsdf.inputs["Metallic"].default_value   = props["metalness"]
    bsdf.inputs["Roughness"].default_value  = props["roughness"]

    if props["metalness"] > 0.5:
        # Gold / silver — anisotropic highlight
        bsdf.inputs["Anisotropic"].default_value = 0.4
    else:
        # Gemstone — transmission for sparkle
        bsdf.inputs["Transmission Weight"].default_value = 0.8
        bsdf.inputs["IOR"].default_value = 2.42  # diamond IOR

    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mat["colorSlot"] = props["tag"]  # read by R3F viewer
    return mat


# ── Export function ────────────────────────────────────────────────────────
def export_piece(piece_id: str):
    if piece_id not in JEWELLERY:
        print(f"ERROR: Unknown piece '{piece_id}'")
        return

    spec = JEWELLERY[piece_id]
    output_path = JEWELLERY_DIR / spec["file"]

    print("=" * 60)
    print(f"EXPORTING: {piece_id}")
    print(f"  {spec['description']}")
    print(f"  Output: {output_path}")

    if "geometry_notes" in spec:
        print("\nGeometry Notes:")
        print(spec["geometry_notes"])

    # Clear scene
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()

    # Build materials
    for mat_name, mat_props in spec["material_slots"].items():
        mat = build_jewellery_material(
            name=f"{piece_id}_{mat_name}",
            props=mat_props,
        )
        print(f"  Material: {mat_name} (tag={mat_props['tag']})")

    # Attachment metadata — written to scene custom properties
    # R3F viewer reads these to position the piece on the armature
    bpy.context.scene["attachmentBone"]   = spec.get("attachment_bone", "")
    bpy.context.scene["attachmentOffset"] = list(spec.get("attachment_offset", [0, 0, 0]))
    bpy.context.scene["isPaired"]         = spec.get("is_paired", False)
    bpy.context.scene["region"]           = spec.get("region", "")

    # NOTE: Actual jewellery geometry must be modelled manually.
    # This script creates the material infrastructure and attachment metadata.
    # The attachment offset is read by the Three.js viewer to position the piece
    # on the correct bone of the base armature.

    print(f"\n  Exporting to {output_path}...")
    bpy.ops.export_scene.gltf(
        filepath=str(output_path),
        export_format='GLB',
        export_materials='EXPORT',
        export_extras=True,   # exports custom properties (attachment metadata)
        export_skins=False,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"  Done: {output_path}")


def run():
    args = sys.argv
    piece_id = "kundan_choker"
    if "--" in args:
        after = args[args.index("--") + 1:]
        if "--piece" in after:
            idx = after.index("--piece")
            if idx + 1 < len(after):
                piece_id = after[idx + 1]

    if piece_id == "all":
        for pid in JEWELLERY:
            export_piece(pid)
    else:
        export_piece(piece_id)


if __name__ == "__main__":
    run()

# Shrungaar Asset Production Pipeline

## Overview

This document is the complete asset brief for all 3D models required by the Shrungaar studio. The Three.js/R3F viewer infrastructure is already built and waiting for these GLB files.

## Tools Required

| Tool | Purpose | Download |
|------|---------|----------|
| Blender 4.1+ | All 3D work | blender.org |
| MPFB2 add-on | Indian female base mesh | extensions.blender.org/add-ons/mpfb/ |
| MakeHuman data | Ethnic morphs | makehumancommunity.org |
| CLO3D or Marvelous Designer | Cloth simulation | clo3d.com |
| Krita | Texture painting | krita.org |
| glTF Tools (VS Code) | GLB inspection | marketplace |

---

## Step 1 — Base Human Mesh

**Script:** `scripts/blender/export-base-mesh.py`  
**Output:** `public/models/shrungaar-base.glb`

### Character spec
- Indian adult female, 25 years old
- Height: 165 cm (5ft 5in)
- Build: natural Indian feminine proportions
- Skin: warm wheatish base (hex #D4A87A), PBR with subsurface scattering
- Eyes: dark brown almond shape, slightly larger
- Hair: black, long, centre-parted (can be a separate mesh or particle system)

### MPFB slider values
```
gender:       1.0   (fully female)
age:          0.35  (~25 years)
muscle:       0.3
weight:       0.4
height:       0.6
eye_size:     0.15  (slightly larger)
nose_width:   0.2
lips_fullness: 0.3
cheek_bones:  0.1
```

### Required shape keys (morph targets)
All 22 morph target slots are created by the script. After running the script, **sculpt the actual vertex displacements** in Blender for each shape key:

**Face:** `face_round`, `face_oval`, `face_square`, `face_heart`, `eyes_larger`, `eyes_almond`, `nose_narrow`, `nose_broad`, `lips_fuller`, `lips_thin`, `cheeks_high`, `jaw_wide`

**Body:** `height_taller`, `height_shorter`, `shoulders_broad`, `shoulders_narrow`, `waist_narrow`, `waist_wide`, `hips_wider`, `hips_narrow`, `bust_larger`, `legs_longer`

### Mesh tagging
- Skin meshes: set `userData.isSkin = true` on the material (script does this)
- Eye meshes: separate object named `ShrungaarEye`
- Teeth: separate object named `ShrungaarTeeth`
- Hair: separate object named `ShrungaarHair`

### Rig
Use Rigify (included in Blender). Run MPFB's built-in Rigify integration. Bone naming must follow the glTF2 spec for skinned mesh export.

---

## Step 2 — Garments

**Script:** `scripts/blender/export-garments.py -- --garment <id>`  
**Output:** `public/models/garments/<name>.glb`

### Production order (priority)
1. `bridal_red_lehenga` — most versatile, works for all bridal occasions
2. `banarasi_bridal` — most requested saree style
3. `kanjeevaram_silk` — South Indian bridal
4. `ball_gown` — western fashion
5. `pink_sangeet_lehenga`, `emerald_reception_lehenga`
6. Remaining sarees and suits

### CLO3D workflow (preferred)
1. Export base mesh as OBJ: `File > Export > OBJ` (with armature in rest pose)
2. Import OBJ into CLO3D as avatar
3. Simulate garment with fabric presets (silk/velvet/chiffon)
4. Export draped garment as OBJ
5. Import OBJ into Blender
6. Run export script to apply materials and export GLB

### Blender cloth simulation (alternative)
Each garment spec in `export-garments.py` includes cloth simulation parameters. After importing garment geometry:
1. Add Cloth modifier with the params from the script
2. Bake simulation (10-30 frames)
3. Apply modifier to freeze the draped shape
4. Export GLB

### Material colour slots
Each garment must have named material slots matching `colorSlot` tags in the script. The R3F viewer replaces colours at runtime by matching these tags:

| Tag | Description |
|-----|-------------|
| `base` | Main fabric body |
| `border` | Border/hem |
| `pallu` | Saree pallu (falling end) |
| `blouse` | Choli/blouse top |
| `zari` | Gold/silver threadwork |
| `embroidery` | Zardozi/resham embroidery |
| `dupatta` | Dupatta/veil |
| `skirt` | Lehenga skirt |
| `bodice` | Gown bodice |

---

## Step 3 — Jewellery

**Script:** `scripts/blender/export-jewellery.py -- --piece <id>`  
**Output:** `public/models/jewellery/<name>.glb`

### Production order
1. `kundan_choker` — most common bridal necklace
2. `jhumka_classic` — earrings, universal
3. `maangtikka_simple` — always worn with bridal look
4. `temple_necklace`, `rani_haar`
5. `gold_bangles`, `kamarbandh`, `payal`, `matha_patti`, `chandbali`

### Poly count budget (per piece)
| Type | Triangle budget |
|------|----------------|
| Necklace (choker) | 8,000–15,000 |
| Necklace (long) | 15,000–25,000 |
| Earring (per piece) | 4,000–6,000 |
| Maang tikka | 2,000–4,000 |
| Bangles (set) | 8,000–12,000 |
| Waist belt | 6,000–10,000 |
| Anklet | 3,000–5,000 |

### Material tags
All jewellery uses exactly two material slots:
- `metal` — gold / silver / rose-gold (high metalness, low roughness)
- `stone` — ruby / emerald / diamond / meenakari enamel (glass/gem IOR)

---

## Step 4 — Texture Maps

For each mesh, create in Krita or Substance Painter:

| Map | Resolution | Format |
|-----|-----------|--------|
| Base colour (albedo) | 2048×2048 | PNG |
| Normal map | 2048×2048 | PNG |
| Roughness/Metalness | 2048×2048 | PNG (R=roughness, G=unused, B=metalness) |
| Subsurface (skin only) | 1024×1024 | PNG |

Embed textures in the GLB (`export_image_format='JPEG'` for base colour, `'PNG'` for normals).

---

## Step 5 — Integration

Once a GLB is placed in `public/models/`:

1. Set `baseModelReady={true}` in `components/viewer/ModelViewer.tsx` (line ~130)
2. The asset-not-ready overlay disappears and the Three.js canvas renders

The viewer already handles:
- GLB loading with `useGLTF`
- Orbit controls (drag to rotate, scroll to zoom)
- Camera presets (Face / Upper Body / Full Body) with smooth transitions
- PBR studio lighting (key + fill + hair light + environment)
- Runtime colour replacement on `colorSlot`-tagged materials
- Morph target application from Zustand store
- Independent jewellery meshes loaded simultaneously

---

## File Locations

```
public/
  models/
    shrungaar-base.glb          ← base human mesh
    garments/
      banarasi-bridal.glb
      kanjeevaram-silk.glb
      paithani-nauvari.glb
      bridal-lehenga-red.glb
      sangeet-lehenga-pink.glb
      reception-lehenga-emerald.glb
      anarkali-floor.glb
      straight-suit.glb
      ball-gown.glb
    jewellery/
      kundan-choker.glb
      temple-necklace.glb
      rani-haar.glb
      jhumka-classic.glb
      chandbali.glb
      maangtikka-simple.glb
      matha-patti.glb
      gold-bangles.glb
      kamarbandh.glb
      payal.glb
```

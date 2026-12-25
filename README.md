# DIII-D anatomy

An interactive 3D study model of DIII-D, the tokamak of the DIII-D National Fusion Facility in San Diego, United States.

Open **index.html** in a browser with WebGL. No install, build step, account or server is needed. Keep `vendor/`, the CSS files, `data.js` and `machine.js` beside it. **DIII-D.html** is the same viewer in one portable file.

**Reference only.** Positions come from published files, reports and figures. Shapes that are not public are drawn as schematic and say so on their sheets. Do not use this model for engineering, installation or operation.

## What is drawn

One state of the machine: **April 2022**, with the first wall of shot 192185. That is after the helicon antenna went in (early 2020) and before the temporary armour tiles of the 2023 negative triangularity campaign. A value from another period says which period it belongs to.

The point of this machine is plasma shaping. 18 separate coils sit close to the vessel. The page shows two real plasmas in the same machine:

- **Positive triangularity (δ+)**: shot 147131, 13 March 2012. It is drawn inside the wall of 2022, and the page says so.
- **Negative triangularity (δ−)**: shot 192185, 21 April 2022.

The model has 17 parts: plasma, centre post tiles, upper and lower divertor, outer wall tiles, shaping coils, ohmic heating coil, toroidal field coil, external and in-vessel control coils, vacuum vessel, ports, supports, neutral beam boxes, electron cyclotron launchers, helicon antenna and divertor Thomson scattering.

## Look around

**Cutaway** opens two of six drawn vessel sectors. There, **δ+** and **δ−** switch the plasma, and **Currents** colours the 18 shaping coils by the direction of their current. **Turn the D around** shows the reversed shape with its currents. **Run guide** draws both shapes in cross-section with the current in every coil, then follows a pulse and the machine's history. **Explode** separates the systems. **Lawson** plots one DIII-D shot from 1997 and four other machines. **Install** lists the drawn joints with counts from the model. It is a reference and not a work instruction. Unknown values read "Awaiting owner data". **Documentation** downloads the tagged study reference as HTML. The cube menu changes between Colour, Greyscale, Blueprint and Hologram.

| Action | Mouse, touch or keyboard |
| --- | --- |
| Orbit | Drag, or focus the canvas and press the arrow keys |
| Pan | Right-drag, Shift-drag, or Shift with arrows |
| Zoom | Wheel, pinch, or + and − |
| Frame | Home icon or 0 |
| Find and inspect | / to search. Then I, double-click, or the arrow in the list |
| Hide the vacuum vessel | H, or the eye beside Cutaway |
| Plasma, shape, coil currents | P, D and M in Cutaway |
| Explode and spread | E, then [ or ] |
| Step through pieces | Comma and period |
| Take apart | T |
| Ghost other parts | G |
| Sheets while inspecting | Click a sub-part to open its sheet. S shows or hides all sheets, L tidies them, Z zooms to a sub-part |
| Voice, hand control | V, X |
| Step back | Esc. Backspace returns to the previous inspection |
| Panel width | Drag the divider, or focus it and press Left or Right |
| Share | Copy link. The link keeps the part, step, shape, currents, theme and camera |
| Phone | Scroll down for the record. **Diagram** returns to the view |

In a link, `cut=1` opens the cutaway, `shape=nt` shows the reversed D and `coils=1` turns the current colours on.

Hand input loads MediaPipe on demand and uses the camera locally. Voice uses the browser speech service, which may send audio off the device. Both need explicit activation.

## Evidence

Every value on the page carries a tag. The full list with links is under **Sources**.

| Tag | Meaning |
| --- | --- |
| Published · S1 to S16 | Read in that source. A value read off a figure says so |
| Derived | Worked out from tagged values, with the arithmetic shown |
| Assumed | Describes this drawing, not the machine |
| Awaiting owner data | No public value was found, so none is given |

Where two sources disagree, both are listed and nothing is averaged.

- **From published files:** corner points of the 18 shaping coils and 122 ohmic heating turns, vessel outline, first wall, both plasma edges and the coil currents.
- **Read off a figure (±5 cm):** toroidal coil outline and its joints.
- **From text:** counts, sizes and radii of the control coils, beamline angles, helicon modules, laser radius.
- **Schematic:** ports and their bolted covers, toroidal bundle width, tile joints and thickness, divertor supports, pump, coil cases and clamps, support frame, beam boxes and their aim, launchers, and the places of coils, launchers and antenna around the ring.
- **Checked:** the listed coil currents, together with the plasma current, give the published magnetic flux at the plasma edge to within 0.1% of the flux span.
- Machine angles are drawn clockwise from above, with 0° on the +X axis. That direction is a drawing convention.

## Open data gaps

- Port schedule: number (about 100 or about 120), sizes, places and users
- Width of the toroidal field coil bundles, and the joint hardware
- Conductor sizes of the shaping coils
- Exact position of the in-vessel control coils
- Places around the ring: control coils, electron cyclotron launchers, helicon antenna, Thomson laser
- Beam tangency radii, and size of the beam boxes
- Cryopump sizes and positions
- Date the tungsten-coated V-shaped upper slot went in. The wall file of April 2022 shows a flat slot
- Volume and weight of the vessel
- Outline and dates of the 2023 armour tiles
- A triple product for either plasma drawn here
- Slant of coil F7. The file used here gives 5 cm over its height. The FreeGS code draws a much stronger slant
- Fasteners, seals, torques and any installation sequence

## Checks

You need Node 22 or newer and Chrome, Edge or Chromium. Run one browser suite at a time. On Windows, `CHECK_FLAGS=--use-angle=d3d11` uses the graphics card and is much faster.

```sh
node checks/check-data.mjs data.js --cite-file index.html --cite-file data.js --release
node checks/check.mjs . checks/smoke.json out/smoke
node checks/check.mjs . checks/parity.json out/parity
node checks/gate/matrix.mjs --themes lab,greyscale,blueprint,dark --states checks/states.json --drawn-elsewhere plasma --numbered-ok > out/gate.json
node checks/check.mjs . out/gate.json out/gate
node checks/pack.mjs
node checks/check.mjs . checks/offline.json out/offline
```

`--numbered-ok` is there because the shaping coils carry numbers. In Windows PowerShell 5.1, `>` can add a byte order mark that breaks the JSON file. Run the gate line in Git Bash or PowerShell 7. `parity.json` tests the features that every machine in the hub shares.

`node hub/render.mjs` recreates the transparent images in `hub/`. It also needs Python with Pillow.

## Publish

The folder is the site. Any static host works, also under a subfolder. Serve `index.html` with its CSS, JavaScript and `vendor/` files. There is no build command. Hand input needs HTTPS.

## Credits

Three.js: MIT. Fonts: Archivo and Red Hat Mono, OFL. Coil, vessel and wall coordinates: OpenFUSIONToolkit, LGPL-3.0. See [THIRD-PARTY.md](THIRD-PARTY.md). No photograph, drawing or CAD file from any source is included. This project is independent of General Atomics and the US Department of Energy.

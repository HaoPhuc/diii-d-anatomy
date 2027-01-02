# STATUS (resume here)

Updated 2027-01-02.

## Move to the shared frame (branch `frame-2.2.0`)
- The viewer now comes from `@haophuc/fusion-anatomy-frame` 2.2.0. Commands: `npm run check`, `npm run release`.
- `npm run release` on 2027-01-02 with the public frame 2.2.0: data, parity 76, offline 77, smoke 221 and gate 3718, no failures.
- `config.js` needs 2.2.0 or newer, for `app.setSolid` and `home.cutWithout`.

## Done before the move
- Geometry (`machine.js`) and sourced data (`data.js`) for DIII-D in April 2022.
- Two published plasma shapes with a switch, coil current colours and a cross-section figure.
- DIII-D checks, now `checks/machine.js`.
- README, AGENTS and THIRD-PARTY.
- Screenshots looked at in four themes at 1440x900 and 390x844. That showed the toroidal coils drawn as solid plates. Fixed, and guarded by a check.
- Hub renders and `hub/hub-entry.json`.
- Independent review done. Its findings are worked in.

## Next
- A merge into `main` updates the live site, so the owner decides.
- Publishing and the hub entry are for the owner to decide.

## Open questions
- Port schedule, toroidal bundle width, in-vessel coil position, places around the ring of the in-vessel coils, launchers and antenna.
- Beam tangency radii and box size. Cryopump sizes.
- Date of the tungsten-coated V-shaped upper slot.
- See the full list in `README.md`.

# Third-party material

| Material | Where | Licence | Changes |
| --- | --- | --- | --- |
| [Three.js](https://threejs.org/) r160 | `vendor/three.min.js` | MIT, see `vendor/LICENSE.txt` | None |
| Archivo and Red Hat Mono | `fonts.css` | SIL Open Font License 1.1, full text in the file | Embedded as web fonts |
| Coordinates from the DIII-D examples of [OpenFUSIONToolkit](https://github.com/OpenFUSIONToolkit/OpenFUSIONToolkit) | `D` in `machine.js`: shaping coils, ohmic heating coil, vessel, first wall, plasma edges, coil currents | The toolkit is LGPL-3.0 | Converted to centimetres and rounded. Divertor legs traced on the flux map. No program code is used |

`DIII-D.html` contains the same material in one file. The editable sources are the files named above.

MediaPipe is not included. The page loads it from jsDelivr and Google only when a visitor turns on hand input.

The other sources in `data.js` are cited for facts. The toroidal coil outline was read off a figure and redrawn. No photograph, drawing or CAD file from them is included.

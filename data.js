// Public evidence for DIII-D as it stood in April 2022. A drawing choice is never a measured machine dimension.
// Where two sources disagree, both rows stay. Nothing is averaged.
(function(root) {
  const sources=[
    ['Coil and wall geometry','OpenFUSIONToolkit, DIII-D example for TokaMaker','OpenFUSIONToolkit project, Columbia University and others','https://github.com/OpenFUSIONToolkit/OpenFUSIONToolkit/tree/main/src/examples/TokaMaker/DIIID','2022-04-21','DIIID_geom.json gives corner points and turns of all 18 shaping coils, the 122 ohmic heating turns and the vessel. The file g192185.02440 gives the plasma edge and first wall of shot 192185. The date is that of the shot. The notebook DIIID_baseline_ex.ipynb gives its coil currents.'],
    ['Shot 147131','OpenFUSIONToolkit, coupling example for TokaMaker','OpenFUSIONToolkit project','https://github.com/OpenFUSIONToolkit/OpenFUSIONToolkit/tree/main/src/examples/TokaMaker/AdvancedWorkflows/GPEC_Coupling','2012-03-13','The file g147131.02300_DIIID_KEFIT gives the plasma edge, magnetic flux map, profiles and shaping coil currents of shot 147131. The date is that of the shot.'],
    ['Magnetic fields','Anomalies in the applied magnetic fields on DIII-D and their implications for the understanding of stability experiments','J. L. Luxon and others, GA-A24240','https://digital.library.unt.edu/ark:/67531/metadc780861/m2/1/high_res_d/836904.pdf','2003-02','Section 2.1 gives turns, currents and positions of the coil systems. Figure 1 is a cross-section with a 3 m scale bar, read for the toroidal coil outline to about 5 cm. Section 5.7 gives the beamline angles.'],
    ['Operations report','DIII-D Research Operations Report to DOE, FY84 through FY88','General Atomics, GA-A19536','https://www.osti.gov/servlets/purl/5887070','1988','Section 3.1 describes the build of the vessel, coils, ports and supports. Section 3.3 describes the beams. Tables 1-1 and 1-2 give parameters and dates.'],
    ['Baking the vessel','Optimized baking of the DIII-D vessel','P. M. Anderson and A. G. Kellman, GA-A23274','https://www.osti.gov/servlets/purl/766801','1999-11','Vessel wall, bake temperature, heating, ports and tiles.'],
    ['In-vessel coils','Design, fabrication, installation and testing of in-vessel control coils for DIII-D','P. M. Anderson and others, GA-A24056','https://www.osti.gov/servlets/purl/813650','2002','Number, rows, conductor, current and clamps of the coils behind the tiles.'],
    ['External coils','Design of a coil to correct magnetic field errors on the DIII-D tokamak','J. T. Scoville and R. J. LaHaye, GA-A20577','https://www.osti.gov/servlets/purl/5934320','1991-11','Design stage: sections, turns, cable and support arms.'],
    ['Electron cyclotron system','DIII-D electron cyclotron heating and current drive system status and plans','M. Cengher and others, IEEE Trans. Plasma Sci.','https://www.osti.gov/servlets/purl/1963716','2022','Gyrotrons, waveguides and launchers as of 2022.'],
    ['Helicon antenna','The high-power helicon program at DIII-D: gearing up for first experiments','B. Van Compernolle and others, Nucl. Fusion 61 116034','https://doi.org/10.1088/1741-4326/ac25c0','2021-10-05','Modules, size, materials and installation date.'],
    ['Helicon current drive','First experimental evidence of helicon current drive','J. B. Lestz and others, arXiv:2609.12474','https://arxiv.org/abs/2609.12474','2026','Position of the antenna on the wall, tilt of the modules and power reached.'],
    ['Steerable beams','Testing the DIII-D co/counter off-axis neutral beam injected power and ability to balance injected torque','B. A. Grierson and others, 28th IAEA Fusion Energy Conference, slides','https://conferences.iaea.org/event/214/contributions/17131/attachments/9981/14048/P1-744.pdf','2021-05','Changes to the 150 and 210 degree beamlines, with dates.'],
    ['Divertor Thomson scattering','Thomson scattering measurements on DIII-D using in-vessel laser mirrors and lenses to diagnose a new divertor location','T. N. Carlstrom and others, Rev. Sci. Instrum. 89 10C111','https://www.osti.gov/pages/servlets/purl/1545486','2018','Radius of the two laser positions, the ceiling hole and the divertor shelf of 2006.'],
    ['Slot divertor','Design and physics basis for the upcoming DIII-D SAS-VW campaign to quantify tungsten leakage and transport in a new slot divertor geometry','T. Abrams and others, Phys. Scr.','https://www.osti.gov/pages/servlets/purl/1890286','2021','Tiles and materials of the upper slot, and the planned change to a V shape.'],
    ['Negative triangularity','Characterization of the ELM-free negative triangularity edge on DIII-D','A. O. Nelson and others, arXiv:2405.11082','https://arxiv.org/abs/2405.11082','2024','The 2023 campaign, its armour tiles and its plasma shape.'],
    ['Triple products','Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria','S. E. Wurzel and S. C. Hsu, arXiv:2505.03834','https://arxiv.org/abs/2505.03834','2025','Tables I and II give temperature, density, confinement time and triple product by shot.'],
    ['Triple products, first edition','Progress toward fusion energy breakeven and gain as measured against the Lawson criterion','S. E. Wurzel and S. C. Hsu, arXiv:2105.10954','https://arxiv.org/abs/2105.10954','2022','The first edition of the same table, used as a cross-check.']
  ];
  const SOURCES=sources.map(([short,title,who,url,date,gives],i)=>({id:'S'+(i+1),short,title,who,url,date,gives,accessed:'2026-12-25'}));
  const GROUPS=[{id:'inside',name:'Plasma and wall'},{id:'field',name:'Magnets'},{id:'boundary',name:'Vessel and structure'},{id:'heating',name:'Heating and measurement'}];
  const a='assumed', d='derived', u='awaiting';
  const PARTS=[], SUBMAP={}, SUBDOCS={};
  function part(id,name,group,count,color,what,specs,know='',basis=a){PARTS.push({id,name,group,count,color,what,specs,know,basis,connects:[]})}
  function sheet(id,sub,rows,note){SUBMAP[id+'|'+sub]=id+'|'+sub;SUBDOCS[id+'|'+sub]={title:sub,rows,note}}
  const kA=(v)=>(v<0?'−':'+')+Math.abs(v).toFixed(1);

  // ---------- Plasma and wall ----------
  part('plasma','Plasma','inside',1,'#f6509e','A ring of hot, electrically charged gas held by magnetic fields. DIII-D is known for how many shapes it can give this ring.',[
    ['Major radius','1.67 m','S4'],['Major radius, other source','1.66 m','S3'],['Minor radius','0.67 m','S4'],['Minor radius, other source','0.66 m','S3'],['Highest current by 1988','3.0 MA','S4'],
    ['Triangularity, shot 147131','Upper +0.26, lower +0.69',d],['Triangularity, shot 192185','Upper −0.25, lower −0.37',d],
    ['Elongation, shot 147131','1.78',d],['Elongation, shot 192185','1.61',d],
    ['Plasma current, shot 147131','1.19 MA','S2'],['Plasma current, shot 192185','0.49 MA','S1'],
    ['Field at 1.6955 m, shot 147131','1.72 T','S2'],['Field at 1.6955 m, shot 192185','1.91 T','S1']
  ],'Both edges are reconstructions from magnetic measurements, not drawings. Triangularity is worked out from the edge points: middle radius minus the radius of the highest or lowest point, divided by the half width. Shot 147131 is from 2012 and is shown inside the wall of 2022.','spec');
  sheet('plasma','Positive triangularity',[['Shot','147131, 13 March 2012, at 2.3 s','S2'],['Middle radius and half width','1.689 m and 0.603 m',d],['X-point','R 1.273 m, Z −1.181 m',d],['Safety factor at 95% flux','About 4.2','S2'],['Glow and colour','Illustrative',a]],'The usual D shape. The points of the D lean towards the centre post.');
  sheet('plasma','Negative triangularity',[['Shot','192185, 21 April 2022, at 2.44 s','S1'],['Middle radius and half width','1.711 m and 0.557 m',d],['X-point','R 1.916 m, Z −1.032 m',d],['Safety factor at 95% flux','About 5.5','S1'],['Shape of the 2023 campaign','About −0.5, not drawn','S14'],['Glow and colour','Illustrative',a]],'The reversed D. Such plasmas can keep their heat well without the edge bursts called ELMs.');

  const G='#66707c';
  part('post','Centre post tiles','inside',6,G,'Graphite tiles on the inner wall. In the D shape the plasma runs close along them.',[
    ['Material','Graphite','S5'],['Face radius','1.017 m','S1'],['Height covered','Z −1.22 to +1.12 m','S1'],['Rows and columns drawn','15 × 36',a],['Tile thickness drawn','26 mm',a],['Tile fixings',null,u]
  ],'By 1999 the vessel was completely covered with graphite tiles. In January 1988 the share had just grown from about 9% to 40% (GA-A19536).','spec');
  sheet('post','Centre post tiles',[['Mounting','Directly on the vessel wall','S5'],['Tile joints drawn','Illustrative',a]],'The gap behind the tiles is a drawing choice.');

  part('upperDivertor','Upper divertor','inside',6,G,'A narrow slot in the roof catches the exhaust when the plasma points upwards.',[
    ['Outline','First wall of April 2022','S1'],['Slot opening drawn','R 1.28 to 1.37 m near Z 1.3 m','S1'],['Tile material','Graphite, XTJ-15 in the slot','S13'],['Tile length along the ring','About 13 or 26 cm','S13'],
    ['Tungsten coating, 2021 plan','52 of the 54 outer tiles, 10 to 15 µm','S13'],['Date the coated tiles went in',null,u],['Tile joints and thickness drawn','Illustrative',a]
  ],'The wall file of April 2022 still shows a flat slot roof. The coated V-shaped slot was planned for 2022, so the model shows graphite.','spec');
  sheet('upperDivertor','Inner tiles',[['Outline','April 2022','S1'],['Thickness drawn','Filled to 3 cm from the vessel',a]],'They form the inner side of the slot.');
  sheet('upperDivertor','Slot roof tiles',[['Height of the roof','Z 1.348 m','S1'],['Thickness drawn','42 mm',a]],'The deepest point of the slot.');
  sheet('upperDivertor','Slot outer tiles',[['Outline','April 2022','S1'],['Back side drawn','Simplified',a]],'The outer side of the slot, with a rounded nose.');
  sheet('upperDivertor','Outer baffle tiles',[['Outline','April 2022','S1'],['Thickness drawn','About 35 mm',a]],'They close off the space behind the slot.');
  sheet('upperDivertor','Upper supports',[['Shape and number drawn','Illustrative',a],['Support drawing',null,u]],'Plates that hold the baffle in the model.');

  part('lowerDivertor','Lower divertor','inside',6,G,'The usual landing place for the exhaust. A raised shelf hides a cold pump that removes gas.',[
    ['Shelf height','Z −1.245 m','S1'],['Floor height','Z −1.359 m','S1'],['Pumped shelf added','2006','S12'],['Tile joints and thickness drawn','Illustrative',a],['Pump size and place',null,u]
  ],'In 2023 the outer part got new armour tiles for the negative triangularity campaign. They are not drawn.','spec');
  sheet('lowerDivertor','Corner tiles',[['Outline','R 1.02 to 1.17 m, sloped','S1'],['Thickness drawn','26 mm',a]],'The inner leg of the D shape lands here.');
  sheet('lowerDivertor','Floor tiles',[['Outline','R 1.17 to 1.43 m','S1'],['Thickness drawn','26 mm',a]],'The outer leg of the D shape lands here. The gap at the outer end leads to the pump.');
  sheet('lowerDivertor','Shelf tiles',[['Outline','R 1.37 to 1.78 m','S1'],['Thickness drawn','About 27 mm',a]],'The rounded nose shields the pump opening.');
  sheet('lowerDivertor','Outer slope tiles',[['Outline','R 1.78 to 2.13 m','S1'],['Thickness drawn','About 30 mm',a]],'The legs of the reversed D land on and near this slope.');
  sheet('lowerDivertor','Cryopump',[['Type','Cryogenic pump under the shelf','S12'],['Size and place drawn','90 mm tube',a]],'Gas freezes onto its cold surface.');
  sheet('lowerDivertor','Lower supports',[['Shape and number drawn','Illustrative',a],['Support drawing',null,u]],'Plates that carry the shelf in the model.');

  part('outerWall','Outer wall tiles','inside',6,G,'Graphite tiles on the outer side of the chamber. Openings let beams, waves and instruments through.',[
    ['Material','Graphite','S5'],['Face at the midplane','R 2.35 m','S1'],['Outline','First wall of April 2022','S1'],['Openings drawn','At each drawn port',a],['Tile joints and thickness drawn','Illustrative',a]
  ],'The in-vessel control coils sit behind these tiles.','spec');
  sheet('outerWall','Outer wall tiles',[['Outline','April 2022','S1'],['Rows drawn','12',a]],'The file gives one outline for the whole ring. The real wall differs from place to place.');

  // ---------- Magnets ----------
  part('fcoils','Field-shaping coils (F1 to F9)','field',18,'#d9a441','18 ring coils close around the vessel. Each has its own current, so one machine can make very different plasma shapes.',[
    ['Coils','18','S3'],['Arrangement','F1A to F9A above, F1B to F9B below','S3'],['Turns, F1 to F5 and F8','58','S1'],['Turns, F6, F7 and F9','55','S1'],['Positions','Corner points from a file','S1'],
    ['Smallest gap to the vessel','F1 to F4: 0.927 − 0.888 = 0.039 m',d],['Largest current here','F7B, −285 kA-turns in shot 147131','S2'],['Centring on the toroidal coil','Within 1 cm','S3'],
    ['Slant of F7, this file','R 2.31 to 2.50 m at the lower edge, 2.25 to 2.44 m at the upper edge','S1']
  ],'They sit inside the toroidal coil. That keeps them near the plasma, where a modest current has a strong effect. Currents in the same direction as the plasma current attract the plasma, opposite currents repel it (Ampère). We checked the listed currents: with the plasma and one ohmic heating current fitted by us, they give the published edge to within 0.2% of the flux between centre and edge.','spec');
  sheet('fcoils','Winding',[['Section','Corner points from a file','S1'],['Number of turns','58 or 55','S1'],['Inner stack','Epoxy bonded, preloaded to 500,000 lb','S4'],['Conductor size',null,u]],'The model draws each winding as one solid block.');
  sheet('fcoils','Coil case',[['Coils with a case','F6 and F7','S4'],['Material','Stainless steel','S4'],['Extra turn','One ohmic heating turn in each case','S4'],['Plate drawn','13 mm',a]],'These cases also form the load path from top to bottom around the vessel.');
  sheet('fcoils','Coil clamps',[['Shape and number drawn','Illustrative',a]],'Drawn so that the blocks have a fixing.');

  part('ecoil','Ohmic heating coil (E-coil)','field',3,'#cc6637','A long coil around the centre of the machine. A changing current in it drives the plasma current.',[
    ['Turns','122',['S3','S1']],['Full current','137 kA','S3'],['Cooling','Water','S5'],['Solenoid radius','0.658 to 0.787 m, two layers','S1'],['Solenoid height','2 × 1.58 m = 3.16 m or more',d],['Flux swing, design','12 V·s','S4']
  ],'The outer turns cancel its stray field inside the vessel. The table with the flux swing is hard to read in the scan.','spec');
  sheet('ecoil','Solenoid turns',[['Position','Corner points from a file','S1'],['Construction','Bonded in one block with the inner legs of the toroidal coil','S4']],'Every turn is drawn as a ring.');
  sheet('ecoil','Outer turns',[['Position','Corner points from a file','S1'],['Turns inside F6 and F7 cases','4',['S4','S5']]],'They are in series with the solenoid in the file.');

  part('tf','Toroidal field coil (B-coil)','field',24,'#b9744a','Copper turns that link the vessel like rings on a bracelet. They make the strong field around the ring.',[
    ['Bundles','24','S3'],['Turns','144','S3'],['Turns per bundle','144 ÷ 24 = 6',d],['Field at 1.66 m','2.2 T','S3'],['Highest current','126 kA','S3'],
    ['Check of the field','2 × 10⁻⁷ × 144 × 126,000 ÷ 1.66 = 2.19 T',d],['Height','2 × 2.42 = 4.84 m, figure ±0.1 m','S3'],['Outer leg','R 2.80 to 3.00 m, figure ±0.05 m','S3'],['Bundle width drawn','14 cm',a],['Bundle width',null,u]
  ],'The coil is copper, so it heats up in each pulse. The outer legs come off: the joints are bolted fingers.','spec');
  sheet('tf','Inner leg',[['Radius','0.26 to 0.62 m, figure ±0.04 m','S3'],['Construction','Bonded in one block with the solenoid','S4']],'The 24 wedges together form the centre column.');
  sheet('tf','Top and bottom pieces',[['Joint planes','Read off a figure','S3'],['Joint type','Bolted finger joint','S4'],['Bolt size and torque',null,u]],'The slanted ends mark the joints.');
  sheet('tf','Outer leg',[['Turns','6, water-cooled copper','S4'],['Stepped shoulder','Read off a figure','S3'],['Turn arrangement drawn','Side by side',a]],'20 of the 24 bundles were machined to clear the ports of the new vessel.');
  sheet('tf','Turn insulation',[['Thickness drawn','4 mm',a]],'The dark lines separate the six turns.');

  part('ccoil','External control coils (C-coil)','field',6,'#34818e','Six frames outside the toroidal coil. They correct small errors in the magnetic field.',[
    ['Sections','6, about 60° each','S3'],['Radius','3.2 m','S3'],['Height','1.6 m','S3'],['Turns, design','4','S7'],['Field at the plasma','Up to 15 G','S3'],['Centres of three sections, design','79°, 139° and 199°','S7'],['Centres of the other three','79° + 180° = 259°, 139° + 180° = 319°, 199° + 180° − 360° = 19°',d]
  ],'Two sources describe the wiring differently: “anti series” and “series”.','spec');
  sheet('ccoil','Coil frame',[['Cable, design','250 MCM','S7'],['Section drawn','5 × 5 cm',a]],'One solid bar stands for the four turns.');
  sheet('ccoil','Support arms',[['Spacing, design','Every 15°','S7'],['Fixed to, design','The F7 coil cases','S7'],['Shape drawn','Simplified',a]],'They pass between the toroidal coil bundles.');

  part('icoil','In-vessel control coils (I-coil)','field',12,'#34818e','Twelve single-turn loops behind the outer tiles. They act fast because no vessel wall stands in the way.',[
    ['Loops','12, two rows of six','S6'],['Conductor length','5 m','S6'],['Area','1 m²','S6'],['Loop size drawn','2.0 × 0.5 m: 2 × (2.0 + 0.5) = 5 m, 2.0 × 0.5 = 1 m²',d],
    ['Current','7 kA steady','S6'],['Supply','5 kA','S6'],['Tested','4.5 kA up to 300 Hz, 1.5 kA at 1,000 Hz','S6'],['Height on the wall and angles drawn','Fitted behind the tiles',a],['Exact position',null,u]
  ],'The rows lie on the slanted parts of the wall above and below the midplane.','spec');
  sheet('icoil','Single-turn loop',[['Conductor','Hollow copper, 14.4 mm, water-cooled','S6'],['Outer tube','Stainless steel 304, 19 mm','S6'],['Feeds','Coaxial, through the wall, not drawn','S6']],'Insulation between the two is Kapton and Vespel.');
  sheet('icoil','Wall clamps',[['Spacing','Under 180 mm','S6'],['Shape drawn','Simplified',a]],'Close clamps hold the loop against magnetic forces.');

  // ---------- Vessel and structure ----------
  part('vessel','Vacuum vessel','boundary',6,'#9babbc','A closed metal ring that holds the vacuum. It has no electrical break around the ring.',[
    ['Material','Inconel 625',['S4','S6']],['Wall, most of the vessel','Double, 1.5 in (38 mm) in total','S4'],['Wall, outer midplane band','Solid, 1 in (25.4 mm)','S4'],['Cooling channels','120, in 60 circuits','S4'],
    ['Bake temperature','350 °C','S5'],['Wall temperature, design','400 °C','S4'],['Outline','Corner points from a file','S1'],['Volume and weight',null,u],['Sectors drawn','6, for viewing only',a]
  ],'The outline is the one-piece wall used for magnetic calculations. The real vessel is one continuous ring. The coils also heat it: 21 Hz current in the ohmic heating coil warms the wall for baking.','spec');
  sheet('vessel','Vessel wall',[['Skins','0.125 in (3.2 mm)','S4'],['Corrugation between the skins','0.090 in (2.3 mm)','S4'],['Presentation','Filled solid at the cut',a]],'Water or hot air flows through the corrugation.');

  part('ports','Ports','boundary',60,'#657889','Openings between the coils for beams, waves, pumps and instruments.',[
    ['Number, 1985','About 100, in five levels','S4'],['Number, 1999','About 120','S5'],['Drawn','12 × 5 = 60',d],['Sizes, shapes and places drawn','Illustrative',a],['Port schedule',null,u],['Joint type drawn','Illustrative flat seal',a]
  ],'The bolted cover shows how such a joint works. It is not the DIII-D joint, and it gives no fitting instruction.');
  sheet('ports','Port duct',[['Opening drawn','40 × 56 cm',a],['Wall drawn','24 mm',a]],'It passes between the coils F6A and F6B.');
  sheet('ports','Cover plate',[['Thickness drawn','30 mm',a],['Real port plugs',null,u]],'The four beam ports have an open frame instead.');
  sheet('ports','Gasket',[['Thickness drawn','6 mm',a],['Seal type',null,u]],'It lies between the two flanges, inside the bolts.');
  sheet('ports','Bolts',[['Number drawn','16 per port',a],['Clamped stack drawn','30 + 6 + 30 = 66 mm',d],['Tightening torque',null,u]],'The shanks pass through both flanges.');
  sheet('ports','Nuts',[['Height drawn','16 mm',a],['Shank past the nut','106 − 66 − 16 = 24 mm',d]],'They sit on the vessel side of the flange.');
  sheet('ports','Small port duct',[['Size drawn','26 × 20 cm or 14 × 14 cm',a]],'Levels above and below the midplane, and at the top and bottom.');
  sheet('ports','Small port cover',[['Shape drawn','Flat plate',a]],'Pumps and instruments are left out.');

  part('structure','Supports','boundary',3,'#c9cfd8','Columns, rings and beams that carry the weight and hold the coils against magnetic forces.',[
    ['Midplane columns','14','S4'],['Vessel trunnions','4','S4'],['Prestress rings','Upper and lower','S4'],['Places and sizes drawn','Illustrative',a],['Anti-twist structure','Exists, not drawn','S4']
  ],'The vessel hangs on four trunnions at the outer midplane. The coil cases pass its weight on.');
  sheet('structure','Midplane columns',[['Number','14','S4'],['Places and section drawn','Illustrative',a]],'They stand between the cases of F6A and F6B.');
  sheet('structure','Case struts',[['Shape and number drawn','Illustrative',a]],'They link the cases of F6 and F7 in the model.');
  sheet('structure','Vessel trunnions',[['Number','4','S4'],['Size drawn','12 cm across',a]],'Each one passes through the load path of the coil cases.');
  sheet('structure','Prestress ring',[['Number','2','S4'],['Section drawn','46 × 14 cm',a]],'It presses the toroidal coil joints together.');
  sheet('structure','Base beams',[['Shape and number drawn','Illustrative',a]],'The real stand is not in the sources opened here.');
  sheet('structure','Base columns',[['Shape and number drawn','Illustrative',a]],'They bring the model down to a floor.');

  // ---------- Heating and measurement ----------
  part('nbi','Neutral beam boxes','heating',4,'#637b96','Fast atoms cross the magnetic field and heat the plasma. They also push it around the ring.',[
    ['Beamlines','4, at 30°, 150°, 210° and 330°','S3'],['Ion sources','2 per beamline','S4'],['Energy, 1988','80 keV','S4'],['Delivered power per source, 1988','About 2 MW with deuterium','S4'],
    ['Calibrated energy range, 2021','60 to 81 keV','S11'],['Box size and aim drawn','Illustrative',a],['Tangency radius',null,u]
  ],'Machine angles run clockwise from above (S3). Where 0° points in the drawing is our choice. The 150° box can tilt its beams down by up to 16.4° since 2011. The 210° box was turned around in 2006 and can be steered since 2019. It is drawn facing the other way.');
  sheet('nbi','Beam box',[['Size drawn','2.1 m across, 3.1 m high',a],['Inside','Not drawn',a]],'Ions that stay charged are removed here. Only neutral atoms reach the torus.');
  sheet('nbi','Beam duct',[['Path drawn','Port, valve gap, box',a]],'Also called the drift duct.');
  sheet('nbi','Ion sources',[['Number','2 per box','S4'],['Shape drawn','Simplified',a]],'Each source makes ions and accelerates them.');
  sheet('nbi','Beam box stand',[['Shape drawn','Four legs and a ring',a]],'The real stand is not in the sources opened here.');

  part('ec','Electron cyclotron launchers','heating',6,'#aa8045','Microwaves heat the electrons at a chosen spot. Moving mirrors aim them.',[
    ['Outside launchers','4 dual units, eight beams','S8'],['Top launchers','2','S8'],['Frequency','110 or 117.5 GHz','S8'],['Gyrotrons installed, 2022','4, 3 MW in total','S8'],['Outside steering','±20° around the ring, over 40° up and down','S8'],
    ['Port level drawn','Above the midplane',a],['Places around the ring',null,u]
  ],'Two launchers share one port. The mirrors can move during a pulse.');
  sheet('ec','Steering mirrors',[['Per outside launcher','One fixed, one movable','S8'],['Drawn','One flat mirror each',a]],'The top launchers use a curved mirror inside the vessel, not drawn.');
  sheet('ec','Waveguides',[['Type','Corrugated tube, 31.75 mm inside','S8'],['Outside diameter drawn','42 mm',a]],'The lines from the gyrotrons are cut off outside the port.');
  sheet('ec','Waveguide couplings',[['Shape drawn','Simplified',a]],'They mark the joints of the tube.');

  part('helicon','Helicon antenna','heating',1,'#aa8045','A long comb of 30 small radio antennas on the outer wall. Its waves drive current in the plasma.',[
    ['Modules','30','S9'],['Length and height','1.5 m along the ring, 0.2 m high',['S9','S10']],['Frequency','476 MHz','S9'],['Installed','Early 2020','S9'],['Position','About 35° above the midplane, seen in cross-section','S10'],
    ['Height drawn','(2.25 − 1.70) m × tan 35° = 0.39 m',d],['Power coupled so far','Up to 0.7 MW','S10'],['Place around the ring',null,u]
  ],'Power travels from module to module along the comb. This was the first test of such waves at high power in DIII-D.','spec');
  sheet('helicon','Antenna modules',[['Size','21 × 8 × 5 cm','S9'],['Tilt','About 14°','S10'],['Stagger between modules','Not drawn',a]],'They are tilted to line up with the magnetic field.');
  sheet('helicon','Faraday screen',[['Bars drawn','9 per module',a]],'The bars let the wave through and shield the module.');
  sheet('helicon','Backplates',[['Number','6, with five modules each','S9'],['Material','Inconel, water-cooled','S9']],'They carry the modules on the vessel wall.');

  part('thomson','Divertor Thomson scattering','heating',1,'#5fae7c','A laser beam crosses the divertor. The light it scatters gives the temperature and density of the electrons.',[
    ['Laser radius, shelf','1.485 m','S12'],['Laser radius, floor','1.335 m, not drawn','S12'],['Place around the ring',null,u]
  ],'Mirrors under the floor tiles can move the beam inwards for plasmas with high triangularity. The path crosses the shelf tiles through a small hole that is not drawn.');
  sheet('thomson','Laser path',[['Radius','1.485 m','S12'],['Width drawn','16 mm',a]],'The laser enters through a port in the floor.');
  sheet('thomson','Entry tube',[['Shape drawn','Illustrative',a]],'It stands for the windows and optics below the vessel, and for the exit through the top port.');
  sheet('thomson','Beam dump',[['Place','Outside the vessel, above a top port','S12'],['Shape drawn','Illustrative',a]],'It swallows the rest of the laser light. The floor path, which is not drawn, ends in a glass dump behind a ceiling tile instead.');

  // Current per coil, kA-turns, positive along the plasma current. The same numbers as D.shapes in machine.js.
  {const p=PARTS.find(p=>p.id==='fcoils');p.piecesHead='Current per coil, kA-turns';
    p.pieces=Object.fromEntries(Object.entries({F1A:[-89.3,116.0],F2A:[-154.2,59.8],F3A:[-0.1,-30.8],F4A:[22.2,-40.1],F5A:[100.0,0.7],F6A:[-202.0,-117.9],F7A:[-144.7,34.1],F8A:[60.5,-56.6],F9A:[-83.9,236.6],F1B:[-101.1,128.4],F2B:[-86.0,76.4],F3B:[-85.9,-22.3],F4B:[113.3,-133.1],F5B:[87.2,0.4],F6B:[-162.8,-153.6],F7B:[-285.4,41.5],F8B:[161.3,-51.4],F9B:[-26.3,252.4]}).map(([n,[x,y]])=>[n,[['Shot 147131',kA(x),'S2'],['Shot 192185',kA(y),'S1']]]))}

  const JOINS=[
    ['plasma','fcoils','The shaping coils set the outline of the plasma. Each of the 18 currents can differ.',['S1','S2']],
    ['plasma','ecoil','A changing current in the coil drives the plasma current.','S3'],
    ['plasma','tf','The main field holds the charged particles around the ring.','S3'],
    ['plasma','lowerDivertor','Both drawn plasmas send their exhaust down to these tiles.',['S1','S2']],
    ['plasma','upperDivertor','Plasmas that point upwards use this slot.','S13'],
    ['plasma','post','The plasma edge passes 108.6 − 101.7 = 6.9 cm (shot 147131) or 115.4 − 101.7 = 13.7 cm (shot 192185) from the centre post.',d],
    ['plasma','outerWall','The outer tiles face the plasma edge.','S1'],
    ['plasma','ccoil','The frames correct small field errors at the plasma.','S3'],
    ['plasma','icoil','The loops add small, fast field changes at the plasma edge.','S6'],
    ['fcoils','vessel','The coils sit just outside the vessel wall.','S1'],
    ['fcoils','ecoil','The cases of F6 and F7 each hold one ohmic heating turn.','S4'],
    ['fcoils','tf','The shaping coils lie inside the toroidal coil.','S3'],
    ['fcoils','structure','The cases of F6 and F7 carry the vessel weight.','S4'],
    ['fcoils','ccoil','Support arms run from the F7 cases to the frames.','S7'],
    ['ecoil','tf','The solenoid and the inner legs are bonded in one block.','S4'],
    ['tf','structure','Two rings press the coil together.','S4'],
    ['vessel','structure','Four trunnions carry the vessel.','S4'],
    ['vessel','ports','The ports are welded to the vessel.','S4'],
    ['vessel','post','The tiles are mounted directly on the vessel wall.','S5'],
    ['vessel','outerWall','The tiles are mounted on the vessel wall. The gap drawn is illustrative.',['S5',a]],
    ['vessel','upperDivertor','Support plates hold the baffle. Their shape is illustrative.',a],
    ['vessel','lowerDivertor','Support plates hold the shelf. Their shape is illustrative.',a],
    ['vessel','icoil','Clamps fix the loops to the wall.','S6'],
    ['icoil','outerWall','The loops lie behind the tiles.','S6'],
    ['nbi','ports','Each beam enters through a midplane port. The joint drawn is illustrative.',['S3',a]],
    ['nbi','plasma','Neutral atoms cross the field and heat the plasma.','S4'],
    ['ec','ports','Two launchers share one port.','S8'],
    ['ec','plasma','Microwaves heat the electrons.','S8'],
    ['helicon','vessel','Backplates carry the modules on the wall.','S9'],
    ['helicon','plasma','The waves drive current off the axis of the plasma.','S10'],
    ['thomson','lowerDivertor','The laser crosses the exhaust above the shelf.','S12'],
    ['thomson','ports','The laser enters through a vertical port.','S12']
  ].map(([x,y,n,tag])=>{for(const p of PARTS)if([x,y].includes(p.id))p.connects.push(p.id===x?y:x);return [x,y,n,[].concat(tag)]});

  const ORDER={
    ports:{tag:a,steps:[
      {subs:['Nuts'],say:'Take the nuts off on the vessel side'},
      {subs:['Bolts'],say:'Draw the bolts out along the port'},
      {subs:['Cover plate'],say:'Pull the cover clear'},
      {subs:['Gasket'],say:'Lift the seal off the flange'}
    ]},
    ec:{tag:a,steps:[{subs:['Steering mirrors'],say:'Move the mirrors towards the plasma'}]},
    helicon:{tag:a,steps:[{subs:['Faraday screen'],say:'Move the screens towards the plasma'}]}
  };

  const GLOSSARY=[
    ['Triangularity','How far the top and bottom of the plasma lean inwards. Negative means they lean outwards.',/\btriangularity\b/i],
    ['Elongation','Height of the plasma divided by its width.'],
    ['Divertor','The part of the chamber where heat and particles leave the plasma.'],
    ['Baffle','A plate that keeps exhaust gas from flowing back.'],
    ['Toroidal','Along the ring, the long way around.'],
    ['Poloidal','Around the cross-section, the short way.'],
    ['X-point','The place where field lines cross, just outside the plasma edge.'],
    ['kA-turns','Current in one turn times the number of turns, in thousands of amperes.',/\bkA-turns\b/i],
    ['Safety factor','How many times a field line goes around the ring for each turn the short way.'],
    ['ELM','A short burst that throws heat out of the plasma edge.',/\bELMs?\b/],
    ['Trunnion','A stout pin that carries a load.'],
    ['Flange','A flat rim that joins two parts and carries the seal.'],
    ['Gyrotron','A vacuum tube that makes strong microwaves.'],
    ['Tangency radius','The closest distance between a beam and the machine axis.',/\btangency radi(?:us|i)\b/i]
  ].map(([term,def,match])=>({id:term.toLowerCase().replace(/ /g,'-'),term,def,match:match||new RegExp('\\b'+term+'s?\\b','i')}));

  const NOT_DRAWN=[
    ['Negative triangularity armour','New tiles on the lower outer wall for the 2023 campaign. The model shows April 2022.','S14'],
    ['Ion cyclotron antenna','A four-strap antenna is mentioned. No position or outline was found.','S9'],
    ['Upper cryopumps','No size or position was found in the sources opened here.',a],
    ['Other diagnostics','Core and tangential Thomson scattering, helium beam, cameras and more. Their places were not found in enough detail.',['S12']],
    ['Toroidal coil bus','Leaves the coil near the outer midplane.','S3'],
    ['Anti-twist structure and space frame','Named in the build report, without an outline.','S4'],
    ['I-coil feeds','Coaxial leads through the vessel wall.','S6'],
    ['Conductor plates near the divertors','The geometry file lists four small plates inside the vessel, without a name.','S1'],
    ['Building, shielding, cooling and power supplies','Outside this model.',a]
  ];

  // The DIII-D point is from 1997, long before the drawn wall. It is labelled so.
  const LAWSON={
    lead:'A power plant needs hot, dense plasma that keeps its heat. The triple product combines the three in one number.',
    t:[1,100],n:[1e18,1e23],
    curve:{name:'Ignition line, D-T',label:['D-T ignition',17,1.35e22],what:'Our own calculation for a clean half and half D-T plasma with equal temperatures and bremsstrahlung losses. Lowest at 3.0 × 10²¹ near 14 keV',tag:d,points:[[4.6,3.64e22],[5,1.64e22],[6,7.55e21],[7,5.26e21],[8,4.24e21],[10,3.35e21],[12,3.04e21],[14,2.95e21],[17,3.04e21],[20,3.28e21],[25,3.9e21],[30,4.74e21],[40,7.03e21],[50,1.02e22],[70,1.94e22],[100,4.22e22]]},
    points:[
      {name:'DIII-D 1997',what:'Shot 87977, 1997, before the wall and divertors drawn here',t:18.1,n:3.7e20,tag:['S15','S16'],kind:'own',at:[10,14,'start']},
      {name:'JET',what:'2021, shot 99972, tokamak',t:11,n:2.2e20,tag:'S15',kind:'ref',at:[-8,-4,'end']},
      {name:'EAST',what:'2015 in this paper, 2017 in its first edition, shot 56933, tokamak',t:2.1,n:9.6e18,tag:['S15','S16'],kind:'ref'},
      {name:'W7-X',what:'2017, stellarator',t:3.5,n:6.2e19,tag:'S15',kind:'ref',at:[0,17,'middle']},
      {name:'TFTR',what:'1995, shot 83546, tokamak',t:43,n:7.9e20,tag:'S15',kind:'ref',at:[0,16,'middle']}],
    notes:[
      ['All values use the central ion temperature and density from tables I and II of the paper. For shot 87977: 8.5 × 10¹⁹ × 18.1 × 0.24 = 3.7 × 10²⁰.',['S15']],
      ['The paper marks this shot: its confinement time was converted from another definition, so that it can be compared with the other rows.',['S15']],
      ['No triple product was found for the two plasmas drawn here, or for the 2022 wall.',a]
    ]
  };

  const RUN_LEAD='DIII-D is a tokamak with 18 separate shaping coils close to the plasma. Change their currents and the same machine makes a very different plasma. Both shapes below are real shots.';
  const RUN=[
    {title:'Charge the magnets',text:'Up to 126 kA flows through 144 copper turns. The field reaches 2.2 T at a radius of 1.66 m.',tags:['S3'],go:'part',part:'tf',parts:['tf']},
    {title:'Start the current',text:'The changing current in the ohmic heating coil drives the plasma current, like the primary of a transformer.',tags:['S3'],go:'part',part:'ecoil',piece:'Solenoid',parts:['ecoil','plasma']},
    {title:'Make the D shape',text:'F8B and F4B pull the lower X-point towards the centre post. The outer coils F6 and F7 push the edge inwards.',tags:['S2',d],go:'machine',shape:'pt',parts:['fcoils','plasma']},
    {title:'Or turn the D around',text:'F9A and F9B switch to more than 230 kA-turns with the plasma current. The top and bottom of the plasma move outwards.',tags:['S1',d],go:'machine',shape:'nt',parts:['fcoils','plasma']},
    {title:'Heat it',text:'Four beam boxes heat the plasma. Microwaves and helicon waves add heat and drive current.',tags:['S3','S8','S10'],go:'part',part:'nbi',parts:['nbi','ec','helicon']},
    {title:'Take the exhaust',text:'Field lines lead the exhaust to graphite tiles. A cold pump under the shelf removes gas.',tags:['S1','S12'],go:'part',part:'lowerDivertor',parts:['lowerDivertor']}
  ];
  const HISTORY=[
    ['1984','Last year of operation of Doublet III, the machine before DIII-D.',['S4']],
    ['1985','Doublet III is rebuilt into DIII-D with a new, larger D-shaped vessel.',['S4']],
    ['1986','DIII-D starts up.',['S4']],
    ['May 1987','New ion sources put 10 MW into the plasma for 2 s.',['S4']],
    ['January 1988','Graphite cover grows from about 9% to 40% of the vessel surface.',['S4']],
    ['1997','Shot 87977 gives the DIII-D triple product used on this page.',['S15']],
    ['2002','The twelve in-vessel control coils are being installed, after two prototypes in 2001.',['S6']],
    ['2006','The lower divertor gets its pumped shelf. The 210° beamline is turned around.',['S12','S11']],
    ['2011','The 150° beamline can tilt its beams downwards.',['S11']],
    ['2019','The 210° beamline becomes steerable and off-axis.',['S11']],
    ['Early 2020','The helicon antenna is installed.',['S9']],
    ['21 April 2022','Shot 192185, a reversed D. Its first wall is the one drawn here.',['S1']],
    ['2023','Negative triangularity campaign with new water-cooled graphite tiles on the lower outer wall.',['S14']]
  ];
  const RUN_NOTES=[
    ['The coil currents come from equilibrium files. We rebuilt the magnetic flux at the plasma edge from them, the plasma and one ohmic heating current that we fitted. It matches the published value to within 0.2% of the flux difference between centre and edge.',[d]],
    ['The example labels shot 192185 as limited, which means resting on the wall. In its file the edge passes through the X-point and stays about 4 cm or more from the wall. So the legs are drawn.',['S1',d]]
  ];

  const INSTALL={
    machine:'DIII-D',status:'Reference only',rev:'Study R1',date:'2026-12-28',config:'April 2022',
    note:'The joints and the order of the steps are illustrative. Quantities count what is drawn. No installation procedure was found in the sources opened here.',
    gaps:{
      any:[['Fasteners','Size, grade, number and torque'],['Lifting','Weight, lifting points and clearances'],['Procedure','Approved sequence and acceptance criteria']],
      ports:[['Seal','Seal type, material and replacement rule'],['Fasteners','Thread, grade and torque'],['Acceptance','Leak test and limit']],
      ec:[['Mirror drive','Actuator, bearings and limits'],['Waveguide joints','Coupling type and vacuum window'],['Procedure','Approved sequence and acceptance criteria']],
      helicon:[['Fasteners','Size, grade, number and torque'],['Feed lines','Connection type and vacuum seal'],['Procedure','Approved sequence and acceptance criteria']]
    }
  };
  const VESSEL_VIEW={label:'Vacuum vessel',parts:['vessel']};
  const IDENTITY={
    name:'DIII-D',model:'April 2022',kind:'Tokamak · DIII-D National Fusion Facility',place:'San Diego, United States',
    intro:'DIII-D is run by General Atomics in San Diego. Its 18 separate shaping coils lie close to the plasma, so it can test very different plasma shapes. This model shows one state: April 2022, with the first wall of shot 192185. That is after the helicon antenna went in and before the new armour tiles of the 2023 campaign. Values from other periods are marked.',
    tags:['S1','S3','S9','S14'],drawing:'-350 -330 700 660',
    line:'DIII-D in April 2022, with its 18 shaping coils.',
    schematic:'Shaping coils, ohmic heating coil, vessel, first wall and both plasma edges come from published files. The toroidal coil was read off a figure. Ports, supports, beam boxes, launchers and fasteners are illustrative.'
  };
  const EXAMPLE={part:'plasma',shape:'nt',button:'Turn the D around'};
  const spec=(id,key)=>PARTS.find(p=>p.id===id).specs.find(r=>r[0]===key);
  const HEADLINE=[['fcoils','Coils','Shaping coils'],['plasma','Major radius','Major radius'],['tf','Field at 1.66 m','Field'],['plasma','Highest current by 1988','Highest current by 1988']]
    .map(([id,key,label])=>[label,spec(id,key)[1],spec(id,key)[2]]);
  const HELP=[['Change the plasma shape','In Cutaway, δ+ and δ− switch between two published plasma edges (D). Currents (M) colours the 18 shaping coils by the direction of their current. The Run guide draws both in cross-section, with the current in every coil.']];
  root.MACHINE_DOCS={VESSEL_VIEW,IDENTITY,EXAMPLE,HEADLINE,RUN_LEAD,RUN,HISTORY,RUN_NOTES,SOURCES,GROUPS,PARTS,JOINS,ORDER,SUBMAP,SUBDOCS,GLOSSARY,NOT_DRAWN,LAWSON,INSTALL,HELP};
})(globalThis);

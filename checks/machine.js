// What makes this machine DIII-D: 18 shaping coils close to the vessel, and two published plasma shapes.
// The switches are its own (config.js), so the checks drive them as a visitor does: by button, key and link.
await settle();
const D=MachineGeometry.D,of=id=>A.piecesOf.get(id),mesh=(pc,sub)=>pc.children.find(m=>m.userData.sub===sub);
const deg=pc=>((pc.parent.rotation.z*180/Math.PI)%360+360)%360;
const names=[...'AB'].flatMap(s=>[1,2,3,4,5,6,7,8,9].map(n=>'F'+n+s));
ok(of('fcoils').map(p=>p.userData.label).join()===names.join(),'18 shaping coils, F1A to F9A and F1B to F9B');
ok(of('tf').length===24&&D.ecoil.length===122,'24 toroidal bundles and 122 ohmic heating turns');
ok(of('ccoil').length===6&&of('icoil').length===12,'six external and twelve in-vessel control coils');
ok(of('nbi').map(p=>Math.round(deg(p))).sort((a,b)=>a-b).join()==='30,150,210,330','beam boxes at 30, 150, 210 and 330 degrees');
ok(mesh(of('helicon')[0],'Antenna modules').count===30,'30 helicon modules');
ok(of('ports').filter(p=>p.userData.label.startsWith('Midplane')).every(q=>of('tf').every(p=>Math.abs(((deg(p)-deg(q)+540)%360)-180)>7)),'no toroidal bundle stands in front of a midplane port');
// Outlines: both edges inside the wall, the wall inside the vessel, the coils outside the vessel.
const within=(poly)=>([x,y])=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[u,v]=poly[j];if((b>y)!==(v>y)&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
for(const [id,s] of Object.entries(D.shapes)){
 ok(s.edge.every(within(D.wall)),s.name+': the edge stays inside the first wall');
 const low=s.edge.reduce((a,p)=>p[1]<a[1]?p:a);
 ok(Math.hypot(low[0]-s.x[0],low[1]-s.x[1])<1.5&&s.legs.length===2,s.name+': two legs start at the X-point');
 const r=s.edge.map(p=>p[0]),mid=(Math.max(...r)+Math.min(...r))/2,a=(Math.max(...r)-Math.min(...r))/2,top=s.edge.reduce((q,p)=>p[1]>q[1]?p:q);
 const du=(mid-top[0])/a,dl=(mid-low[0])/a;
 ok(id==='pt'?du>.2&&dl>.6:du<-.2&&dl<-.3,s.name+': triangularity '+du.toFixed(2)+' above, '+dl.toFixed(2)+' below');
 const rows=A.docs.PARTS.find(p=>p.id==='fcoils').pieces,shot='Shot '+s.shot;
 ok(names.every(n=>+rows[n].find(q=>q[0]===shot)[1].replace('−','-')===s.coils[n]),s.name+': the listed currents match the coloured ones');
}
ok(D.wall.every(within(D.vv.inner)),'the first wall lies inside the vessel');
ok(Object.values(D.fcoils).flat().every(p=>!within(D.vv.outer)(p)),'every shaping coil lies outside the vessel');
const cross=(p)=>{const s=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));return p.some((a,i)=>p.some((c,j)=>{if(j<=i+1||(i===0&&j===p.length-1))return false;const b=p[i+1],d=p[(j+1)%p.length];return s(a,b,c)*s(a,b,d)<0&&s(c,d,a)*s(c,d,b)<0}))};
ok(Object.values(D.tf.outline).every(p=>!cross(p))&&!cross(D.tf.line)&&!cross(D.wall)&&!cross(D.vv.inner)&&!cross(D.vv.outer),'no drawn outline crosses itself');
ok(['uGlowPt','uGlowNt'].every(u=>A.plasmaUniforms[u].value.userData.fits),'the glow maps cover both edges and all legs');
ok(of('ccoil').map(p=>360-Math.round(deg(p))).sort((a,b)=>a-b).join()==='19,79,139,199,259,319','control coil sections at the published machine angles');
// Overview drawing and view controls.
ok(document.querySelectorAll('#inspBody .winding .limb').length===24&&document.querySelectorAll('#inspBody .winding .bands path').length===36,'the overview drawing shows 24 bundles and 18 coils');
ok(!A.state.cut&&document.querySelector('#shapeSwitch').hidden,'complete assembly on arrival');
document.querySelector('#bCut').click();await settle();
ok(A.state.cut&&of('vessel').filter(p=>!p.children[0].visible).length===2,'the cutaway opens two of six vessel sectors');
ok(document.querySelector('#shapeSwitch [data-shape=pt]').getAttribute('aria-pressed')==='true'&&document.querySelector('#coilSwitch').getAttribute('aria-checked')==='false','the switches show the D and no currents on a first visit');
document.querySelector('#plasmaSwitch').click();await settle();
ok(!A.state.plasma&&of('plasma')[0].children.every(m=>!m.visible)&&location.hash.includes('plasma=0'),'plasma switch uncovers the wall and updates the link');
document.querySelector('#plasmaSwitch').click();
// The shape switch shows one plasma at a time.
const live=()=>of('plasma')[0].children.filter(m=>m.visible).map(m=>m.userData.shape).join();
await settle();ok(live()==='pt','the D shape shows first');
document.querySelector('#shapeSwitch [data-shape=nt]').click();await settle();
ok(live()==='nt'&&location.hash.includes('shape=nt'),'the switch turns the D around and updates the link');
// Pointing at the plasma names the shape on screen, not the hidden one.
const named=()=>{const r=document.querySelector('canvas').getBoundingClientRect(),s=new Set();for(let y=r.top+6;y<r.bottom;y+=8)for(let x=r.left+6;x<r.right;x+=8){const h=A.pickAt(x,y,true);if(h?.part==='plasma')s.add(h.sub)}return [...s].join()};
ok(named()===D.shapes.nt.name,'pointing at the reversed D names it: '+named());
// The colours of the coils follow the listed currents.
document.querySelector('#coilSwitch').click();await settle();
const hex=m=>m.userData.colorMat.uniforms.uColor.value.getHexString(),as=c=>new THREE.Color(c).getHexString(),CURRENT={pull:'#e9cf4f',push:'#3f86dc',idle:'#7d8794'};
const side=i=>Math.abs(i)<5?'idle':i>0?'pull':'push',windings=p=>p.children.filter(m=>m.userData.coil);
const tones=(id)=>of('fcoils').every(p=>windings(p).every(m=>hex(m)===as(CURRENT[side(D.shapes[id].coils[p.userData.label])])));
const gold=()=>of('fcoils').every(p=>windings(p).every(m=>hex(m)===as('#d9a441')));
const on=()=>document.querySelector('#coilSwitch').getAttribute('aria-checked')==='true';
ok(on()&&tones('nt')&&location.hash.includes('coils=1'),'coil colours follow the currents of the reversed D');
document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'d',bubbles:true}));await settle();
ok(live()==='pt'&&tones('pt'),'the D key switches the shape and the coil colours');
const state=A.linkOf();document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'m',bubbles:true}));await settle();
ok(gold()&&!location.hash.includes('coils=1'),'the M key turns the current colours off');
A.applyLink(state.replace('coils=1','coils=1&shape=nt'));await settle();
ok(live()==='nt'&&tones('nt'),'a link restores shape and currents');
A.applyLink('#cut=1&shape=constructor');await settle();ok(live()==='pt','an unknown shape in a link falls back to the D');
A.applyLink('#cut=0');await settle();
ok(!A.state.cut&&of('tf').every(pc=>pc.children.every(m=>m.visible)),'all coils visible in full mode');
A.setMode('cut');await settle();
const before=A.linkOf().split('view=')[1];
A.select('lowerDivertor',of('lowerDivertor')[2]);await settle();
ok(A.linkOf().split('view=')[1]===before,'selection leaves the camera unchanged');
A.select(null);await settle();
const example=()=>document.querySelector('#inspBody a.viewport-link');
example().click();await settle();
ok(!A.iso.part&&A.state.cut&&tones('nt')&&live()==='nt','the worked example shows the reversed D with its currents');
const fig=document.querySelector('#inspBody .shape-figure');
ok(fig?.querySelectorAll('.coil').length===18&&fig.querySelectorAll('.coil text').length===18,'the figure names 18 coils with their currents');
const texts=[...fig.querySelectorAll('text')].map(t=>t.getBoundingClientRect()),box=fig.querySelector('svg').getBoundingClientRect();
ok(texts.every(t=>inside(t,box,1)),'no coil label runs off the figure');
ok(!texts.some((t,i)=>texts.some((u,j)=>j>i&&meets(t,u))),'no coil labels overlap');
fig.querySelector('[data-shape=pt]').click();await settle();
ok(live()==='pt'&&fig.querySelector('[data-shape=pt]').getAttribute('aria-pressed')==='true','the figure buttons drive the model');
A.inspect('plasma');await settle();
[...document.querySelectorAll('#record .made')].find(b=>b.textContent.includes('Negative')).click();await settle();
ok(live()==='nt','opening the sheet of a shape shows that shape');
A.endInspect();A.inspect('helicon');A.setApart(true);A.setStep(1);A.setSpread(1.2);A.keep('Faraday screen');A.setGhost(false);await settle();
const url=A.linkOf(),row=mesh(A.iso.focus,'Faraday screen');
ok(Math.abs(row.position.x+22*1.2)<.01,'the screens move by the documented step and spread');
ok(inside(A.screenRectOf('helicon'),freeRect()),'the open antenna fits above the controls');
A.endInspect();await settle();A.applyLink(url);await settle();
ok(A.iso.part==='helicon'&&A.iso.step===1&&A.iso.pins.includes('Faraday screen')&&url.includes('gap=1.2'),'the link restores part, step, spread and sheet');
// Run guide and chart.
A.endInspect();await settle();A.showPane('run');
ok(document.querySelectorAll('#inspBody dl.history dt').length===A.docs.HISTORY.length,'the run guide lists the history');
ok([...document.querySelectorAll('#inspBody dl.history dd')].every(d=>d.querySelector('.chip')),'every history line carries a source');
A.showPane('chart');
ok(document.querySelectorAll('#inspBody .lawson .pt.own').length===1&&/1997/.test(document.querySelector('#inspBody').textContent),'the chart marks one DIII-D point with its year');
A.showPane('machine');await settle();example().click();await settle();
ok(A.state.cut&&document.querySelector('#inspBody .shape-figure')&&document.querySelector('#coilSwitch').getAttribute('aria-checked')==='true','the example opens the run guide with the figure');
for(const t of ['greyscale','blueprint','dark','lab']){A.setTheme(t);await settle();const by={};for(const p of of('fcoils'))by[side(D.shapes.nt.coils[p.userData.label])]=hex(windings(p)[0]);ok(by.pull!==by.push,t+': the two current directions have different colours');
 if(t==='dark')ok(of('fcoils').filter(p=>side(D.shapes.nt.coils[p.userData.label])!=='idle').every(p=>windings(p)[0].userData.colorMat.blending===1),'dark: coils that carry a current are drawn solid')}
// The record's button for the worked example, and the setting that turns the letter keys off (WCAG 2.1.4).
A.applyLink('#cut=1&theme=lab');await settle();
A.select('plasma');await settle();
[...document.querySelectorAll('#record button.primary')].find(b=>b.textContent===A.docs.EXAMPLE.button).click();await settle();
ok(!A.iso.part&&on()&&live()==='nt'&&tones('nt'),'the button in the plasma record turns the D around');
const letters=async()=>{document.querySelector('#bSettings').click();await settle();[...document.querySelectorAll('#dialog label')].find(l=>l.textContent.trim()==='Single-letter shortcuts').querySelector('input').click();document.querySelector('#closeDialog').click();await settle()};
const key=async k=>{document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));await settle()};
await letters();await key('d');await key('m');
ok(live()==='nt'&&on(),'with letter shortcuts off, D and M do nothing');
await letters();await key('d');await key('m');
ok(live()==='pt'&&!on()&&gold(),'with letter shortcuts on again, D and M work');
return out;

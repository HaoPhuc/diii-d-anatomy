// DIII-D as it stood in April 2022 · centimetres, +z up. Angles run counterclockwise from +x seen from above.
// Source ids refer to data.js. "Read off" means read off a published figure. Everything without a source id is an
// illustrative drawing choice.
(function(root) {
  const D={
    // Two reconstructed plasmas: edge and legs in cm, coil currents in kA-turns, positive along the plasma current (S1, S2).
    // The legs are traced on the published flux map from the X-point to the wall. w is the drawn half width of a leg.
    shapes:{
      pt:{name:'Positive triangularity',shot:'147131',date:'13 March 2012',a:60.3,w:2.6,x:[127.3,-118.10000000000001],tags:['S2','derived'],
        text:'At 2.3 s the D points outward. F8B and F4B run with the plasma current and hold the lower X-point close to the centre post. F6 and F7 run against it and hold the outer edge in.',
        coils:{F1A:-89.3,F2A:-154.2,F3A:-0.1,F4A:22.2,F5A:100.0,F6A:-202.0,F7A:-144.7,F8A:60.5,F9A:-83.9,F1B:-101.1,F2B:-86.0,F3B:-85.9,F4B:113.3,F5B:87.2,F6B:-162.8,F7B:-285.4,F8B:161.3,F9B:-26.3},
        legs:[[[127.3,-118.1],[124.0,-119.3],[120.3,-120.7],[116.5,-122.2],[112.8,-123.6],[109.1,-125.0],[105.8,-126.3]],[[127.3,-118.1],[128.6,-121.3],[130.2,-125.0],[131.9,-128.6],[133.6,-132.3],[135.3,-135.9],[135.5,-136.3]]],
        edge:[[108.6,0.0],[109.1,10.0],[109.9,17.5],[110.8,25.0],[112.1,32.5],[113.5,40.0],[115.0,47.5],[116.7,55.0],[118.5,62.0],[120.2,67.5],[122.5,73.5],[125.2,79.0],[127.8,83.2],[131.4,87.5],[134.5,90.3],[138.5,93.0],[142.8,95.0],[147.8,96.4],[153.1,96.9],[158.4,96.8],[163.7,96.0],[167.7,94.9],[173.0,93.1],[177.0,91.3],[181.0,89.2],[184.9,86.7],[188.9,83.8],[192.9,80.6],[196.3,77.5],[199.5,74.3],[203.4,70.0],[206.2,66.5],[209.1,62.5],[212.2,57.5],[215.0,52.5],[217.3,47.5],[219.5,42.5],[222.1,35.5],[224.0,30.0],[226.1,22.8],[227.4,17.3],[228.8,9.4],[229.2,0.0],[228.4,-7.5],[226.8,-15.0],[224.8,-21.4],[222.4,-27.5],[220.2,-32.5],[217.8,-37.5],[215.1,-42.5],[212.1,-47.5],[208.8,-52.3],[206.2,-55.9],[202.9,-60.0],[199.5,-64.0],[196.4,-67.5],[192.9,-71.2],[189.2,-75.0],[186.3,-77.9],[182.3,-81.6],[178.6,-85.0],[175.6,-87.6],[171.7,-91.1],[167.7,-94.4],[163.7,-97.5],[160.3,-100.0],[156.8,-102.5],[153.1,-105.1],[149.1,-107.6],[144.8,-110.0],[140.0,-112.5],[135.8,-114.5],[131.8,-116.3],[127.3,-118.1],[125.2,-112.0],[123.3,-105.0],[121.6,-97.5],[120.2,-90.0],[118.8,-82.5],[117.3,-75.0],[115.9,-67.6],[114.5,-60.7],[113.2,-53.4],[111.9,-45.4],[110.8,-37.5],[109.9,-30.0],[109.2,-22.1],[108.7,-12.5],[108.6,-2.5]]},
      nt:{name:'Negative triangularity',shot:'192185',date:'21 April 2022',a:55.7,w:2.6,x:[191.6,-103.1],tags:['S1','derived'],
        text:'At 2.44 s the D is reversed. F9A and F9B carry the largest currents of the set, with the plasma current, and pull the top and bottom of the plasma outward.',
        coils:{F1A:116.0,F2A:59.8,F3A:-30.8,F4A:-40.1,F5A:0.7,F6A:-117.9,F7A:34.1,F8A:-56.6,F9A:236.6,F1B:128.4,F2B:76.4,F3B:-22.3,F4B:-133.1,F5B:0.4,F6B:-153.6,F7B:41.5,F8B:-51.4,F9B:252.4},
        legs:[[[191.6,-103.1],[189.2,-105.7],[186.4,-108.5],[183.4,-111.2],[180.5,-113.9],[178.2,-115.9]],[[191.6,-103.1],[194.2,-105.4],[195.0,-106.1]]],
        edge:[[115.7,-10.0],[115.4,0.0],[116.0,5.0],[118.5,14.3],[120.8,20.0],[123.3,25.0],[126.2,30.0],[129.2,34.5],[131.8,38.2],[134.5,41.7],[137.3,45.0],[141.8,50.0],[145.1,53.4],[147.7,55.9],[152.5,60.0],[155.7,62.7],[158.9,65.0],[163.7,68.3],[166.6,70.0],[171.7,72.7],[177.0,74.6],[179.6,75.4],[184.9,75.8],[189.2,75.0],[192.9,73.6],[198.0,70.0],[200.9,67.3],[203.5,64.0],[206.3,60.0],[209.3,55.0],[212.0,50.0],[214.4,45.0],[216.8,39.4],[219.5,32.9],[222.1,25.6],[223.9,20.0],[225.2,15.0],[226.8,5.0],[226.9,-5.0],[225.5,-15.0],[224.4,-20.0],[222.1,-28.5],[220.1,-35.0],[218.5,-40.0],[216.8,-45.4],[214.2,-53.4],[211.8,-60.0],[210.0,-65.0],[208.2,-70.0],[206.2,-75.3],[203.5,-81.9],[200.9,-87.7],[198.2,-92.9],[195.6,-97.6],[192.5,-101.6],[191.6,-103.2],[187.6,-99.1],[183.5,-95.0],[179.6,-92.0],[177.0,-89.5],[171.8,-85.0],[169.0,-82.7],[165.9,-80.0],[161.0,-75.8],[158.4,-73.4],[154.8,-70.0],[150.4,-65.9],[147.7,-63.2],[144.7,-60.0],[140.1,-55.0],[137.1,-51.5],[134.5,-48.2],[131.8,-44.7],[128.5,-40.0],[125.3,-35.0],[122.5,-30.0],[120.1,-25.0],[118.2,-20.0],[115.9,-10.7]]},
    },
    // First wall in April 2022, the limiter line of shot 192185 (S1).
    wall:[[101.7,0.0],[101.9,111.6],[101.1,116.3],[100.2,121.2],[102.6,121.2],[103.5,116.4],[103.8,116.2],[106.1,116.4],[109.9,116.6],[113.8,116.8],[116.2,117.4],[119.0,118.7],[121.0,120.2],[123.1,122.5],[123.9,123.9],[126.1,128.6],[128.1,133.4],[128.1,134.8],[133.1,134.8],[141.9,134.7],[141.9,131.0],[138.0,131.1],[137.4,130.7],[136.7,126.4],[136.8,122.6],[137.2,119.5],[138.8,116.4],[140.2,115.7],[141.6,115.6],[142.6,116.3],[144.7,118.2],[148.8,121.9],[149.6,122.8],[149.1,121.3],[149.5,116.2],[147.8,112.2],[148.2,111.6],[149.1,111.3],[152.9,110.5],[160.2,109.3],[164.1,107.0],[164.7,107.8],[178.3,107.2],[204.5,103.9],[205.6,104.3],[210.6,100.0],[208.6,86.9],[222.2,51.9],[224.3,44.9],[230.2,28.1],[231.2,28.0],[233.4,21.9],[234.0,22.0],[234.6,19.9],[234.8,6.3],[235.1,4.2],[234.8,-25.5],[234.6,-27.3],[234.5,-41.1],[235.1,-42.1],[224.0,-68.4],[222.3,-68.4],[221.1,-71.4],[221.3,-73.3],[220.7,-75.4],[220.0,-73.6],[218.8,-77.1],[219.4,-79.0],[213.2,-94.6],[178.4,-115.9],[174.5,-124.0],[174.7,-124.0],[174.6,-124.4],[164.5,-124.5],[140.1,-124.5],[138.6,-124.8],[137.5,-125.8],[137.0,-126.9],[136.8,-127.6],[136.9,-132.2],[137.3,-132.5],[142.8,-132.5],[142.8,-135.8],[116.5,-135.9],[101.6,-121.8],[101.8,-121.7],[101.7,-0.1],[101.7,0.0]],
    // Vessel skins as one effective wall, matching corners (S1).
    vv:{inner:[[243.2,0],[243.2,41.9],[229.6,72.9],[216.9,103.9],[194,121.6],[169.1,142.3],[111.3,142.3],[95.9,127.2],[95.9,0],[95.9,-127.2],[111.3,-142.3],[185,-142.3],[202,-121.1],[216.9,-103.9],[229.7,-72.9],[243.2,-41.9]],
      outer:[[245.7,0],[245.7,41.9],[233.8,72.9],[221,103.9],[194,126.5],[169.1,146.1],[111.3,146.1],[92.7,127.2],[92.7,0],[92.7,-127.2],[111.3,-146.1],[185,-146.1],[202,-127],[221,-103.9],[233.8,-72.9],[245.7,-41.9]]},
    // Shaping coils, corner points (S1).
    fcoils:{
      F1A:[[83.5,0.8],[88.6,0.8],[88.6,32.9],[83.5,32.9]],
      F2A:[[83.6,34.8],[88.7,34.8],[88.7,66.9],[83.6,66.9]],
      F3A:[[83.7,68.9],[88.8,68.9],[88.8,101.0],[83.7,101.0]],
      F4A:[[83.6,102.9],[88.7,102.9],[88.7,135.0],[83.6,135.0]],
      F5A:[[93.4,138.8],[107.4,152.7],[107.4,164.6],[93.4,150.7]],
      F6A:[[253.0,34.0],[270.3,34.0],[269.5,53.5],[252.2,53.5]],
      F7A:[[230.7,103.2],[249.5,103.2],[244.0,120.2],[225.2,120.2]],
      F8A:[[113.4,155.9],[136.9,155.9],[136.9,164.4],[113.4,164.4]],
      F9A:[[160.4,152.1],[177.4,152.1],[177.4,165.4],[160.4,165.4]],
      F1B:[[83.5,-33.4],[88.6,-33.4],[88.6,-1.3],[83.5,-1.3]],
      F2B:[[83.5,-67.4],[88.6,-67.4],[88.6,-35.3],[83.5,-35.3]],
      F3B:[[83.6,-101.5],[88.7,-101.5],[88.6,-69.4],[83.6,-69.4]],
      F4B:[[83.8,-135.6],[88.8,-135.6],[88.8,-103.5],[83.8,-103.5]],
      F5B:[[93.3,-150.7],[107.2,-164.6],[107.2,-152.7],[93.3,-138.8]],
      F6B:[[252.2,-53.5],[269.5,-53.5],[270.3,-34.0],[253.0,-34.0]],
      F7B:[[226.2,-120.2],[245.0,-120.2],[250.5,-103.2],[231.7,-103.2]],
      F8B:[[113.5,-164.5],[137.0,-164.5],[137.0,-156.0],[113.5,-156.0]],
      F9B:[[160.4,-164.5],[177.4,-164.5],[177.4,-151.1],[160.4,-151.1]]},
    // Ohmic heating coil, 122 turns as [r0, r1, z0, z1] (S1).
    ecoil:[[65.8,71.7,-157.9,-151.5],[65.8,71.7,-151.5,-144.6],[65.8,71.7,-144.6,-137.3],[65.8,71.7,-137.3,-129.9],[65.8,71.7,-129.9,-122.4],[65.8,71.7,-122.4,-114.7],[65.8,71.7,-114.7,-107.1],[65.8,71.7,-107.1,-99.4],[65.8,71.7,-99.4,-91.8],[65.8,71.7,-91.8,-84.1],[65.8,71.7,-84.1,-76.5],[65.8,71.7,-76.5,-68.8],[65.8,71.7,-68.8,-61.2],[65.8,71.7,-61.2,-53.5],[65.8,71.7,-53.5,-45.9],[65.8,71.7,-45.9,-38.2],[65.8,71.7,-38.2,-30.6],[65.8,71.7,-30.6,-22.9],[65.8,71.7,-22.9,-15.3],[65.8,71.7,-15.3,-7.6],[65.8,71.7,-7.6,0.0],[65.8,71.7,0.0,7.6],[65.8,71.7,7.6,15.3],[65.8,71.7,15.3,22.9],[65.8,71.7,22.9,30.6],[65.8,71.7,30.6,38.2],[65.8,71.7,38.2,45.9],[65.8,71.7,45.9,53.5],[65.8,71.7,53.5,61.2],[65.8,71.7,61.2,68.8],[65.8,71.7,68.8,76.5],[65.8,71.7,76.5,84.1],[65.8,71.7,84.1,91.8],[65.8,71.7,91.8,99.4],[65.8,71.7,99.4,107.1],[65.8,71.7,107.1,114.7],[65.8,71.7,114.7,122.4],[65.8,71.7,122.4,129.9],[65.8,71.7,129.9,137.3],[65.8,71.7,137.3,144.6],[65.8,71.7,144.6,151.5],[65.8,71.7,151.5,157.9],[82.2,93.6,169.8,172.7],[82.2,93.6,172.9,175.8],[82.2,93.6,176.0,179.0],[82.2,93.6,179.2,182.1],[226.2,243.1,121.6,124.1],[252.4,269.3,54.8,57.3],[92.4,98.3,-197.3,-191.7],[98.4,104.3,-198.6,-193.0],[107.0,112.9,-202.2,-194.8],[113.5,119.4,-202.2,-194.8],[130.9,139.8,-191.1,-183.6],[130.9,139.8,-198.8,-191.3],[169.8,187.7,-176.2,-173.4],[66.5,71.5,-164.0,-158.2],[67.0,72.0,-169.6,-164.1],[67.8,72.7,-175.3,-169.8],[66.5,71.5,158.2,164.0],[67.0,72.0,164.1,169.6],[67.8,72.7,169.8,175.3],[72.8,78.7,-157.9,-151.5],[72.8,78.7,-151.5,-144.6],[72.8,78.7,-144.6,-137.3],[72.8,78.7,-137.3,-129.9],[72.8,78.7,-129.9,-122.4],[72.8,78.7,-122.4,-114.7],[72.8,78.7,-114.7,-107.1],[72.8,78.7,-107.1,-99.4],[72.8,78.7,-99.4,-91.8],[72.8,78.7,-91.8,-84.1],[72.8,78.7,-84.1,-76.5],[72.8,78.7,-76.5,-68.8],[72.8,78.7,-68.8,-61.2],[72.8,78.7,-61.2,-53.5],[72.8,78.7,-53.5,-45.9],[72.8,78.7,-45.9,-38.2],[72.8,78.7,-38.2,-30.6],[72.8,78.7,-30.6,-22.9],[72.8,78.7,-22.9,-15.3],[72.8,78.7,-15.3,-7.6],[72.8,78.7,-7.6,0.0],[72.8,78.7,0.0,7.6],[72.8,78.7,7.6,15.3],[72.8,78.7,15.3,22.9],[72.8,78.7,22.9,30.6],[72.8,78.7,30.6,38.2],[72.8,78.7,38.2,45.9],[72.8,78.7,45.9,53.5],[72.8,78.7,53.5,61.2],[72.8,78.7,61.2,68.8],[72.8,78.7,68.8,76.5],[72.8,78.7,76.5,84.1],[72.8,78.7,84.1,91.8],[72.8,78.7,91.8,99.4],[72.8,78.7,99.4,107.1],[72.8,78.7,107.1,114.7],[72.8,78.7,114.7,122.4],[72.8,78.7,122.4,129.9],[72.8,78.7,129.9,137.3],[72.8,78.7,137.3,144.6],[72.8,78.7,144.6,151.5],[72.8,78.7,151.5,157.9],[92.3,98.2,191.8,197.4],[98.3,104.2,193.1,198.6],[107.0,112.8,194.8,202.3],[113.5,119.3,194.8,202.3],[130.7,139.6,183.7,191.2],[130.7,139.6,191.4,198.9],[169.6,187.6,173.4,176.2],[82.2,93.6,-172.7,-169.8],[82.2,93.6,-175.9,-172.9],[82.2,93.6,-179.0,-176.1],[82.2,93.6,-182.2,-179.2],[227.2,244.1,-124.1,-121.6],[252.4,269.3,-57.3,-54.8],[73.5,78.5,-164.0,-158.2],[73.8,78.7,-169.6,-164.1],[73.8,78.7,-175.3,-169.8],[73.5,78.5,158.2,164.0],[73.8,78.7,164.1,169.6],[73.8,78.7,169.8,175.3]],
    // Toroidal field coil outline read off the S3 figure, +-5 cm. The bundle width w is an assumption.
    tf:{n:24,first:7.5,w:14,bore:[[79,193.2],[92,201],[104,206],[132,210],[150,208],[169,201],[194,183],[217,159],[241,128],[261,90],[275,50],[281,0]],
      rim:[[300,0],[295.5,45],[285,90],[265,124],[249,147],[222,177],[204,194]],steps:[[140.6,243],[147,243],[147,237],[155,237],[155,231],[163,231],[163,225],[171,225],[171,219],[180,219],[180,213],[189,213],[189,207],[197,207],[197,200]],
      inner:[[26,0],[26,155],[29.5,185],[36,206],[43.5,222]],innerBore:[[68,179],[63.6,166],[62,150],[62,0]]},
    port:{hy:20,hz:28,t:2.4,face:338,ft:3,gasket:.6,fy:29,fz:37},
    oblique:{z:76,hy:13,hz:10,face:302},
    upright:{r:148.5,h:7,top:262},
    bolt:{r:.9,head:1.4,af:3},
    // Loops sized from 5 m of conductor and 1 m2 (S6): 2.0 m by 0.5 m. The place on the cone is an assumption.
    icoil:{od:1.9,first:45,span:51,upper:[[215.6,95],[233.6,50]],lower:[[218.4,95],[237.4,50]]},
    // S3: six sections of about 60 degrees, 1.6 m high, at R 3.2 m. The toroidal places are an assumption.
    ccoil:{R:320,hz:80,span:58,sec:5,first:41},
    // Beam boxes at 30, 150, 210 and 330 degrees (S3), machine angles run clockwise from above. The aim is an assumption.
    beam:{Rt:95,s0:415,s1:625,r:105,h:155,split:3},
    beams:[[330,-1,'Beamline 30°'],[210,-1,'Beamline 150°'],[150,1,'Beamline 210°'],[30,-1,'Beamline 330°']],
    ec:{outside:[0,60,120,180],top:[90,180]},
    helicon:{deg:90,span:38,z:39,h:21,tilt:14},
    thomson:{r:148.5,deg:120}
  };
  function build(THREE, paint) {
    const DEG=Math.PI/180, V=(x,y,z)=>new THREE.Vector3(x,y,z);
    const root3=new THREE.Group(), pieces=[];
    const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
    const unit=(deg)=>V(Math.cos(deg*DEG),Math.sin(deg*DEG),0);
    const shift=(x,y,z)=>new THREE.Matrix4().makeTranslation(x,y,z);
    const spin=(deg,x=0,z=0)=>new THREE.Matrix4().makeRotationZ(deg*DEG).setPosition(unit(deg).multiplyScalar(x).setZ(z));
    // The cutaway opens 195 to 315 degrees.
    const zone=(deg)=>{const q=((deg%360)+360)%360;return q>195&&q<315};

    // ---------- Solids. Every builder returns position and normal only, with outward winding ----------
    function geometry(pos,idx){
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      g.setIndex(idx);g.computeVertexNormals();return g;
    }
    function merge(list){
      const pos=[],nor=[],idx=[];
      for(const g of list){
        const p=g.attributes.position,n=g.attributes.normal,base=pos.length/3;
        for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}
        if(g.index)for(let i=0;i<g.index.count;i++)idx.push(base+g.index.getX(i));
        else for(let i=0;i<p.count;i++)idx.push(base+i);
        g.dispose();
      }
      const out=new THREE.BufferGeometry();
      out.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      out.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
      out.setIndex(idx);out.computeBoundingBox();out.computeBoundingSphere();return out;
    }
    const box=(x0,x1,y0,y1,z0,z1)=>{const g=new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);g.deleteAttribute('uv');return g};
    const drum=(r,len,seg=32)=>{const g=new THREE.CylinderGeometry(r,r,len,seg);g.deleteAttribute('uv');return g};
    const area=(p)=>p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*y},0)/2;
    const ccw=(p)=>area(p)<0?[...p].reverse():p;
    // A polygon in the R,Z plane turned about the axis. Open turns get flat end caps.
    function arc(poly,start=0,length=360,steps=Math.max(1,Math.ceil(length/3))){
      const p=ccw(poly),n=p.length,pos=[],idx=[];
      const put=([r,z],deg)=>pos.push(r*Math.cos(deg*DEG),r*Math.sin(deg*DEG),z);
      for(let j=0;j<n;j++){
        const base=pos.length/3;
        for(let k=0;k<=steps;k++){
          const deg=start+length*k/steps,b=base+2*k;put(p[j],deg);put(p[(j+1)%n],deg);
          if(k<steps)idx.push(b,b+2,b+1,b+1,b+2,b+3);
        }
      }
      if(length<360)for(const end of [0,1]){
        const base=pos.length/3;p.forEach(q=>put(q,start+length*end));
        for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(p.map(q=>new THREE.Vector2(...q)),[]))
          idx.push(base+a,base+(end?c:b),base+(end?b:c));
      }
      return geometry(pos,idx);
    }
    const rect=(r0,r1,z0,z1,b=0)=>b?[[r0+b,z0],[r1-b,z0],[r1,z0+b],[r1,z1-b],[r1-b,z1],[r0+b,z1],[r0,z1-b],[r0,z0+b]]:[[r0,z0],[r1,z0],[r1,z1],[r0,z1]];
    // Curves: a Catmull-Rom line through the points, resampled evenly.
    function smooth(points,n,closed){
      const c=new THREE.CatmullRomCurve3(points.map(([x,y])=>V(x,y,0)),closed,'centripetal');
      return c.getSpacedPoints(n).slice(0,closed?n:n+1).map(p=>[p.x,p.y]);
    }
    // Move a line sideways, to its right when positive.
    function offset(line,d,closed){
      const n=line.length;
      return line.map(([x,y],i)=>{
        const a=line[closed?(i+n-1)%n:Math.max(0,i-1)],b=line[closed?(i+1)%n:Math.min(n-1,i+1)];
        const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [x+d*(b[1]-a[1])/l,y-d*(b[0]-a[0])/l];
      });
    }
    // Smooth revolved plate between two matching lines, `front` and `back`.
    function plate(f,b,start,length,steps=Math.max(1,Math.ceil(length/3))){
      const list=[],n=f.length;
      const skin=(line,flip)=>{
        const pos=[],idx=[];
        for(let k=0;k<=steps;k++){const a=(start+length*k/steps)*DEG;for(const [r,z] of line)pos.push(r*Math.cos(a),r*Math.sin(a),z)}
        for(let k=0;k<steps;k++)for(let j=0;j<n-1;j++){const q=k*n+j;flip?idx.push(q,q+1,q+n,q+1,q+n+1,q+n):idx.push(q,q+n,q+1,q+1,q+n,q+n+1)}
        return geometry(pos,idx);
      };
      const turn=area([...f,...[...b].reverse()])>0; // front runs counterclockwise around the section
      list.push(skin(f,!turn),skin(b,turn));
      for(const j of [0,n-1]){
        const pos=[],idx=[],first=(j===0)===turn;
        for(let k=0;k<=steps;k++){const a=(start+length*k/steps)*DEG;for(const [r,z] of [b[j],f[j]])pos.push(r*Math.cos(a),r*Math.sin(a),z)}
        for(let k=0;k<steps;k++){const q=2*k;first?idx.push(q,q+2,q+1,q+1,q+2,q+3):idx.push(q,q+1,q+2,q+1,q+3,q+2)}
        list.push(geometry(pos,idx));
      }
      for(const end of [0,1]){
        const a=(start+length*end)*DEG,pos=[],idx=[];
        for(let j=0;j<n;j++)for(const [r,z] of [f[j],b[j]])pos.push(r*Math.cos(a),r*Math.sin(a),z);
        for(let j=0;j<n-1;j++){const q=2*j;(end===1)===turn?idx.push(q,q+1,q+2,q+1,q+3,q+2):idx.push(q,q+2,q+1,q+1,q+2,q+3)}
        list.push(geometry(pos,idx));
      }
      return merge(list);
    }
    // A closed double skin with openings. `holes` are {t:[from,to] degrees, s:[from,to] indices}.
    function shell(inner,outer,angles,holes){
      const n=inner.length,m=angles.length-1,list=[];
      const hollow=(k,j)=>{const a=(angles[k]+angles[k+1])/2;return holes.some(h=>a>h.t[0]&&a<h.t[1]&&j>=h.s[0]&&j<h.s[1])};
      const at=(line,k,j)=>{const [r,z]=line[(j+n)%n],a=angles[k]*DEG;return [r*Math.cos(a),r*Math.sin(a),z]};
      for(const [line,flip] of [[outer,false],[inner,true]]){
        const pos=[],idx=[];
        for(let k=0;k<=m;k++)for(let j=0;j<=n;j++)pos.push(...at(line,k,j));
        for(let k=0;k<m;k++)for(let j=0;j<n;j++){
          if(hollow(k,j))continue;
          const q=k*(n+1)+j,w=n+1;flip?idx.push(q,q+1,q+w,q+1,q+w+1,q+w):idx.push(q,q+w,q+1,q+1,q+w,q+w+1);
        }
        list.push(geometry(pos,idx));
      }
      const pos=[],idx=[],quad=(a,b,c,d)=>{const q=pos.length/3;pos.push(...a,...b,...c,...d);idx.push(q,q+1,q+2,q,q+2,q+3)};
      for(let k=0;k<m;k++)for(let j=0;j<n;j++){
        if(hollow(k,j))continue;
        const solid=(a,b)=>a>=0&&a<m&&!hollow(a,(b+n)%n);
        if(!solid(k-1,j))quad(at(inner,k,j),at(outer,k,j),at(outer,k,j+1),at(inner,k,j+1));
        if(!solid(k+1,j))quad(at(outer,k+1,j),at(inner,k+1,j),at(inner,k+1,j+1),at(outer,k+1,j+1));
        if(!solid(k,j-1))quad(at(outer,k,j),at(inner,k,j),at(inner,k+1,j),at(outer,k+1,j));
        if(!solid(k,j+1))quad(at(inner,k,j+1),at(outer,k,j+1),at(outer,k+1,j+1),at(inner,k+1,j+1));
      }
      list.push(geometry(pos,idx));return merge(list);
    }
    // A closed loop in the R,Z plane with thickness across it. y0 and y1 give the two side faces at each radius.
    function hoop(line,d0,d1,y0,y1){
      const inside=offset(line,d0,true),outside=offset(line,d1,true),n=line.length,list=[];
      const strip=(p,q)=>{const pos=[],idx=[];for(let i=0;i<=n;i++)pos.push(...p(i%n),...q(i%n));for(let i=0;i<n;i++){const b=2*i;idx.push(b,b+1,b+2,b+1,b+3,b+2)}list.push(geometry(pos,idx))};
      const pt=(l,y)=>(i)=>{const [r,z]=l[i];return [r,y(r),z]};
      strip(pt(outside,y0),pt(outside,y1));strip(pt(inside,y1),pt(inside,y0));
      strip(pt(inside,y0),pt(outside,y0));strip(pt(outside,y1),pt(inside,y1));
      return merge(list);
    }
    // A rectangular duct along +x. Sections are [x, half width, half height] of the bore; t is the wall.
    function duct(sections,t){
      const pos=[],idx=[],quad=(a,b,c,d)=>{const q=pos.length/3;pos.push(...a,...b,...c,...d);idx.push(q,q+1,q+2,q,q+2,q+3)};
      const corner=([x,y,z],k,w)=>{const [a,b]=[[-1,-1],[1,-1],[1,1],[-1,1]][k%4];return [x,a*(y+w),b*(z+w)]};
      for(let k=0;k<4;k++){
        for(let i=0;i<sections.length-1;i++){
          const s=sections[i],e=sections[i+1];
          quad(corner(s,k,t),corner(s,k+1,t),corner(e,k+1,t),corner(e,k,t));
          quad(corner(s,k+1,0),corner(s,k,0),corner(e,k,0),corner(e,k+1,0));
        }
        const s=sections[0],e=sections[sections.length-1];
        quad(corner(s,k,0),corner(s,k+1,0),corner(s,k+1,t),corner(s,k,t));
        quad(corner(e,k+1,0),corner(e,k,0),corner(e,k,t),corner(e,k+1,t));
      }
      const g=geometry(pos,idx),p=g.attributes.position; // outward check: flip once if the volume is negative
      let vol=0;const a=V(),b=V(),c=V();
      for(let i=0;i<idx.length;i+=3){a.fromBufferAttribute(p,idx[i]);b.fromBufferAttribute(p,idx[i+1]);c.fromBufferAttribute(p,idx[i+2]);vol+=a.dot(b.cross(c))}
      if(vol<0){for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];g.setIndex(idx);g.computeVertexNormals()}
      return g;
    }
    // A flat rectangular flange facing +x, with an optional opening and round holes.
    function flange(x,t,hy,hz,open,holes){
      const sh=new THREE.Shape([[-hy,-hz],[hy,-hz],[hy,hz],[-hy,hz]].map(p=>new THREE.Vector2(...p)));
      if(open)sh.holes.push(new THREE.Path([[-open[0],-open[1]],[-open[0],open[1]],[open[0],open[1]],[open[0],-open[1]]].map(p=>new THREE.Vector2(...p))));
      for(const [y,z,r] of holes||[]){const h=new THREE.Path();h.absarc(y,z,r,0,2*Math.PI,true);sh.holes.push(h)}
      const g=new THREE.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false,curveSegments:8});g.deleteAttribute('uv');
      return g.applyMatrix4(new THREE.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)).setPosition(x,0,0));
    }
    // A straight bar between two points, `w` wide and `h` high.
    function bar(p,q,w,h){
      const a=V(...p),b=V(...q),x=b.clone().sub(a),len=x.length();x.normalize();
      const y=V(0,0,1).cross(x);if(y.lengthSq()<1e-6)y.set(-p[1],p[0],0);y.normalize();
      return box(0,len,-w/2,w/2,-h/2,h/2).applyMatrix4(new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)).setPosition(a));
    }

    // ---------- Pieces ----------
    function piece(part,label,deg,o={}){
      const parent=new THREE.Group();parent.rotation.z=deg*DEG;root3.add(parent);
      const g=new THREE.Group();
      Object.assign(g.userData,{part,label,apart:V(o.dx||0,o.dy||0,o.dz||0),detach:V(o.out||0,0,o.lift||0),front:!!o.front,best:!!o.best});
      parent.add(g);pieces.push(g);return g;
    }
    function tag(pc,m,sub,o={}){m.userData.sub=sub;m.userData.ex=V(...(o.ex||[0,0,0]));if(o.mode)m.userData.mode=o.mode;pc.add(m);return m}
    const add=(pc,g,tone,sub,o)=>tag(pc,paint(g,tone,{part:pc.userData.part}),sub,o);
    const inst=(pc,g,tone,at,sub,o)=>tag(pc,paint.instanced(g,tone,at,{part:pc.userData.part}),sub,o);
    // A full ring whose near part disappears in the cutaway.
    function parted(pc,poly,tone,sub,o={}){
      add(pc,arc(poly,-45,240),tone,sub,{...o,mode:'back'});add(pc,arc(poly,195,120),tone,sub,{...o,mode:'front'});
    }
    const partedAt=(pc,g,tone,angles,sub)=>{for(const front of [false,true]){const list=angles.filter(a=>zone(a)===front);if(list.length)inst(pc,g,tone,list.map(a=>spin(a)),sub,{mode:front?'front':'back'})}};
    // A flat plate cut to a section in the R,Z plane. y0 and y1 give its two faces at each radius.
    function slab(poly,y0,y1){
      const p=ccw(poly),n=p.length,pos=[],idx=[],put=([r,z],y)=>pos.push(r,y,z);
      for(let j=0;j<n;j++){const a=p[j],b=p[(j+1)%n],q=pos.length/3;put(a,y0(a[0]));put(b,y0(b[0]));put(b,y1(b[0]));put(a,y1(a[0]));idx.push(q,q+1,q+2,q,q+2,q+3)}
      const flat=THREE.ShapeUtils.triangulateShape(p.map(q=>new THREE.Vector2(...q)),[]);
      let base=pos.length/3;p.forEach(q=>put(q,y0(q[0])));for(const [a,b,c] of flat)idx.push(base+a,base+b,base+c);
      base=pos.length/3;p.forEach(q=>put(q,y1(q[0])));for(const [a,b,c] of flat)idx.push(base+a,base+c,base+b);
      return geometry(pos,idx);
    }
    const sectors=seq(6,k=>45+60*k); // six 60 degree sectors, a drawing choice

    // ---------- Plasma: two published edges, one shown at a time ----------
    {
      const pc=piece('plasma','Confined volume',0,{lift:40});
      let inkId;
      for(const [id,P] of Object.entries(D.shapes)){
        const tubes=P.legs.map(l=>arc([...offset(l,P.w,false),...offset(l,-P.w,false).reverse()],0,360,120));
        const line=ccw(P.edge),n=line.length,steps=144,pos=[],idx=[];
        for(let k=0;k<=steps;k++)for(const [r,z] of line){const q=2*Math.PI*k/steps;pos.push(r*Math.cos(q),r*Math.sin(q),z)}
        for(let k=0;k<steps;k++)for(let j=0;j<n;j++){const p=k*n+j,q=k*n+(j+1)%n;idx.push(p,p+n,q,q,p+n,q+n)}
        const mesh=tag(pc,paint(merge([geometry(pos,idx),...tubes]),'plasma',{part:'plasma'}),P.name);
        mesh.userData.shape=id;mesh.renderOrder=6;
        // Only one shape is drawn at a time. Both carry one ink id, so the ink pass treats either as the plasma.
        inkId??=mesh.userData.inkId;mesh.userData.inkId=inkId;
      }
    }

    // ---------- Field-shaping coils: 18 rings, corner points from S1 ----------
    const caseOf={};
    for(const [name,q] of Object.entries(D.fcoils)){
      const num=+name[1],up=name[2]==='A',s=up?1:-1,rise={1:200,2:200,3:200,4:200,5:225,6:165,7:185,8:255,9:255}[num];
      const pc=piece('fcoils',name,0,{dz:s*rise,lift:s*45,best:name==='F9A'});
      const c=q.reduce((a,p)=>[a[0]+p[0]/4,a[1]+p[1]/4],[0,0]);
      for(const [mode,from,len] of [['back',-45,240],['front',195,120]])
        // A tone of its own for each winding, so that its colour can show the direction of its current (config.js).
        tag(pc,paint(arc(q,from,len,len/2.5),'coil'+name,{part:'fcoils'}),'Winding',{mode}).userData.coil=name;
      if(num===6||num===7){
        // Stainless cases that also hold one ohmic heating turn (S4). The plate thickness is an assumption.
        const e=q.map(([r,z])=>[r,z*s]).sort((a,b)=>a[1]-b[1]),lo=e.slice(0,2).sort((a,b)=>a[0]-b[0]),hi=e.slice(2).sort((a,b)=>a[0]-b[0]),t=1.3,g=.3,h=4.6;
        const k=(hi[1][0]-lo[1][0])/(hi[1][1]-lo[1][1]),R=(r,z,z0)=>r+k*(z-z0);
        const zl=lo[0][1]-g,zh=hi[0][1]+h,back=(d,z)=>R(lo[1][0]+d,z,lo[1][1]),front=(d,z)=>R(lo[0][0]+d,z,lo[0][1]);
        const web=[[back(g,zl-t),zl-t],[back(g+t,zl-t),zl-t],[back(g+t,zh+t),zh+t],[back(g,zh+t),zh+t]];
        const low=[[front(0,zl-t),zl-t],[back(g,zl-t),zl-t],[back(g,zl),zl],[front(0,zl),zl]],top=[[front(0,zh),zh],[back(g,zh),zh],[back(g,zh+t),zh+t],[front(0,zh+t),zh+t]];
        for(const p of [web,low,top])parted(pc,p.map(([r,z])=>[r,z*s]),'steel2','Coil case');
        caseOf[name]={R:back(g+t,(zl+zh)/2),low:zl-t,high:zh+t,back:z=>back(g+t,z)};
      } else {
        const inner=c[0]<100,w=inner?1.1:2.4;
        // Thin clamps around the block, an illustrative fixing.
        const n=inner?12:24,o=offset(ccw(q),.9,true),clamp=arc(o,-w*(inner?1.2:.5),w*(inner?2.4:1),1);
        partedAt(pc,clamp,'steel2',seq(n,k=>(k+.5)*360/n),'Coil clamps');
      }
    }

    // ---------- Ohmic heating coil: all 122 turns, from S1 ----------
    {
      const gap=.25,turn=([r0,r1,z0,z1],f,l)=>arc(rect(r0+gap,r1-gap,z0+gap,z1-gap),f,l,l/5);
      const core=D.ecoil.filter(q=>q[1]<79),rest=D.ecoil.filter(q=>q[1]>=79);
      const pc=piece('ecoil','Solenoid',0,{dz:470,lift:60,best:true});
      add(pc,merge(core.map(q=>turn(q,0,360))),'copper','Solenoid turns');
      for(const s of [1,-1]){
        const pc=piece('ecoil',s>0?'Outer turns, upper':'Outer turns, lower',0,{dz:s*330,lift:s*40}),list=rest.filter(q=>q[2]*s>0);
        for(const [mode,f,l] of [['back',-45,240],['front',195,120]])add(pc,merge(list.map(q=>turn(q,f,l))),'copper','Outer turns',{mode});
      }
    }

    // ---------- Toroidal field coil: 24 bundles of six turns ----------
    {
      const T=D.tf,W=T.w/2,tan=Math.tan(180/T.n*DEG),half=(r)=>Math.min(W,r*tan-.35),brk=(W+.35)/tan;
      // Add a corner where the wedge meets the parallel part, so that the side faces stay true.
      const split=(poly)=>poly.flatMap((p,i)=>{const q=poly[(i+1)%poly.length],lo=Math.min(p[0],q[0]),hi=Math.max(p[0],q[0]);return lo<brk-.01&&hi>brk+.01?[p,[brk,p[1]+(q[1]-p[1])*(brk-p[0])/(q[0]-p[0])]]:[p]});
      const turns=(poly)=>merge(seq(6,i=>slab(split(poly),r=>half(r)*(-1+i/3)+.18,r=>half(r)*(-1+(i+1)/3)-.18)));
      const flip=(p)=>p.map(([r,z])=>[r,-z]);
      const bore=smooth(T.bore,60,false),rim=smooth(T.rim,60,false);
      const at=(line,test)=>line.filter(test);
      // Joint planes read off the S3 figure: inner leg to top piece, top piece to outer leg.
      const outUp=[...at(rim,([r,z])=>z>0),...T.steps.slice().reverse(),[194,183],...at(bore,([r,z])=>r>196&&z>0).sort((a,b)=>b[1]-a[1])];
      const outer=[...outUp,...flip(outUp).reverse()].filter((p,i,l)=>{const q=l[(i+l.length-1)%l.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>.05});
      const top=[[56.6,232.6],[72,243],[140.4,243],[193.4,183.6],...at(bore,([r,z])=>r>79.6&&r<192.8&&z>0).sort((a,b)=>b[0]-a[0]),[79,193.2]];
      const inner=[...T.inner,[56,232.2],[78.4,192.8],...T.innerBore];
      const leg=[...inner,...flip(inner).reverse()];
      const solid={inner:turns(leg),top:merge([turns(top),turns(flip(top))]),outer:turns(outer)};
      const core=seq(5,i=>slab(outer,()=>W*(-1+(i+1)/3)-.18,()=>W*(-1+(i+1)/3)+.18));
      const skin=merge(core);
      for(let k=0;k<T.n;k++){
        const deg=T.first+k*360/T.n,pc=piece('tf','Bundle at '+deg.toFixed(1)+'°',deg,{dx:400,out:60,front:zone(deg),best:k===21});
        add(pc,solid.inner,'wrap','Inner leg');add(pc,solid.top,'wrap','Top and bottom pieces');
        add(pc,solid.outer,'wrap','Outer leg');add(pc,skin,'graphite','Turn insulation');
      }
      D.tf.outline={outer,top,leg};
      D.tf.line=[...T.rim,[140,243],[72,243],[43.5,220],[26,155],[26,-155],[43.5,-220],[72,-243],[140,-243],...T.rim.filter(([r,z])=>z>0).map(([r,z])=>[r,-z]).reverse()];
    }

    // ---------- Vacuum vessel: one continuous Inconel shell, drawn in six sectors ----------
    const Q=D.port,O=D.oblique,U1=D.upright;
    const wallR=(z)=>{const l=D.vv.inner.filter(([r])=>r>190);for(let i=0;i<l.length;i++){const a=l[i],b=l[(i+1)%l.length];if((a[1]-z)*(b[1]-z)<=0&&a[1]!==b[1])return a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])}return 243.2};
    {
      const cuts=[0,-Q.hz-3,Q.hz+3,O.z-O.hz-1.6,O.z+O.hz+1.6,-O.z-O.hz-1.6,-O.z+O.hz+1.6];
      const inner=[],outer=[],I=D.vv.inner,X=D.vv.outer,m=I.length;
      for(let i=0;i<m;i++){
        const a=I[i],b=I[(i+1)%m],c=X[i],d=X[(i+1)%m],ts=new Set([0]);
        const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/14));for(let k=1;k<n;k++)ts.add(k/n);
        if(a[0]>200&&b[0]>200)for(const z of cuts){const t=(z-a[1])/(b[1]-a[1]);if(t>.001&&t<.999)ts.add(t)}
        if(Math.abs(a[1]-b[1])<.1)for(const r of [U1.r-U1.h-1.2,U1.r+U1.h+1.2]){const t=(r-a[0])/(b[0]-a[0]);if(t>.001&&t<.999)ts.add(t)}
        for(const t of [...ts].sort((p,q)=>p-q)){inner.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);outer.push([c[0]+(d[0]-c[0])*t,c[1]+(d[1]-c[1])*t])}
      }
      const n=inner.length,idx=(test)=>{const l=seq(n,i=>i).filter(i=>test(inner[i]));return [Math.min(...l),Math.max(...l)]};
      const near=(v,w)=>Math.abs(v-w)<.02;
      const rows={mid1:idx(([r,z])=>r>200&&(near(z,0)||near(z,Q.hz+3))),ob1:idx(([r,z])=>r>200&&z>0&&(near(z,O.z-O.hz-1.6)||near(z,O.z+O.hz+1.6))),
        ob2:idx(([r,z])=>r>200&&z<0&&(near(z,-O.z-O.hz-1.6)||near(z,-O.z+O.hz+1.6))),
        up:idx(([r,z])=>z>140&&(near(r,U1.r-U1.h-1.2)||near(r,U1.r+U1.h+1.2))),dn:idx(([r,z])=>z<-140&&(near(r,U1.r-U1.h-1.2)||near(r,U1.r+U1.h+1.2)))};
      rows.mid2=[seq(n,i=>i).find(i=>inner[i][0]>200&&near(inner[i][1],-Q.hz-3)),n];
      const w=Math.asin((Q.hy+2.6)/244)/DEG,v=Math.asin((O.hy+1.3)/226)/DEG,u=Math.asin((U1.h+1)/U1.r)/DEG;
      const at=[-15,15],angles=[...new Set([...seq(13,k=>-30+5*k),...at.flatMap(a=>[-w,-v,-u,u,v,w].map(d=>a+d))])].sort((p,q)=>p-q);
      const holes=at.flatMap(a=>[{t:[a-w,a+w],s:rows.mid1},{t:[a-w,a+w],s:rows.mid2},{t:[a-v,a+v],s:rows.ob1},{t:[a-v,a+v],s:rows.ob2},{t:[a-u,a+u],s:rows.up},{t:[a-u,a+u],s:rows.dn}]);
      const wall=shell(inner,outer,angles,holes);
      sectors.forEach((deg,i)=>{const pc=piece('vessel','Sector at '+deg+'°',deg,{dx:70,out:40,front:zone(deg)});add(pc,wall,'steel','Vessel wall')});
    }
    const portAngles=seq(12,k=>30*k); // the beam boxes stand at 30, 150, 210 and 330 degrees (S3)

    // ---------- Ports. Sizes, places and the bolted cover are illustrative ----------
    {
      const f=Q.face,g=f+Q.gasket,by=Q.fy-3.2,bz=Q.fz-3.2;
      const holes=[...seq(5,k=>[-1,1].map(s=>[s*by,-bz+2*bz*k/4])).flat(),...[-1,1].flatMap(s=>[-1,0,1].map(e=>[e*by/2,s*bz]))];
      const b=D.bolt,bored=holes.map(([y,z])=>[y,z,b.r+.15]),open=[Q.hy,Q.hz];
      const neck=merge([duct([[244.6,Q.hy,Q.hz],[f-Q.ft,Q.hy,Q.hz]],Q.t),flange(f-Q.ft,Q.ft,Q.fy,Q.fz,open,bored)]);
      const seal=flange(f,Q.gasket,Q.hy+2.6,Q.hz+2.6,[Q.hy+.8,Q.hz+.8]);
      const cover=merge([flange(g,Q.ft,Q.fy,Q.fz,null,bored),box(g+Q.ft,g+Q.ft+3,-1.5,1.5,-24,24),...[-14,14].map(z=>box(g+Q.ft,g+Q.ft+3,-17,17,z-1.5,z+1.5))]);
      const frame=flange(g,Q.ft,Q.fy,Q.fz,open,bored);
      const len=2*Q.ft+Q.gasket+4;
      const screw=merge([drum(b.af/Math.sqrt(3),b.head,6).translate(0,b.head/2,0),drum(b.r,len,12).translate(0,-len/2,0)]).rotateZ(-Math.PI/2);
      const nut=(()=>{const s=new THREE.Shape(seq(6,k=>new THREE.Vector2(b.af/Math.sqrt(3)*Math.cos(k*Math.PI/3),b.af/Math.sqrt(3)*Math.sin(k*Math.PI/3))));const h=new THREE.Path();h.absarc(0,0,b.r+.05,0,2*Math.PI,true);s.holes.push(h);const e=new THREE.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:10});e.deleteAttribute('uv');return e.rotateY(Math.PI/2)})();
      // Slanted foot for the ports above and below the midplane.
      const slant=(s)=>{const d=duct([[220,O.hy,O.hz],[O.face-2,O.hy,O.hz]],1.4),p=d.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i)+s*O.z;p.setXYZ(i,p.getX(i)<230?wallR(z)+1.2:p.getX(i),p.getY(i),z)}d.computeVertexNormals();return d};
      const lid=(s)=>merge([flange(O.face-2,2,O.hy+4.4,O.hz+4.4,[O.hy,O.hz]),flange(O.face+.2,2.2,O.hy+4.4,O.hz+4.4)]).translate(0,0,s*O.z);
      const pipe=(s)=>{const g=merge([duct([[143.6,U1.h,U1.h],[U1.top,U1.h,U1.h]],1)]);g.rotateY(-Math.PI/2);if(s<0)g.rotateX(Math.PI);return g.translate(U1.r,0,0)};
      const cap=(s)=>box(U1.r-U1.h-4,U1.r+U1.h+4,-U1.h-4,U1.h+4,s>0?U1.top:-U1.top-3.4,s>0?U1.top+3.4:-U1.top);
      const slants={1:slant(1),'-1':slant(-1)},lids={1:lid(1),'-1':lid(-1)},pipes={1:pipe(1),'-1':pipe(-1)},caps={1:cap(1),'-1':cap(-1)};
      for(const deg of portAngles){
        const plain=!D.beams.some(([a])=>a===deg);
        const pc=piece('ports','Midplane port at '+deg+'°',deg,{dx:110,out:60,front:zone(deg),best:deg===300});
        add(pc,neck,'steel','Port duct');add(pc,plain?cover:frame,'steel2','Cover plate',{ex:[34,0,0]});
        add(pc,seal,'copper','Gasket',{ex:[17,0,0]});
        inst(pc,screw,'bolt',holes.map(([y,z])=>shift(g+Q.ft,y,z)),'Bolts',{ex:[70,0,0]});
        inst(pc,nut,'bolt',holes.map(([y,z])=>shift(f-Q.ft-1.6,y,z)),'Nuts',{ex:[-14,0,0]});
        for(const s of [1,-1]){
          const pc=piece('ports',(s>0?'Upper':'Lower')+' outer port at '+deg+'°',deg,{dx:110,dz:s*40,out:50,front:zone(deg)});
          add(pc,slants[s],'steel','Small port duct');add(pc,lids[s],'steel2','Small port cover');
          const up=piece('ports',(s>0?'Top':'Bottom')+' port at '+deg+'°',deg,{dx:40,dz:s*120,lift:s*40,front:zone(deg)});
          add(up,pipes[s],'steel','Small port duct');add(up,caps[s],'steel2','Small port cover');
        }
      }
    }

    // ---------- First wall: the April 2022 limiter line (S1). Tile thickness and joints are illustrative ----------
    const W0=D.wall,ix=(r,z)=>W0.reduce((b,p,i)=>Math.hypot(p[0]-r,p[1]-z)<Math.hypot(W0[b][0]-r,W0[b][1]-z)?i:b,0);
    const run=(a,b)=>W0.slice(ix(...a),ix(...b)+1);
    const tiled=(poly,n,gap=.12)=>merge(seq(n,k=>arc(poly,-30+k*60/n+gap/2,60/n-gap,Math.max(1,Math.round(20/n)))));
    {
      const post=merge(seq(15,k=>{const z0=-121.4,h=(111.4-z0)/15;return tiled(rect(99.1,101.7,z0+k*h+.12,z0+(k+1)*h-.12),6,.2)}));
      for(const deg of sectors){const pc=piece('post','Sector at '+deg+'°',deg,{dx:70,out:-30,front:zone(deg)});add(pc,post,'graphite','Centre post tiles')}

      const outer=run([210.6,100],[213.2,-94.6]).filter(([r,z])=>z!==-73.6),back=[[213.6,100],[211.8,87.2],[225.2,53],[227.4,45.7],[233,30],[237.2,22],[238,6],[238,-41.5],[238.2,-43],[226.6,-70.5],[222.8,-78],[216.2,-94.6]];
      const atZ=(l,z)=>{for(let i=0;i<l.length-1;i++)if(l[i][1]>=z&&l[i+1][1]<=z){const d=l[i][1]-l[i+1][1],t=d?(l[i][1]-z)/d:0;return [l[i][0]+(l[i+1][0]-l[i][0])*t,z]}return [...l[l.length-1]]};
      const band=(hi,lo)=>{const cut=(l)=>[atZ(l,hi),...l.filter(([r,z])=>z<hi-.01&&z>lo+.01),atZ(l,lo)];return [...cut(outer),...cut(back).reverse()]};
      // Rows between these heights. Rows marked 1 stay open in front of the drawn ports.
      const rows=[[100,88.6,0],[88.4,63.6,1],[63.4,46,0],[45.8,28.2,0],[28,14,1],[13.8,0.1,1],[-.1,-14,1],[-14.2,-28,1],[-28.2,-46,0],[-46.2,-63.4,0],[-63.6,-79,1],[-79.2,-94.6,0]];
      const cell=(a)=>rows.filter(r=>!r[2]||Math.abs(Math.abs(a)-15)>5.1).map(([hi,lo])=>arc(band(hi,lo),a-2.44,4.88,1));
      for(const deg of sectors){
        const pc=piece('outerWall','Sector at '+deg+'°',deg,{dx:70,out:-40,front:zone(deg)});
        const skip=(a)=>D.helicon&&Math.abs((((deg+a-D.helicon.deg)%360)+540)%360-180)<D.helicon.span/2+2.6;
        const list=seq(12,k=>-27.5+5*k),z=D.helicon?.z||0,h=(D.helicon?.h||0)/2+3;
        add(pc,merge(list.flatMap(a=>skip(a)?rows.filter(r=>(!r[2]||Math.abs(Math.abs(a)-15)>5.1)&&(r[0]<z-h||r[1]>z+h)).map(([hi,lo])=>arc(band(hi,lo),a-2.44,4.88,1)):cell(a))),'graphite','Outer wall tiles');
      }

      // Upper divertor
      const slotIn=[...run([101.9,111.6],[128.1,134.8]),[128.1,139],[109.8,139],[99,128.2],[99,111.8]];
      const slotTop=rect(128.4,141.9,134.8,139),nose=[...run([141.9,131],[149.6,122.8]),[149.6,126.6],[143,134.2],[141.9,134.4]];
      const baffle=[...run([149.1,121.3],[210.6,100]),[212.6,102.6],[206,107.2],[178.6,110.4],[165,111],[154,113.6],[152.6,121.3]];
      const tie=(p,q,t=1.2,half=.5)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),x=(q[0]-p[0])/l*t,z=(q[1]-p[1])/l*t;return arc([[p[0]-z,p[1]+x],[q[0]-z,q[1]+x],[q[0]+z,q[1]-x],[p[0]+z,p[1]-x]],-half,2*half,1)};
      const ribs=(g)=>merge([-25,-5,5,25].map(a=>g.clone().rotateZ(a*DEG)));
      const upTie=ribs(merge([tie([204,106.4],[210,109.6]),tie([170,110],[170,142.2]),tie([152.8,120],[152.8,142.2],1),tie([146,130],[146,142.2],1),tie([135,138.6],[135,142.2]),tie([115,138.6],[115,142.2])]));
      const loTie=ribs(merge([tie([206,-101.6],[211.2,-110.2]),tie([172,-126.6],[172,-142.2]),tie([148,-126.6],[148,-142.2]),tie([135,-138],[135,-142.2]),tie([120,-138],[120,-142.2]),tie([108,-131.4],[104.4,-135.2])]));
      const slope=[...run([213.2,-94.6],[178.4,-115.9]),[180.2,-118.4],[214.7,-97.2]],shelf=[[178,-116.6],...run([174.5,-124],[136.9,-132.2]),[139.4,-132.2],[139.6,-127.4],[176.6,-126.8],[180,-119.2]];
      const floor=[[142.8,-135.8],[116.6,-135.9],[116,-138.5],[142.8,-138.5]],corner=[[116.2,-135.8],[101.7,-122],[99.6,-124],[115,-138.4]];
      const G={upIn:tiled(slotIn,8),upTop:tiled(slotTop,8),nose:tiled(nose,8),baffle:tiled(baffle,8),slope:tiled(slope,12),shelf:tiled(shelf,12),floor:tiled(floor,8),corner:tiled(corner,8)};
      const pump=arc(seq(16,k=>[160+4.5*Math.cos(k*Math.PI/8),-134.8+4.5*Math.sin(k*Math.PI/8)]),-29.9,59.8);
      for(const deg of sectors){
        const up=piece('upperDivertor','Sector at '+deg+'°',deg,{dx:70,dz:150,out:-20,lift:-40,front:zone(deg),best:deg===345});
        add(up,G.upIn,'graphite','Inner tiles');add(up,G.upTop,D.slotTone||'graphite','Slot roof tiles');add(up,G.nose,'graphite','Slot outer tiles');add(up,G.baffle,'graphite','Outer baffle tiles');add(up,upTie,'steel2','Upper supports');
        const lo=piece('lowerDivertor','Sector at '+deg+'°',deg,{dx:70,dz:-150,out:-20,lift:40,front:zone(deg),best:deg===345});
        add(lo,G.corner,'graphite','Corner tiles');add(lo,G.floor,'graphite','Floor tiles');add(lo,G.shelf,'graphite','Shelf tiles');add(lo,G.slope,'graphite','Outer slope tiles');add(lo,loTie,'steel2','Lower supports');add(lo,pump,'steel','Cryopump');
      }
    }

    // ---------- In-vessel control coils: 12 single-turn loops behind the outer wall tiles (S6) ----------
    {
      const I=D.icoil,r=I.od/2;
      for(const s of [1,-1])for(let k=0;k<6;k++){
        const deg=I.first+60*k,[hi,lo]=s>0?I.upper:I.lower,pc=piece('icoil',(s>0?'Upper':'Lower')+' coil at '+deg+'°',deg,{dx:70,dz:s*30,out:-60,front:zone(deg),best:s>0&&deg===105});
        const pt=([R,z],a)=>V(R*Math.cos(a*DEG),R*Math.sin(a*DEG),s*z),n=18,h=I.span/2,path=new THREE.CurvePath();
        const line=[...seq(n+1,i=>pt(hi,-h+i*I.span/n)),...seq(n+1,i=>pt(lo,h-i*I.span/n))];
        line.forEach((p,i)=>path.add(new THREE.LineCurve3(p,line[(i+1)%line.length])));
        const tube=merge(line.map((p,i)=>{const q=line[(i+1)%line.length],d=q.clone().sub(p),l=d.length();return drum(r,l+r*.5,12).applyMatrix4(new THREE.Matrix4().compose(p.clone().add(q).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)))}));
        add(pc,tube,'teal','Single-turn loop');
        // Clamps closer than 18 cm (S6), to the vessel wall.
        const m=Math.ceil(I.span*DEG*225/17),pads=[hi,lo].flatMap(([R,z])=>seq(m,i=>{const a=-h+(i+.5)*I.span/m;return bar([R-1.6,0,s*z],[wallR(s*z)+.3,0,s*z],2.6,3).applyMatrix4(spin(a))}));
        add(pc,merge(pads),'steel2','Wall clamps');
      }
    }
    // ---------- External control coils: six frames at R 3.2 m (S3, S7) ----------
    {
      const C=D.ccoil,h=C.sec/2;
      const cs=(z)=>arc(rect(C.R-h,C.R+h,z-h,z+h,.7),-C.span/2,C.span,20),wide=h/C.R/DEG;
      const frame=merge([cs(C.hz),cs(-C.hz),...[-1,1].map(e=>arc(rect(C.R-h,C.R+h,-C.hz+h-.2,C.hz-h+.2),e*(C.span/2-wide)-wide,2*wide,1))]);
      const arms=(a)=>[1,-1].flatMap(s=>[box(256,C.R+h+3,-2,2,Math.min(s*108,s*112),Math.max(s*108,s*112)),box(C.R+h+.2,C.R+h+3,-2,2,Math.min(s*(C.hz-4),s*110),Math.max(s*(C.hz-4),s*110))]).map(g=>g.applyMatrix4(spin(a)));
      for(let k=0;k<6;k++){const deg=C.first+60*k,pc=piece('ccoil','Coil at machine angle '+(360-deg)+'°',deg,{dx:470,out:60,front:zone(deg),best:deg===281});
        add(pc,frame,'teal','Coil frame');add(pc,merge([-11,4,19].flatMap(arms)),'steel2','Support arms')}
    }

    // ---------- Structure ----------
    {
      const pc=piece('structure','Between the coil cases',0,{dz:-60,lift:0,out:60});
      const c6=caseOf.F6A,c7=caseOf.F7A,R=(c6.back(0)+248)/2;
      // 14 columns between the two midplane cases and four trunnions (S4). Their places are an assumption.
      const cols=seq(12,k=>15+30*k).flatMap(a=>a%90===15?[a-4,a+4]:a===165||a===345?[]:[a]);
      partedAt(pc,box(255,268,-4,4,-c6.low,c6.low),'steel2',cols,'Midplane columns');
      const web=(s)=>box(248,262,-3.4,3.4,Math.min(s*c6.high,s*c7.low),Math.max(s*c6.high,s*c7.low));
      partedAt(pc,merge([web(1),web(-1)]),'steel2',seq(12,k=>30*k+7),'Case struts');
      partedAt(pc,merge([drum(6,16,24).rotateZ(Math.PI/2).translate(252,0,0)]),'steel',[15,105,195,285],'Vessel trunnions');
      for(const s of [1,-1]){
        const pc=piece('structure',s>0?'Above the machine':'Below the machine',0,{dz:s*400,lift:s*50}),z=(a,b)=>[Math.min(s*a,s*b),Math.max(s*a,s*b)];
        parted(pc,rect(74,120,...z(244,258),1.5),'steel','Prestress ring');
        if(s<0){partedAt(pc,box(96,240,-7,7,-272,-258.2),'steel2',seq(12,k=>30*k+15),'Base beams');partedAt(pc,box(222,240,-9,9,-330,-272),'steel2',seq(12,k=>30*k+15),'Base columns')}
      }
    }

    // ---------- Neutral beams ----------
    {
      const B=D.beam;
      for(const [deg,turn,name] of D.beams){
        // The beam axis passes the machine axis at the tangency radius Rt.
        const tilt=turn*Math.asin(B.Rt/Q.face)/DEG,place=new THREE.Matrix4().makeRotationZ(tilt*DEG).multiply(shift(0,-turn*B.Rt,0)),put=(g)=>g.applyMatrix4(place);
        const cyl=(r,x0,x1,y=0,z=0,seg=48)=>drum(r,x1-x0,seg).rotateZ(-Math.PI/2).translate((x0+x1)/2,y,z);
        const s0=B.s0,s1=B.s1,r=B.r;
        const pc=piece('nbi',name,deg,{dx:520*Math.cos(tilt*DEG),dy:520*Math.sin(tilt*DEG),out:70,front:zone(deg),best:deg===330});
        // Upright tank with domed ends, a schematic of the beam box.
        const c=(s0+s1)/2,tank=new THREE.LatheGeometry([[0,-B.h],[r*.55,-B.h+3],[r*.86,-B.h+14],[r,-B.h+34],[r,B.h-34],[r*.86,B.h-14],[r*.55,B.h-3],[0,B.h]].map(p=>new THREE.Vector2(...p)),64);tank.deleteAttribute('uv');tank.rotateX(Math.PI/2);tank.translate(c,0,0);
        add(pc,put(merge([tank,...[-B.h*.6,0,B.h*.6].map(z=>arc(rect(r-.5,r+5,z-3,z+3),0,360,64).translate(c,0,0))])),'blue','Beam box');
        const f=Q.face+Q.gasket+Q.ft;
        const neck=duct([[f,Q.hy,Q.hz],[f+26,Q.hy+2,Q.hz]],2.4);
        add(pc,merge([neck,put(merge([duct([[f+34,22,30],[s0+r*.2,30,38]],2.4),flange(f+30,5,34,42,[22,30])]))]),'steel','Beam duct');
        const src=[-1,1].map(e=>{const m=new THREE.Matrix4().multiply(new THREE.Matrix4().makeRotationZ(e*B.split*DEG)),g=[cyl(22,c+r*.86,c+r+26,0,0),cyl(27,c+r+26,c+r+31,0,0),cyl(19,c+r+31,c+r+78,0,0),cyl(24,c+r+78,c+r+84,0,0)];const t=e*30;return g.map(q=>q.translate(-c,0,0).applyMatrix4(m).translate(c,t,0))});
        add(pc,put(merge(src.flat())),'steel2','Ion sources');
        add(pc,put(merge([-1,1].flatMap(y=>[-1,1].map(x=>box(c+x*r*.62-7,c+x*r*.62+7,y*r*.62-7,y*r*.62+7,-330,-B.h+34))).concat([arc(rect(r*.5,r*.96,-B.h*.9-8,-B.h*.9),0,360,48).translate(c,0,0)]))),'graphite','Beam box stand');
      }
    }
    // ---------- Electron cyclotron launchers: four dual outside, two top (S8). Toroidal places are an assumption ----------
    {
      const tube=(p,q,r)=>{const a=V(...p),d=V(...q).sub(a),l=d.length();return drum(r,l,20).applyMatrix4(new THREE.Matrix4().compose(a.clone().addScaledVector(d,.5),new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()),V(1,1,1)))};
      const pair=(fn)=>merge([-1,1].flatMap(s=>fn(s*6)));
      const guides=pair(y=>[tube([229,y,76],[372,y,76],2.1)]),fixed=pair(y=>[tube([330,y,76],[336,y,76],3.6),tube([366,y,76],[372,y,76],3.6)]);
      const mirror=pair(y=>[box(-.8,.8,-4.6,4.6,-6,6).applyMatrix4(new THREE.Matrix4().makeRotationY(38*DEG).setPosition(221.6,y,74))]);
      for(const deg of D.ec.outside){const pc=piece('ec','Outside launcher at '+deg+'°',deg,{dx:200,out:60,front:zone(deg),best:deg===120});
        add(pc,mirror,'copper','Steering mirrors',{ex:[-22,0,0]});add(pc,guides,'bronze','Waveguides');add(pc,fixed,'steel2','Waveguide couplings')}
      for(const deg of D.ec.top){const pc=piece('ec','Top launcher at '+deg+'°',deg,{dz:190,lift:60,front:zone(deg)});
        add(pc,merge([tube([148.5,0,146],[148.5,0,330],2.1)]),'bronze','Waveguides');add(pc,merge([tube([148.5,0,286],[148.5,0,292],3.6),tube([148.5,0,324],[148.5,0,330],3.6)]),'steel2','Waveguide couplings')}
    }
    // ---------- Helicon antenna: 30 modules in six groups of five (S9) ----------
    {
      const H=D.helicon,pc=piece('helicon','Outer wall, above the midplane',H.deg,{dx:70,out:-70,front:zone(H.deg),best:true}),slope=Math.atan2(5.7,18);
      const face=226.6-2,pitch=H.span/30;
      const place=(a)=>spin(a).multiply(shift(face,0,H.z)).multiply(new THREE.Matrix4().makeRotationY(-slope));
      const tilt=new THREE.Matrix4().makeRotationX(H.tilt*DEG);
      const at=seq(30,k=>place((k-14.5)*pitch));
      inst(pc,merge([box(1.4,7.6,-2.1,2.1,-9.6,9.6)]).applyMatrix4(tilt),'copper',at,'Antenna modules');
      inst(pc,merge(seq(9,i=>box(0,.7,-2.1,2.1,-9.4+i*2.15,-8+i*2.15))).applyMatrix4(tilt),'steel',at,'Faraday screen',{ex:[-22,0,0]});
      const plate=merge(seq(6,k=>arc([[face+8.2+3.3,H.z-10.5],[face+9.4+3.3,H.z-10.5],[face+9.4-3.3,H.z+10.5],[face+8.2-3.3,H.z+10.5]],(k-3)*H.span/6+.2,H.span/6-.4,4)));
      add(pc,plate,'steel2','Backplates');
    }
    // ---------- Divertor Thomson scattering: laser path at R 1.485 m (S12). The toroidal place is an assumption ----------
    {
      const X=D.thomson,pc=piece('thomson','Vertical laser path at '+X.deg+'°',X.deg,{dx:70,out:-30,front:zone(X.deg),best:true});
      const rod=(r,z0,z1)=>drum(r,z1-z0,20).rotateX(Math.PI/2).translate(X.r,0,(z0+z1)/2);
      add(pc,rod(.8,-262,284),'laser','Laser path');
      add(pc,merge([rod(4,-300,-265.6),rod(6,-284,-280),rod(4,265.6,284)]),'steel2','Entry tube');
      add(pc,box(X.r-7,X.r+7,-7,7,284,304),'graphite','Beam dump');
    }

    // Drop triangles without area, once per shared buffer.
    const seen=new Set(),a=V(),b=V(),c=V();
    root3.traverse(m=>{
      if(!m.isMesh||seen.has(m.geometry))return;
      const g=m.geometry,p=g.attributes.position,ix=g.index?.array,n=ix?.length??p.count,keep=[];seen.add(g);
      for(let j=0;j<n;j+=3){
        const [x,y,z]=ix?[ix[j],ix[j+1],ix[j+2]]:[j,j+1,j+2];
        a.fromBufferAttribute(p,x);b.fromBufferAttribute(p,y).sub(a);c.fromBufferAttribute(p,z).sub(a);
        const s=b.lengthSq()*c.lengthSq();if(s-b.dot(c)**2>s*1e-9)keep.push(x,y,z);
      }
      if(keep.length!==n)g.setIndex(keep);
    });
    return {root:root3,pieces};
  }
  root.MachineGeometry={build,D};
})(globalThis);

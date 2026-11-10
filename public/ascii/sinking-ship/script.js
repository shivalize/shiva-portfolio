(() => {
  "use strict";

  const canvas = document.getElementById("art");
  const ctx = canvas.getContext("2d", { alpha: false });
  const pauseBtn = document.getElementById("pause");
  const fullBtn = document.getElementById("fullscreen");

  // The scene is drawn as a fine ink illustration, then translated into ASCII.
  // This keeps the boat readable while allowing every plank, ripple and rope
  // to move independently without a heavy video or image asset.
  const W = 1200, H = 700;
  const source = document.createElement("canvas");
  source.width = W; source.height = H;
  const s = source.getContext("2d");
  const sampleCanvas = document.createElement("canvas");
  const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });
  const chars = "  .,:;!|iIl1/\\()[]{}-_~=+*xXzcvunrjftLCJUY0QOZmwqpdbkhao#MW&8%B@$";

  let vw = 0, vh = 0, dpr = 1, cols = 180, rows = 0, cellW = 0, cellH = 0;
  let paused = false, t = 0, last = 0, mouse = {x: .5, y: .5, active: false};
  let impact = null;
  let resizeTimer = 0;
  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));

  function resize() {
    vw = innerWidth; vh = innerHeight; dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(vw*dpr); canvas.height = Math.round(vh*dpr);
    canvas.style.width = vw+"px"; canvas.style.height = vh+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    // Full-viewport character grid: fill wide and tall screens edge-to-edge.
    cols = clamp(Math.round(vw/(vw < 700 ? 5.8 : 5.0)), 90, 300);
    rows = clamp(Math.round(vh/(vh < 500 ? 8.0 : 7.2)), 45, 180);
    cellW = vw/cols; cellH = vh/rows;
  }

  function path(points, stroke="#dce4e7", width=2, alpha=1) {
    s.save(); s.globalAlpha=alpha; s.strokeStyle=stroke; s.lineWidth=width;
    s.lineCap="round"; s.lineJoin="round"; s.beginPath();
    points.forEach((p,i)=> i ? s.lineTo(p[0],p[1]) : s.moveTo(p[0],p[1]));
    s.stroke(); s.restore();
  }
  function curve(draw, stroke="#dce4e7", width=2, alpha=1) {
    s.save(); s.globalAlpha=alpha; s.strokeStyle=stroke; s.lineWidth=width;
    s.lineCap="round"; s.lineJoin="round"; s.beginPath(); draw(s); s.stroke(); s.restore();
  }
  function fill(draw, color, alpha=1) {
    s.save(); s.globalAlpha=alpha; s.fillStyle=color; s.beginPath(); draw(s); s.fill(); s.restore();
  }
  function inkText(text,x,y,size=12,alpha=.7) {
    s.save(); s.globalAlpha=alpha; s.fillStyle="#dce4e7";
    s.font=`${size}px monospace`; s.fillText(text,x,y); s.restore();
  }

  function drawSky(time) {
    const g=s.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#020406"); g.addColorStop(.62,"#071015"); g.addColorStop(1,"#0b171c");
    s.fillStyle=g; s.fillRect(0,0,W,H);
    // Sparse cold stars / distant mist.
    for(let i=0;i<65;i++){
      const x=(i*197.37)%W, y=(i*83.91)%330;
      s.fillStyle=`rgba(190,218,229,${.12+.12*Math.sin(t*.4+i)})`;
      s.fillRect(x,y,1.4,1.4);
    }
    const mist=s.createRadialGradient(600,390,30,600,390,620);
    mist.addColorStop(0,"rgba(38,67,77,.12)"); mist.addColorStop(1,"rgba(0,0,0,0)");
    s.fillStyle=mist; s.fillRect(0,0,W,H);
    // Shooting stars pass occasionally, travelling diagonally across the night.
    for(let n=0;n<2;n++){
      const cycle=17+n*23;
      const phase=(time+ n*8)%cycle;
      if(phase<2.2){
        const q=phase/2.2;
        const sx=-80+q*1450, sy=95+n*74+q*165;
        const tail=s.createLinearGradient(sx-170,sy-45,sx,sy);
        tail.addColorStop(0,"rgba(94,177,255,0)");
        tail.addColorStop(.72,"rgba(106,194,255,.2)");
        tail.addColorStop(1,"rgba(222,249,255,.98)");
        s.save();s.strokeStyle=tail;s.lineWidth=2.4;s.beginPath();
        s.moveTo(sx-170,sy-45);s.lineTo(sx,sy);s.stroke();
        s.shadowColor="#83d9ff";s.shadowBlur=18;
        s.fillStyle="#e4fbff";s.beginPath();s.arc(sx,sy,2.4,0,Math.PI*2);s.fill();
        s.restore();
      }
    }
  }

  function drawBoat(sink, bob, tilt) {
    s.save();
    s.translate(0, bob + sink);
    s.translate(600, 420);
    s.rotate(tilt);
    s.translate(-600,-420);

    // Broken mast, crossbar, and rigging.
    path([[720,430],[760,175],[785,158],[797,164],[753,438]],"#dfe8eb",5,.95);
    path([[752,185],[765,168],[789,174],[811,183]],"#dfe8eb",2,.9);
    path([[697,166],[1018,193],[1011,210],[699,184],[697,166]],"#e4ecee",4,.95);
    path([[704,174],[1008,199]],"#e4ecee",1.5,.7);
    path([[766,181],[770,198],[785,199],[792,180]],"#c7d8dd",2,.8);
    // Rope arcs, sagging in the wind.
    curve(c=>{c.moveTo(770,190);c.bezierCurveTo(700,250,590,293,415,318);},"#c9d9de",2.2,.8);
    curve(c=>{c.moveTo(790,187);c.bezierCurveTo(815,270,870,318,903,383);},"#c9d9de",2,.8);
    curve(c=>{c.moveTo(752,196);c.bezierCurveTo(670,238,655,264,621,280);},"#c9d9de",1.5,.7);
    path([[805,196],[832,246],[853,280]],"#c9d9de",1.8,.8);
    // Small torn pennant.
    path([[834,251],[861,276],[876,312],[859,299],[848,315],[841,286]],"#c9d9de",2,.85);

    // Main hull silhouette: bow raised left, stern broken right, lower hull submerged.
    const timber = s.createLinearGradient(260,330,900,575);
    timber.addColorStop(0,"#4a3024");
    timber.addColorStop(.32,"#765039");
    timber.addColorStop(.62,"#3d3029");
    timber.addColorStop(1,"#172329");
    fill(c=>{
      c.moveTo(205,350); c.lineTo(290,320); c.lineTo(390,345); c.lineTo(520,386);
      c.lineTo(655,430); c.lineTo(810,467); c.lineTo(926,465); c.lineTo(1004,435);
      c.lineTo(970,535); c.quadraticCurveTo(780,586,590,564);
      c.quadraticCurveTo(365,548,265,480); c.closePath();
    },timber,1);
    path([[205,350],[290,320],[390,345],[520,386],[655,430],[810,467],[926,465],[1004,435]],"#e0e9eb",5,.95);
    path([[265,480],[355,535],[590,564],[780,586],[970,535]],"#c5d6dc",3,.85);
    // Hull planks: curved, parallel, irregular, with caulking and grain.
    const plankRows=[
      [[222,378],[360,396],[500,442],[648,480],[810,512],[946,493]],
      [[235,405],[365,429],[510,470],[660,510],[814,538],[940,520]],
      [[252,435],[375,460],[522,500],[672,536],[815,557],[927,545]],
      [[274,465],[390,492],[540,527],[683,555],[812,573],[905,560]],
      [[300,492],[414,520],[555,548],[694,572],[810,582],[885,570]]
    ];
    plankRows.forEach((row,i)=>{
      path(row,"#d6b18a",3.1,.96);
      for(let k=0;k<4;k++){
        const x=300+k*145+i*7, y=410+i*28+k*10;
        path([[x,y],[x+18,y+7],[x+32,y+9]],"#b58a63",1.2,.78);
      }
    });
    // Ribs and vertical seams.
    [[318,372,495],[420,390,525],[535,421,552],[652,455,565],[770,476,575],[875,477,558]].forEach((v,i)=>{
      path([[v[0],v[1]],[v[0]-8,v[2]]],"#c49a70",2.2,.75);
    });
    // Bow post / prow.
    fill(c=>{c.moveTo(203,340);c.quadraticCurveTo(174,435,208,574);c.lineTo(241,596);c.quadraticCurveTo(222,475,244,347);c.closePath();},"#101c21");
    path([[204,340],[188,420],[195,514],[208,574],[241,596],[232,490],[244,347]],"#d7b58e",4.5,.98);
    path([[218,364],[212,450],[218,533]],"#9b704d",2,.8);
    // Broken stern timbers and deck.
    path([[820,465],[872,414],[924,403],[968,431],[1004,435]],"#e1e9eb",5,.9);
    path([[852,442],[897,466],[953,458],[985,438]],"#c7d6db",3,.8);
    path([[876,420],[889,381],[905,402],[916,421]],"#e0e9ec",4,.9);
    path([[930,412],[954,385],[967,420]],"#dce6e9",4,.9);
    path([[962,435],[1005,402],[1024,417],[1002,456]],"#dce6e9",3,.9);
    // Deck rails, snapped uprights.
    path([[294,330],[350,317],[407,343],[457,356]],"#dce6e8",4,.9);
    [[312,329,285],[358,326,288],[404,342,305],[450,358,330]].forEach(v=>path([[v[0],v[1]],[v[0]+2,v[2]]],"#dce6e8",4,.85));
    path([[450,330],[482,287],[495,297],[487,352]],"#dce6e8",4,.9);
    path([[500,347],[519,301],[534,314],[526,366]],"#dce6e8",4,.9);
    // Deck planks and snapped beam.
    path([[355,349],[493,370],[608,407],[690,435]],"#dbe5e7",5,.9);
    path([[425,374],[544,399],[652,437]],"#b9cbd1",2,.8);
    path([[470,346],[602,382],[704,424],[729,443]],"#e3ebed",5,.9);
    path([[480,359],[602,397],[686,430]],"#aabdc4",1.5,.8);
    // Mast foot and hanging fragments.
    path([[718,424],[737,447],[766,452]],"#dce5e8",4,.85);
    path([[760,191],[747,243],[727,306]],"#aabdc4",2,.7);
    path([[782,202],[769,269],[756,329]],"#dce5e8",2,.7);
    // Nails, holes, scratches and wood grain.
    const nails=[[288,401],[351,421],[431,450],[518,480],[608,509],[710,530],[823,526],[913,500],[384,493],[544,536],[680,557],[844,555]];
    nails.forEach(([x,y],i)=>{
      s.fillStyle="#dbe5e8"; s.beginPath(); s.arc(x,y,2.4,0,Math.PI*2); s.fill();
      s.fillStyle="#061014"; s.beginPath(); s.arc(x+.5,y+.5,1,0,Math.PI*2); s.fill();
      if(i%2===0) path([[x-7,y+6],[x+5,y+9]],"#a8bbc2",.8,.55);
    });
    for(let i=0;i<34;i++){
      const x=260+(i*71)%680, y=380+(i*37)%174;
      path([[x,y],[x+randomSeed(i)*12,y+randomSeed(i+4)*2]],"#9fb2b9",.8,.38);
    }
    // Broken board ends.
    path([[580,408],[600,387],[622,398],[635,431]],"#e3ecee",3,.9);
    path([[624,412],[645,399],[666,425],[654,446]],"#d6e2e5",2.5,.8);
    path([[901,463],[925,442],[943,451],[951,477]],"#dce7e9",3,.8);

    // A visibly torn-open section: missing boards expose dark ribs and the sea.
    fill(c=>{
      c.moveTo(650,456); c.lineTo(700,447); c.lineTo(744,468);
      c.lineTo(731,505); c.lineTo(686,496); c.closePath();
    },"#02080c",.98);
    path([[642,450],[665,443],[684,459],[671,477],[649,469]],"#d8b28a",4,.95);
    path([[690,447],[708,438],[727,456],[715,474]],"#c79b70",3,.9);
    path([[686,497],[699,518],[721,502],[738,474]],"#b98458",3,.9);
    path([[700,456],[690,477],[680,490]],"#e2c19a",1.5,.9);
    path([[731,467],[749,458],[762,474]],"#d2a77d",2,.9);
    // Splintered plank tips and broken ribs.
    path([[290,383],[278,397],[294,402],[305,393]],"#e1bd92",2.2,.9);
    path([[492,467],[478,480],[498,484],[510,475]],"#c9996d",2.4,.9);
    path([[816,520],[835,507],[849,516],[841,532]],"#d1a47a",2.2,.9);
    path([[862,532],[878,516],[891,522]],"#bd8c60",2,.85);
    // Dark nail holes and deep splits in the weathered timber.
    [[337,447],[469,486],[584,521],[748,543],[890,494]].forEach(([x,y],i)=>{
      s.fillStyle="#080d10"; s.beginPath(); s.ellipse(x,y,5+(i%2),2.5, -.2,0,Math.PI*2); s.fill();
      path([[x-10,y+7],[x-2,y+11],[x+8,y+8]],"#d4ad83",1,.65);
    });

    s.restore();
  }

  function randomSeed(n){ return ((Math.sin(n*127.1+311.7)*43758.5453)%1+1)%1; }

  function drawWater(level, time) {
    // Waterline hides the lower hull; its position creeps upward as the boat sinks.
    const waterY = level;
    const waterGrad=s.createLinearGradient(0,waterY,0,H);
    waterGrad.addColorStop(0,"rgba(21,91,119,.88)");
    waterGrad.addColorStop(.18,"rgba(10,61,91,.94)");
    waterGrad.addColorStop(.52,"rgba(5,34,62,.98)");
    waterGrad.addColorStop(1,"rgba(1,9,24,1)");
    fill(c=>{
      c.moveTo(0,waterY);
      for(let x=0;x<=W;x+=12){
        const y=waterY+Math.sin(x*.018+time*1.1)*5+Math.sin(x*.043-time*.7)*2.2;
        c.lineTo(x,y);
      }
      c.lineTo(W,H);c.lineTo(0,H);c.closePath();
    },waterGrad);
    // Animated wave crests: layered thin strokes, not uniform sine bands.
    for(let layer=0;layer<8;layer++){
      const base=waterY+layer*24;
      for(let j=0;j<9;j++){
        const x0=(j*151+layer*47+(time*(13+layer*2))%(W+180))-90;
        const y0=base+Math.sin(j*2.1+time*.8+layer)*8;
        const len=35+(j*29+layer*17)%115;
        curve(c=>{
          c.moveTo(x0,y0);
          c.quadraticCurveTo(x0+len*.32,y0-4-Math.sin(time*1.7+j)*3,x0+len*.62,y0+2);
          c.quadraticCurveTo(x0+len*.82,y0+6,x0+len,y0+1);
        },layer<2?"#8ce9f4":(layer<5?"#287fba":"#174b79"),layer<2?2.2:1.4,.32+layer*.022);
      }
    }
    // Small, broken highlights on the water surface.
    for(let i=0;i<150;i++){
      const x=(i*83.7+time*(12+(i%5)*5))%(W+20)-10;
      const y=waterY+8+(i*31.9)%220;
      const alpha=.12+.12*(.5+.5*Math.sin(time*1.5+i));
      path([[x,y],[x+5+(i%9)*2,y+Math.sin(time+i)*1.2]],i%4===0?"#8ff4ef":(i%3===0?"#4baddb":"#a9dce8"),1,alpha*1.55);
    }
    // Circular wave rings where small drips hit the surface.
    for(let i=0;i<5;i++){
      const phase=(time*.24+i*.23)%1;
      const x=260+i*176+Math.sin(time*.4+i)*35;
      const y=waterY+18+(i%3)*27;
      const r=5+phase*30;
      s.save();s.globalAlpha=(1-phase)*.25;s.strokeStyle="#8ee7f3";s.lineWidth=1;
      s.beginPath();s.ellipse(x,y,r,r*.27,0,0,Math.PI*2);s.stroke();s.restore();
    }
    if(mouse.active){
      const mx=mouse.x*W, my=mouse.y*H;
      const nearWater=clamp((my-waterY+45)/95,0,1);
      if(nearWater>0){
        const pulse=(time*1.25)%1;
        for(let ring=0;ring<3;ring++){
          const radius=8+((pulse+ring*.28)%1)*42;
          s.save();s.globalAlpha=(1-((pulse+ring*.28)%1))*.18*nearWater;
          s.strokeStyle="#d4e5e9";s.lineWidth=1;
          s.beginPath();s.ellipse(mx,my,radius,radius*.28,0,0,Math.PI*2);s.stroke();s.restore();
        }
      }
    }
    // A click on the wreck sends a large, expanding circular swell across the sea.
    if(impact){
      const age=Math.max(0,time-impact.start);
      const fade=Math.exp(-age*.48);
      for(let ring=0;ring<5;ring++){
        const radius=18+age*(105+ring*17)+ring*17;
        s.save();
        s.globalAlpha=fade*(.42-ring*.045);
        s.strokeStyle=ring%2===0?"#a8fbff":"#42b9e7";
        s.lineWidth=ring===0?3:1.7;
        s.beginPath();
        s.ellipse(impact.x,waterY+4,radius,radius*.22,0,0,Math.PI*2);
        s.stroke();
        s.restore();
      }
      // Radial spray fragments at the front of the wave.
      for(let i=0;i<30;i++){
        const a=(i/30)*Math.PI*2;
        const travel=age*42+(i%5)*4;
        const x=impact.x+Math.cos(a)*travel;
        const y=waterY+Math.sin(a)*travel*.22- Math.max(0,10-age*4);
        path([[x,y],[x+Math.cos(a)*4,y-3]],"#b8faff",1.5,fade*.72);
      }
      if(age>5.5) impact=null;
    }

    // Water licking over the planks: tiny wave fingers along the hull.
    for(let i=0;i<13;i++){
      const x=240+i*54;
      const y=waterY-2+Math.sin(time*1.4+i)*3;
      curve(c=>{
        c.moveTo(x-15,y+4);c.quadraticCurveTo(x,y-8-Math.sin(time+i)*3,x+11,y+2);
        c.quadraticCurveTo(x+18,y+6,x+27,y+1);
      },i%3===0?"#a4f3f0":"#80c9e9",1.7,.82);
    }
  }

  function drawRainAndDrips(time, waterY) {
    // A few drops fall from broken rigging and meet the sea with tiny rings.
    for(let i=0;i<11;i++){
      const x=420+i*46+Math.sin(i*3)*13;
      const fall=(time*42+i*47)%170;
      const y=285+fall;
      if(y<waterY+8){
        path([[x,y-7],[x-1,y+2]],"#c5d9df",1.1,.42);
      }
    }
  }

  function drawScene(time) {
    s.clearRect(0,0,W,H);
    drawSky(time);

    // The hull slowly settles lower over a long loop; a small bob keeps it afloat.
    const sinkProgress=clamp(time/105,0,1);
    const sink=sinkProgress*112;
    const impactRock=impact ? Math.sin((time-impact.start)*8)*Math.exp(-(time-impact.start)*1.5)*16 : 0;
    const bob=Math.sin(time*.72)*3.5 + impactRock;
    const tilt=Math.sin(time*.22)*.012 + sinkProgress*.045 + (impact ? Math.exp(-(time-impact.start)*1.35)*.055 : 0);
    const waterY=510-sinkProgress*38;

    // Draw boat first, then water in front so it is visibly being swallowed.
    drawBoat(sink,bob,tilt);
    drawWater(waterY,time);
    drawRainAndDrips(time,waterY);

    // A few drifting foreground ripples and foam marks.
    for(let i=0;i<24;i++){
      const x=(i*57+time*(7+i%4*2))%W;
      const y=waterY+70+(i*29)%140;
      curve(c=>{
        c.moveTo(x,y);c.quadraticCurveTo(x+12,y-3,x+25,y+1);
      },i%3===0?"#4cb9d6":"#2d78a8",1.2,.28);
    }
  }

  function convertToAscii() {
    // Full-bleed: map the entire composition to the viewport. No side pillars.
    const drawW=vw, drawH=vh;
    const offsetX=0, offsetY=0;
    const sw=cols, sh=rows;
    if(sampleCanvas.width!==sw || sampleCanvas.height!==sh){
      sampleCanvas.width=sw; sampleCanvas.height=sh;
    }
    sampleCtx.drawImage(source,0,0,sw,sh);
    const img=sampleCtx.getImageData(0,0,sw,sh).data;

    ctx.fillStyle="#020304";ctx.fillRect(0,0,vw,vh);
    const fw=drawW/sw, fh=drawH/sh;
    const font=Math.max(5,fh*1.08);
    ctx.font=`${font}px "DM Mono", Consolas, monospace`;
    ctx.textAlign="center";ctx.textBaseline="middle";

    for(let y=0;y<sh;y++){
      for(let x=0;x<sw;x++){
        const k=(y*sw+x)*4;
        const r=img[k],g=img[k+1],b=img[k+2];
        const lum=.2126*r+.7152*g+.0722*b;
        if(lum<10) continue;
        const l=img[(y*sw+Math.max(0,x-1))*4]*.2126+img[(y*sw+Math.max(0,x-1))*4+1]*.7152+img[(y*sw+Math.max(0,x-1))*4+2]*.0722;
        const rr=img[(y*sw+Math.min(sw-1,x+1))*4]*.2126+img[(y*sw+Math.min(sw-1,x+1))*4+1]*.7152+img[(y*sw+Math.min(sw-1,x+1))*4+2]*.0722;
        const edge=Math.abs(rr-l);
        const tone=clamp((lum-8)/245,0,1);
        let idx=Math.floor(Math.pow(tone,.72)*(chars.length-1));
        if(edge>35 && tone>.18) idx=edge>75?"#":"|";
        const ch=typeof idx==="number"?chars[idx]:idx;
        const contrast=clamp((lum-18)*1.28+18,0,255);
        const factor=contrast/Math.max(1,lum);
        let cr=clamp(r*factor,0,255), cg=clamp(g*factor,0,255), cb=clamp(b*factor,0,255);
        // Add restrained cyan in the water shadows and warm light to timber.
        if(y>sh*.56 && b>g*.72){ cb=clamp(cb+18,0,255); cg=clamp(cg+8,0,255); }
        ctx.fillStyle=`rgb(${Math.round(cr)},${Math.round(cg)},${Math.round(cb)})`;
        ctx.fillText(ch,offsetX+(x+.5)*fw,offsetY+(y+.5)*fh);
      }
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt=Math.min((now-last)/1000||0,.04);last=now;
    if(!paused) t+=dt;
    if(now-(frame.lastDraw||0)<33) return;
    frame.lastDraw=now;
    drawScene(t);
    convertToAscii();
  }

  pauseBtn.addEventListener("click",()=>{
    paused=!paused;
    pauseBtn.innerHTML=paused?"RESUME <b>▶</b>":"PAUSE <b>Ⅱ</b>";
  });
  fullBtn.addEventListener("click",async()=>{
    try{
      if(!document.fullscreenElement) await document.querySelector(".stage").requestFullscreen();
      else await document.exitFullscreen();
    }catch(e){console.warn(e);}
  });
  canvas.addEventListener("pointermove",e=>{
    mouse.x=e.clientX/vw;mouse.y=e.clientY/vh;mouse.active=true;
  });
  canvas.addEventListener("pointerleave",()=>mouse.active=false);
  canvas.addEventListener("click",e=>{
    const x=(e.clientX/vw)*W;
    const y=(e.clientY/vh)*H;
    // Generous clickable silhouette around the ship, not the entire water.
    if(x>150 && x<1080 && y>125 && y<625){
      impact={x:clamp(x,230,980),y:clamp(y,430,560),start:t};
    }
  });
  window.addEventListener("resize",()=>{
    clearTimeout(resizeTimer);resizeTimer=setTimeout(resize,100);
  });

  resize();last=performance.now();requestAnimationFrame(frame);
})();
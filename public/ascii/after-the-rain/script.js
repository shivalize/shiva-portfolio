(() => {
"use strict";
const canvas=document.getElementById("art"),ctx=canvas.getContext("2d",{alpha:false});
const scene=document.createElement("canvas"),g=scene.getContext("2d",{willReadFrequently:true});
const pauseBtn=document.getElementById("pause");
const VW=960,VH=540,chars=" .,:;irsXA253hMHGS#9B&@";
let W=0,H=0,dpr=1,cols=154,rows=87,t=0,last=0,acc=0,paused=false;
const pointer={x:0,y:0,on:false},butterfly={x:610,y:250,tx:610,ty:250};
const drops=[],ripples=[],fireflies=[],stars=[];
let nextThunder=12,thunderUntil=0,shootingStar=null,nextShootingStar=5;
const rand=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
scene.width=VW;scene.height=VH;
function resize(){
 W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);
 canvas.width=Math.floor(W*dpr);canvas.height=Math.floor(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
 cols=clamp(Math.floor(W/(W<600?5.2:7.0)),105,190);
 rows=Math.floor(cols*H/W*.9);
}
function seed(){
 for(let i=0;i<135;i++)drops.push({x:rand(0,VW),y:rand(-VH,VH),v:rand(95,210),len:rand(8,19),drift:rand(-13,4)});
 for(let i=0;i<32;i++)fireflies.push({x:rand(0,VW),y:rand(240,420),p:rand(0,6),r:rand(1,2.4)});
 for(let i=0;i<145;i++)stars.push({x:rand(12,948),y:rand(8,245),p:rand(0,Math.PI*2),r:rand(.35,1.15),bright:Math.random()<.13});
}
function drawCanopy(x,y,s,seed){
 g.save();g.translate(x,y);g.scale(s,s);g.lineCap="round";g.lineJoin="round";
 // One confident trunk silhouette, with only a few structural boughs.
 const trunk=()=>{
  g.beginPath();g.moveTo(-15,22);
  g.bezierCurveTo(-27,-34,-9,-83,-17,-132);
  g.bezierCurveTo(-22,-177,-5,-211,5,-246);
 };
 g.strokeStyle="#1b120f";g.lineWidth=32;trunk();g.stroke();
 g.strokeStyle="#573824";g.lineWidth=23;trunk();g.stroke();
 g.strokeStyle="#936341";g.lineWidth=12;trunk();g.stroke();
 g.strokeStyle="rgba(219,165,111,.72)";g.lineWidth=2.2;
 g.beginPath();g.moveTo(-20,4);g.bezierCurveTo(-25,-48,-12,-91,-20,-135);g.bezierCurveTo(-23,-176,-8,-213,2,-239);g.stroke();
 // Three broad, graceful boughs only. They sit behind the leaf canopy.
 const boughs=[
  {w:10,p:[-11,-76,-42,-96,-75,-139,-111,-159]},
  {w:8,p:[-5,-124,29,-143,51,-178,83,-198]},
  {w:6,p:[-13,-164,-42,-183,-55,-211,-77,-230]}
 ];
 boughs.forEach((B,i)=>{
  const [x1,y1,c1x,c1y,c2x,c2y,x2,y2]=B.p;
  g.strokeStyle="#241812";g.lineWidth=B.w+3;g.beginPath();g.moveTo(x1,y1);g.bezierCurveTo(c1x,c1y,c2x,c2y,x2,y2);g.stroke();
  g.strokeStyle=i===1?"#795136":"#956744";g.lineWidth=B.w;g.beginPath();g.moveTo(x1-1,y1);g.bezierCurveTo(c1x-2,c1y,c2x-2,c2y,x2-2,y2);g.stroke();
  g.strokeStyle="rgba(222,170,116,.52)";g.lineWidth=1.3;g.beginPath();g.moveTo(x1-2,y1-2);g.bezierCurveTo(c1x-3,c1y-3,c2x-3,c2y-3,x2-3,y2-3);g.stroke();
 });
 // Bark grooves and a couple of knots, restrained so the trunk reads clearly.
 for(let k=0;k<10;k++){
  const yy=-18-k*20,xx=-14+Math.sin(k*.78+seed)*5;
  g.strokeStyle=k%3===0?"rgba(28,17,12,.82)":"rgba(207,153,102,.42)";
  g.lineWidth=k%3===0?1.8:1;
  g.beginPath();g.moveTo(xx,yy);g.bezierCurveTo(xx-5,yy-7,xx+5,yy-14,xx+1,yy-21);g.stroke();
 }
 for(const [kx,ky,rx] of [[-13,-79,3.7],[0,-158,2.8]]){
  g.strokeStyle="rgba(30,18,13,.9)";g.lineWidth=1.4;g.beginPath();g.ellipse(kx,ky,rx,rx*1.55,.18,0,Math.PI*2);g.stroke();
  g.strokeStyle="rgba(219,166,112,.72)";g.lineWidth=.8;g.beginPath();g.ellipse(kx-1,ky-1,rx*.48,rx*.9,0,0,Math.PI*2);g.stroke();
 }
 // Dense, layered leaf clusters cover the branch junctions; no decorative twigs or vines.
 for(let i=0;i<125;i++){
  const ang=i*2.399+seed,rad=22+((i*37+seed*13)%122);
  const lx=Math.cos(ang)*rad,ly=-207+Math.sin(ang)*rad*.65,rr=7+(i*17%14);
  const gr=g.createRadialGradient(lx-rr*.4,ly-rr*.4,1,lx,ly,rr*1.8);
  gr.addColorStop(0,i%5===0?"#a9c58e":"#67976a");
  gr.addColorStop(.5,i%3===0?"#315f47":"#214a39");
  gr.addColorStop(1,"rgba(5,17,21,0)");
  g.fillStyle=gr;g.beginPath();g.ellipse(lx,ly,rr*1.5,rr,.24,0,Math.PI*2);g.fill();
  if(i%4===0){g.fillStyle="rgba(193,221,164,.48)";g.beginPath();g.ellipse(lx-rr*.22,ly-rr*.22,rr*.42,rr*.18,-.42,0,Math.PI*2);g.fill();}
 }
 g.restore();
}
function skyDetails(dt){
 // A quiet star field: restrained twinkle, with a few brighter pinpoints.
 for(const st of stars){
  const pulse=.45+.45*Math.sin(t*1.15+st.p);
  g.fillStyle=`rgba(204,225,255,${.18+pulse*.48})`;
  g.beginPath();g.arc(st.x,st.y,st.r*(.72+pulse*.35),0,Math.PI*2);g.fill();
 }
 // Luminous crescent moon: layered atmospheric bloom, crisp rim and tiny glint.
 const mx=170,my=94;
 const bloom=g.createRadialGradient(mx,my,3,mx,my,155);
 bloom.addColorStop(0,"rgba(213,232,255,.30)");
 bloom.addColorStop(.16,"rgba(170,207,255,.19)");
 bloom.addColorStop(.42,"rgba(112,163,224,.09)");
 bloom.addColorStop(1,"rgba(92,143,205,0)");
 g.fillStyle=bloom;g.fillRect(mx-160,my-160,320,320);
 // A broad, faint halo keeps the moon visible through drifting clouds.
 const halo=g.createRadialGradient(mx,my,18,mx,my,78);
 halo.addColorStop(0,"rgba(210,231,255,.18)");halo.addColorStop(1,"rgba(170,205,245,0)");
 g.fillStyle=halo;g.fillRect(mx-82,my-82,164,164);
 g.save();
 g.shadowColor="rgba(201,226,255,.95)";g.shadowBlur=30;
 g.fillStyle="#e9f3ff";
 g.beginPath();g.arc(mx,my,31,0,Math.PI*2);
 g.fill();
 g.shadowBlur=0;g.fillStyle="#030914";
 g.beginPath();g.arc(mx+18,my-2,29,0,Math.PI*2);g.fill();
 g.shadowBlur=10;g.strokeStyle="rgba(246,251,255,.96)";g.lineWidth=1.35;
 g.beginPath();g.arc(mx,my,31,-1.48,1.48);g.stroke();
 g.restore();
 // A small star-like glint beside the crescent.
 g.save();g.translate(mx-39,my-34);g.strokeStyle="rgba(226,240,255,.9)";g.lineWidth=1;
 g.beginPath();g.moveTo(0,-6);g.lineTo(0,6);g.moveTo(-5,0);g.lineTo(5,0);g.stroke();g.restore();
 // Wispy cloud banks drifting slowly across the upper sky.
 const cloud=(x,y,scale,alpha)=>{
  g.save();g.translate(x,y);g.scale(scale,scale);g.fillStyle=`rgba(27,43,58,${alpha})`;
  g.beginPath();g.ellipse(0,8,68,15,0,0,Math.PI*2);g.ellipse(-35,1,31,18,0,0,Math.PI*2);g.ellipse(12,-7,39,23,0,0,Math.PI*2);g.ellipse(43,1,34,17,0,0,Math.PI*2);g.fill();
  g.strokeStyle=`rgba(126,157,183,${alpha*.32})`;g.lineWidth=1.2;g.beginPath();g.moveTo(-61,8);g.quadraticCurveTo(-5,-4,60,7);g.stroke();g.restore();
 };
 const drift=(t*4)%1120;
 cloud(((110+drift)%1120)-80,70,.9,.38);
 cloud(((540+drift*.55)%1120)-80,142,1.15,.29);
 cloud(((920+drift*.34)%1120)-80,42,.72,.25);
 // Shooting star: first appearance at five seconds, then at a relaxed interval.
 if(!shootingStar && t>=nextShootingStar) shootingStar={start:t,x:-90,y:78+Math.sin(t)*25,duration:1.65};
 if(shootingStar){
  const p=(t-shootingStar.start)/shootingStar.duration;
  if(p>=1){shootingStar=null;nextShootingStar=t+24;}
  else{
   const x=-90+p*1190,y=shootingStar.y+p*105;
   const tail=g.createLinearGradient(x-150,y-22,x,y);
   tail.addColorStop(0,"rgba(174,207,255,0)");tail.addColorStop(.72,"rgba(180,216,255,.25)");tail.addColorStop(1,"rgba(255,255,255,.98)");
   g.strokeStyle=tail;g.lineWidth=2.2;g.beginPath();g.moveTo(x-150,y-22);g.lineTo(x,y);g.stroke();
   g.fillStyle="rgba(255,255,255,.95)";g.shadowColor="#b9dcff";g.shadowBlur=18;g.beginPath();g.arc(x,y,2.2,0,Math.PI*2);g.fill();g.shadowBlur=0;
  }
 }
 // Timed distant thunder: a brief sky flash and a fine branching lightning silhouette.
 if(t>=nextThunder && t>=thunderUntil){
  thunderUntil=t+.22;nextThunder=t+rand(15,23);
 }
 if(t<thunderUntil){
  const strength=(thunderUntil-t)/.22;
  g.fillStyle=`rgba(190,214,255,${.16*strength})`;g.fillRect(0,0,VW,285);
  g.save();g.translate(675,132);g.strokeStyle=`rgba(221,235,255,${.88*strength})`;g.lineWidth=2.1;
  g.shadowColor="#b9d7ff";g.shadowBlur=15;
  g.beginPath();g.moveTo(0,-35);g.lineTo(-12,-4);g.lineTo(2,-7);g.lineTo(-13,26);g.lineTo(15,-11);g.lineTo(2,-7);g.lineTo(0,-35);g.stroke();g.restore();
 }
}
function forest(){
 const mist=g.createLinearGradient(0,150,0,450);mist.addColorStop(0,"rgba(20,42,48,0)");mist.addColorStop(1,"rgba(34,75,75,.13)");
 g.fillStyle=mist;g.fillRect(0,130,VW,340);
 // Only irregular foreground canopies remain; no repeated triangular pine silhouettes.
 drawCanopy(55,440,1.08,1);drawCanopy(215,435,.7,2);drawCanopy(910,440,1.08,3);drawCanopy(770,445,.72,4);
}
function river(){
 const top=423,gr=g.createLinearGradient(0,top,0,VH);gr.addColorStop(0,"#287c78");gr.addColorStop(.18,"#145c65");gr.addColorStop(.6,"#0a3547");gr.addColorStop(1,"#061a2a");
 g.fillStyle=gr;g.beginPath();g.moveTo(0,top+9);g.bezierCurveTo(180,top-22,310,top+28,490,top+5);g.bezierCurveTo(670,top-24,810,top+25,960,top-5);g.lineTo(VW,VH);g.lineTo(0,VH);g.closePath();g.fill();
 // Reflective current streaks
 for(let i=0;i<78;i++){let y=top+((i*23)%116),x=(i*83+t*(8+i%7))%(VW+150)-75,len=18+(i*29%135);
  const alpha=.16+(i%6)*.055;g.strokeStyle=`rgba(${80+i%45},${185+i%55},${205+i%45},${alpha})`;g.lineWidth=i%7===0?1.8:.7+(i%3)*.35;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+len*.5,y+Math.sin(t*1.3+i)*2,x+len,y);g.stroke();}
 // Broken moonlit reflections in the middle channel
 for(let j=0;j<15;j++){let y=top+14+j*6,x=420+Math.sin(j*.7+t*.35)*75,len=25+(j%5)*13;g.strokeStyle=`rgba(163,255,235,${.12+(j%4)*.07})`;g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+len,y+1);g.stroke();}
 // Pale silver-blue fragments of moonlight on the water.
 for(let j=0;j<9;j++){let y=top+8+j*5,x=170+Math.sin(j*.8+t*.2)*18,len=8+(j%4)*9;g.strokeStyle=`rgba(194,220,255,${.12+(j%3)*.07})`;g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+len,y+.5);g.stroke();}
 // Raindrop rings
 for(const r of ripples){const p=r.age/r.life;
  for(let ring=0;ring<3;ring++){const spread=p*(1+ring*.5);g.strokeStyle=`rgba(${170+ring*20},255,${246+ring*3},${(1-p)*(.86-ring*.2)})`;g.lineWidth=ring===0?1.7:1.1;
   g.beginPath();g.ellipse(r.x,r.y,r.r*(.18+spread*1.65),r.r*(.12+spread*.55),0,0,Math.PI*2);g.stroke();}
  g.fillStyle=`rgba(225,255,250,${(1-p)*.8})`;g.beginPath();g.arc(r.x,r.y,1.8*(1-p),0,Math.PI*2);g.fill();}
}
function banks(){
 // Left bank: a sloping, continuous piece of land that meets the water in a soft curve.
 const soil=(side)=>{
  g.save();
  const path=new Path2D();
  if(side==="left"){
   path.moveTo(0,424);
   path.bezierCurveTo(72,426,132,438,194,449);
   path.bezierCurveTo(252,460,292,468,344,480);
   path.lineTo(344,VH);path.lineTo(0,VH);path.closePath();
  }else{
   path.moveTo(960,423);
   path.bezierCurveTo(900,427,851,439,805,450);
   path.bezierCurveTo(768,460,741,470,712,480);
   path.lineTo(712,VH);path.lineTo(960,VH);path.closePath();
  }
  const earth=g.createLinearGradient(0,380,0,VH);
  earth.addColorStop(0,"#52694a");earth.addColorStop(.12,"#654a32");
  earth.addColorStop(.42,"#493426");earth.addColorStop(1,"#1b211d");
  g.fillStyle=earth;g.fill(path);
  // Layered exposed soil strata follow the shoreline contour.
  g.save();g.clip(path);
  for(let i=0;i<15;i++){
   const yy=405+i*10;
   g.strokeStyle=i%3===0?"rgba(183,132,83,.27)":"rgba(18,13,12,.32)";
   g.lineWidth=i%3===0?2:1;
   g.beginPath();
   if(side==="left"){
    g.moveTo(-10,yy+Math.sin(i)*3);g.bezierCurveTo(95,yy-5,208,yy+13,355,yy+24);
   }else{
    g.moveTo(970,yy+Math.sin(i)*3);g.bezierCurveTo(880,yy-5,780,yy+13,700,yy+24);
   }
   g.stroke();
  }
  // Pebbles and small stones sit in the damp bank.
  for(let i=0;i<34;i++){
   const x=side==="left"?(i*37)%350:610+(i*41)%350;
   const y=450+(i*23)%100;
   g.fillStyle=i%2?"rgba(121,132,112,.22)":"rgba(185,153,112,.18)";
   g.beginPath();g.ellipse(x,y,2+(i%4),1.3+(i%2),.2,0,Math.PI*2);g.fill();
  }
  g.restore();
  // Mossy lip and wet highlight define the edge between land and water.
  g.strokeStyle="#183b32";g.lineWidth=12;g.lineCap="round";
  g.beginPath();
  if(side==="left"){g.moveTo(-8,424);g.bezierCurveTo(72,426,132,438,194,449);g.bezierCurveTo(252,460,292,468,344,480);}
  else{g.moveTo(968,423);g.bezierCurveTo(900,427,851,439,805,450);g.bezierCurveTo(768,460,741,470,712,480);}
  g.stroke();
  g.strokeStyle="rgba(143,171,112,.72)";g.lineWidth=2.2;
  g.beginPath();
  if(side==="left"){g.moveTo(-8,420);g.bezierCurveTo(72,422,132,434,194,445);g.bezierCurveTo(252,456,292,464,344,476);}
  else{g.moveTo(968,419);g.bezierCurveTo(900,423,851,435,805,446);g.bezierCurveTo(768,456,741,466,712,476);}
  g.stroke();
  // Exposed roots reach from the trunks into the earth rather than stopping at the water.
  const roots=side==="left"?[[54,456],[214,456]]:[[770,456],[910,456]];
  roots.forEach(([x,y],idx)=>{
   g.strokeStyle="#241b16";g.lineWidth=7;g.lineCap="round";
   g.beginPath();g.moveTo(x,y-8);g.bezierCurveTo(x-8,y+10,x-20,y+13,x-37,y+22);g.stroke();
   g.strokeStyle="#81583a";g.lineWidth=2.1;
   g.beginPath();g.moveTo(x-2,y-5);g.bezierCurveTo(x-10,y+9,x-22,y+12,x-36,y+20);g.stroke();
   g.strokeStyle="#302017";g.lineWidth=4;
   g.beginPath();g.moveTo(x,y-3);g.quadraticCurveTo(x+13,y+11,x+29,y+16);g.stroke();
  });
  g.restore();
 };
 soil("left");soil("right");
 // Sparse tufts grow only on the banks; the river channel stays visibly open.
 for(let i=0;i<125;i++){
  const side=i%2===0?"left":"right";
  const x=side==="left"?rand(0,300):rand(750,960);
  const shoreY=side==="left"?374+(x/344)*101:372+((960-x)/248)*103;
  const y=shoreY+rand(9,65);
  const h=rand(5,17),sway=Math.sin(t*1.1+i*.73)*2.4;
  g.strokeStyle=i%4===0?"rgba(156,187,119,.85)":"rgba(68,119,77,.9)";
  g.lineWidth=.9+Math.random()*.45;g.beginPath();g.moveTo(x,y);
  g.quadraticCurveTo(x+sway,y-h*.55,x-2+sway,y-h);g.stroke();
 }
}
function boat(){
 // Keep the whole hull inside the open river channel, clear of both banks.
 const x=520,y=449+Math.sin(t*.65)*1.1;
 g.save();g.translate(x,y);g.scale(.78,.78);
 // A soft broken reflection beneath the boat, not a solid shadow.
 const reflection=g.createLinearGradient(0,12,0,54);
 reflection.addColorStop(0,"rgba(191,157,119,.22)");
 reflection.addColorStop(1,"rgba(191,157,119,0)");
 g.fillStyle=reflection;g.beginPath();g.ellipse(0,32,77,17,0,0,Math.PI*2);g.fill();
 // Deep underside gives the hull a clear silhouette against the water.
 g.fillStyle="#1c1513";g.beginPath();
 g.moveTo(-76,-8);g.quadraticCurveTo(-70,18,-42,31);
 g.quadraticCurveTo(0,47,43,29);g.quadraticCurveTo(70,17,77,-9);
 g.quadraticCurveTo(5,2,-76,-8);g.closePath();g.fill();
 // Outer planked hull: high pointed ends and a low curved keel.
 const hull=g.createLinearGradient(0,-16,0,38);
 hull.addColorStop(0,"#c18a53");hull.addColorStop(.22,"#a76638");
 hull.addColorStop(.62,"#754329");hull.addColorStop(1,"#39241b");
 g.fillStyle=hull;g.beginPath();
 g.moveTo(-79,-15);g.quadraticCurveTo(-65,-2,-52,8);
 g.quadraticCurveTo(-31,30,0,34);
 g.quadraticCurveTo(34,32,57,7);
 g.quadraticCurveTo(71,-5,80,-16);
 g.quadraticCurveTo(35,-7,0,-8);
 g.quadraticCurveTo(-39,-7,-79,-15);g.closePath();g.fill();
 // Strong upper gunwale: this open rim makes it unmistakably a boat.
 g.strokeStyle="#e0b078";g.lineWidth=5;g.lineCap="round";
 g.beginPath();g.moveTo(-80,-16);g.quadraticCurveTo(0,1,81,-17);g.stroke();
 g.strokeStyle="#4a2a1d";g.lineWidth=2;
 g.beginPath();g.moveTo(-77,-12);g.quadraticCurveTo(0,5,78,-13);g.stroke();
 // Interior well, following the same long narrow perspective.
 g.fillStyle="#172329";g.beginPath();
 g.moveTo(-60,-13);g.quadraticCurveTo(0,-1,61,-14);
 g.quadraticCurveTo(36,8,0,11);g.quadraticCurveTo(-36,7,-60,-13);g.closePath();g.fill();
 // Visible inside ribs and a cross-seat.
 g.strokeStyle="rgba(213,159,101,.8)";g.lineWidth=1.6;
 for(let i=-2;i<=2;i++){
  g.beginPath();g.moveTo(i*19,-7+Math.abs(i)*1.4);g.quadraticCurveTo(i*15,2,i*12,12);g.stroke();
 }
 g.fillStyle="#c18a55";g.beginPath();
 g.moveTo(-24,-5);g.quadraticCurveTo(0,0,25,-6);
 g.lineTo(22,1);g.quadraticCurveTo(0,7,-22,1);g.closePath();g.fill();
 g.strokeStyle="#e2b47d";g.lineWidth=1.2;g.beginPath();g.moveTo(-24,-5);g.quadraticCurveTo(0,0,25,-6);g.stroke();
 // Fine plank seams follow the hull's curve.
 for(let i=0;i<3;i++){
  const yy=9+i*7;
  g.strokeStyle=i===1?"rgba(231,174,112,.68)":"rgba(38,23,17,.58)";
  g.lineWidth=i===1?1.6:1;
  g.beginPath();g.moveTo(-62+Math.abs(i-1)*5,yy-7);
  g.quadraticCurveTo(0,yy+19,62-Math.abs(i-1)*5,yy-8);g.stroke();
 }
 // A single oar lies across the boat, clearly attached to the gunwale.
 g.save();g.rotate(-.24);
 g.strokeStyle="#e0b77d";g.lineWidth=3.2;g.beginPath();g.moveTo(-13,-17);g.lineTo(65,-45);g.stroke();
 g.fillStyle="#d6a46a";g.beginPath();g.ellipse(69,-47,12,4,-.32,0,Math.PI*2);g.fill();
 g.restore();
 // A restrained warm lantern glow near the stern adds scale and a focal point.
 const glow=g.createRadialGradient(-42,-22,1,-42,-22,29);
 glow.addColorStop(0,"rgba(255,211,132,.28)");glow.addColorStop(1,"rgba(255,174,82,0)");
 g.fillStyle=glow;g.beginPath();g.arc(-42,-22,29,0,Math.PI*2);g.fill();
 g.fillStyle="#f6d49a";g.shadowColor="#ffc36e";g.shadowBlur=10;
 g.fillRect(-45,-28,5,9);g.shadowBlur=0;
 g.restore();
}
function grass(){
 // Grass grows in irregular clusters along the two banks, never across open water.
 const patches=[[0,325,382],[1,760,960]];
 patches.forEach(([side,x0,x1],p)=>{
  for(let i=0;i<115;i++){
   const x=x0+(i*17.37)% (x1-x0);
   const shoreline=side===0?424+(x/344)*56:423+((960-x)/248)*57;
   const y=shoreline+8+(i*11%44);
   const h=5+(i*13%19),sway=Math.sin(t*1.2+i*.7+p)*3;
   g.strokeStyle=i%5===0?"#a1bd7d":i%3===0?"#719c67":"#3e7654";
   g.lineWidth=.8+(i%3)*.25;g.beginPath();g.moveTo(x,y+5);
   g.quadraticCurveTo(x+sway,y-h*.45,x-3+sway,y-h);g.stroke();
  }
 });
}
function weather(dt){
 for(const d of drops){
  d.x+=d.drift*dt;d.y+=d.v*dt;
  if(d.y>438){
   if(d.y<466){const impactY=432+Math.sin((d.x/960)*Math.PI*2)*5;ripples.push({x:d.x,y:impactY,r:rand(8,16),age:0,life:rand(1.05,1.55)});}
   d.y=rand(-100,-12);d.x=rand(0,960);
  }
  const alpha=.22+(d.v-95)/210;
  g.strokeStyle=`rgba(143,190,221,${alpha*.62})`;g.lineWidth=.55+(d.v/210)*.6;
  g.beginPath();g.moveTo(d.x,d.y);g.quadraticCurveTo(d.x+d.drift*.025,d.y+d.len*.55,d.x+d.drift*.05,d.y+d.len);g.stroke();
  // Small bright head and a second, fainter edge make each drop read as water.
  g.fillStyle=`rgba(221,241,255,${alpha*.7})`;g.beginPath();g.ellipse(d.x,d.y, .75,1.8,0,0,Math.PI*2);g.fill();
  g.strokeStyle=`rgba(225,244,255,${alpha*.22})`;g.lineWidth=.45;g.beginPath();g.moveTo(d.x+1.1,d.y+2);g.lineTo(d.x+1.1,d.y+d.len*.65);g.stroke();
 }
 for(let i=ripples.length-1;i>=0;i--){ripples[i].age+=dt;if(ripples[i].age>ripples[i].life)ripples.splice(i,1);}
}
function bugs(){
 for(const f of fireflies){const pulse=.55+.45*Math.sin(t*2.1+f.p);g.shadowColor="#9dffb5";g.shadowBlur=13;g.fillStyle=`rgba(173,255,185,${.35+pulse*.55})`;g.beginPath();g.arc(f.x+Math.sin(t+f.p)*8,f.y+Math.cos(t*.8+f.p)*6,Math.max(.6,f.r*pulse),0,Math.PI*2);g.fill();}
 g.shadowBlur=0;
}
// A side-on / three-quarter butterfly: the far wing sits behind the thorax,
// while the nearer wing is larger and overlaps it, giving the insect real depth.
function drawSideWing(isNear, flap){
 g.save();
 const scale=isNear?1:.72;g.scale(scale,scale);
 // Wing fan rises from the thorax, angled backwards like the supplied side-view study.
 const open=0.72+flap*.28;
 g.rotate(isNear?-.03:.18);
 g.scale(open,1);
 const grad=g.createLinearGradient(-80,-160,35,12);
 if(isNear){grad.addColorStop(0,"#fff5e9");grad.addColorStop(.2,"#f2c2df");grad.addColorStop(.43,"#b68ae8");grad.addColorStop(.68,"#527dd8");grad.addColorStop(.88,"#54c7c2");grad.addColorStop(1,"#e4b8c8");}
 else{grad.addColorStop(0,"#d5e8f4");grad.addColorStop(.35,"#7f8fd2");grad.addColorStop(.7,"#477d9e");grad.addColorStop(1,"#a4c9bd");}
 g.fillStyle=grad;
 g.beginPath();g.moveTo(0,0);
 g.bezierCurveTo(-18,-32,-20,-96,-66,-145);
 g.bezierCurveTo(-81,-164,-113,-171,-127,-148);
 g.bezierCurveTo(-142,-126,-126,-101,-133,-79);
 g.bezierCurveTo(-141,-52,-123,-33,-101,-35);
 g.bezierCurveTo(-76,-10,-42,8,0,0);g.closePath();g.fill();
 g.strokeStyle=isNear?"rgba(255,245,240,.9)":"rgba(205,232,245,.65)";g.lineWidth=1.6;g.stroke();
 // Dark, hand-inked leading edge and fine radial veins.
 g.strokeStyle=isNear?"rgba(35,30,47,.78)":"rgba(31,49,67,.56)";g.lineWidth=2.2;
 g.beginPath();g.moveTo(-3,-2);g.bezierCurveTo(-28,-51,-42,-114,-124,-149);g.stroke();
 for(let i=0;i<15;i++){
  const ex=-18-i*7.2,ey=-20-i*9.2;
  g.strokeStyle=isNear?`rgba(255,250,246,${.76-i*.045})`:`rgba(225,241,248,${.5-i*.028})`;
  g.lineWidth=i%3===0?1.3:.75;g.beginPath();g.moveTo(-1,0);g.quadraticCurveTo(ex*.42,ey-28,ex,ey-38);g.stroke();
 }
 // Ink-like broken scallops and feathered scale marks along the outer rim.
 for(let i=0;i<25;i++){
  const px=-34-i*3.7,py=-48-i*3.55;
  g.strokeStyle=i%2?"rgba(29,35,54,.68)":"rgba(255,245,246,.62)";
  g.lineWidth=i%3===0?1.8:.8;g.beginPath();g.moveTo(px,py);g.lineTo(px-5,py-7-(i%4));g.stroke();
 }
 if(isNear){
  const spot=g.createRadialGradient(-105,-139,1,-105,-139,14);
  spot.addColorStop(0,"#fff7ec");spot.addColorStop(.22,"#c8f1e7");spot.addColorStop(.5,"#6072c5");spot.addColorStop(1,"rgba(38,28,92,0)");
  g.fillStyle=spot;g.beginPath();g.arc(-105,-139,14,0,Math.PI*2);g.fill();
 }
 g.restore();
}
function drawButterfly(dt){
 if(pointer.on){butterfly.tx=clamp(pointer.x/W*VW,120,850);butterfly.ty=clamp(pointer.y/H*VH,150,365);}
 else{
  const restPhase=t%27;
  if(restPhase>17 && restPhase<20){butterfly.tx=608+Math.sin(t*.18)*10;butterfly.ty=250;}
  else{butterfly.tx=590+Math.sin(t*.22)*82+Math.sin(t*.53)*18;butterfly.ty=245+Math.sin(t*.39)*28+Math.cos(t*.17)*12;}
 }
 butterfly.x+=(butterfly.tx-butterfly.x)*(pointer.on?.075:.016);
 butterfly.y+=(butterfly.ty-butterfly.y)*(pointer.on?.075:.016);
 const near=pointer.on?Math.max(0,1-Math.hypot(pointer.x/W*VW-butterfly.x,pointer.y/H*VH-butterfly.y)/260):0;
 const resting=!pointer.on && (t%27)>17 && (t%27)<20;
 const flap=resting?.16:.2+.8*(.5+.5*Math.cos(t*(3.3+near*2.2)));
 // The insect faces right; a tiny pitch follows its direction of travel.
 const driftX=butterfly.tx-butterfly.x;
 const pitch=clamp(driftX*.0018,-.12,.12);
 g.save();
 g.translate(butterfly.x,butterfly.y+Math.sin(t*1.7)*2.5);
 g.rotate(pitch);
 g.scale(.48,.48);
 // Far wing first, partly occluded by the body.
 g.save();g.translate(-5,-7);g.rotate(-.04-flap*.12);drawSideWing(false,flap);g.restore();
 // Near wing opens upward and back, rather than mirroring across the body.
 g.save();g.translate(-1,-10);g.rotate(-.08-flap*.32);drawSideWing(true,flap);g.restore();
 // Abdomen: tapered, segmented and angled backwards.
 const abdomen=g.createLinearGradient(-62,2,25,8);
 abdomen.addColorStop(0,"#315e83");abdomen.addColorStop(.35,"#a5b7df");
 abdomen.addColorStop(.7,"#f5d9ef");abdomen.addColorStop(1,"#fff5e8");
 g.fillStyle=abdomen;g.shadowColor="rgba(142,193,255,.65)";g.shadowBlur=9;
 g.beginPath();g.moveTo(19,2);g.quadraticCurveTo(-12,12,-55,25);
 g.quadraticCurveTo(-67,29,-72,23);g.quadraticCurveTo(-44,7,-7,-5);g.quadraticCurveTo(9,-9,19,2);g.fill();g.shadowBlur=0;
 // Fine abdominal rings catch the moonlight and make the insect feel less like a flat icon.
 g.save();g.strokeStyle="rgba(35,39,62,.58)";g.lineWidth=1;
 for(let k=0;k<5;k++){const xx=-12-k*9;g.beginPath();g.moveTo(xx,8+k*1.5);g.quadraticCurveTo(xx-3,14+k*1.5,xx-7,19+k*1.2);g.stroke();}
 g.restore();
 // Thorax and head, seen in profile.
 const thorax=g.createLinearGradient(-5,-15,20,17);
 thorax.addColorStop(0,"#fff7ee");thorax.addColorStop(.42,"#d9c4f5");thorax.addColorStop(1,"#6ec9d2");
 g.fillStyle=thorax;g.beginPath();g.ellipse(5,1,18,8,-.13,0,Math.PI*2);g.fill();
 g.fillStyle="#f5e8f4";g.beginPath();g.arc(22,-5,7.5,0,Math.PI*2);g.fill();
 // Small dark eye makes the head direction readable.
 g.fillStyle="#172b40";g.beginPath();g.arc(25,-6,1.7,0,Math.PI*2);g.fill();
 // Antennae sweep forward, with delicate clubbed tips.
 g.strokeStyle="rgba(250,235,255,.9)";g.lineWidth=1.35;g.lineCap="round";
 g.beginPath();g.moveTo(23,-11);g.quadraticCurveTo(35,-34,49,-31);
 g.moveTo(19,-11);g.quadraticCurveTo(27,-29,39,-28);g.stroke();
 g.fillStyle="#f6e8ff";g.beginPath();g.arc(49,-31,1.8,0,Math.PI*2);g.arc(39,-28,1.5,0,Math.PI*2);g.fill();
 // Fine legs beneath the thorax.
 g.strokeStyle="rgba(221,213,238,.72)";g.lineWidth=.85;
 for(let i=0;i<3;i++){g.beginPath();g.moveTo(2+i*5,7);g.lineTo(-1+i*7,20);g.lineTo(7+i*7,23);g.stroke();}
 g.restore();
}
function sceneFrame(dt){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,VW,VH);
 const sky=g.createLinearGradient(0,0,0,VH);sky.addColorStop(0,"#020711");sky.addColorStop(.48,"#06101b");sky.addColorStop(1,"#071923");g.fillStyle=sky;g.fillRect(0,0,VW,VH);
 const moon=g.createRadialGradient(560,175,4,560,175,330);moon.addColorStop(0,"rgba(84,171,139,.17)");moon.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=moon;g.fillRect(180,0,700,460);
 skyDetails(dt);river();banks();forest();boat();grass();weather(dt);bugs();drawButterfly(dt);
}
function render(){
 const pixels=g.getImageData(0,0,VW,VH).data,cw=W/cols,ch=H/rows;
 ctx.fillStyle="#03080b";ctx.fillRect(0,0,W,H);
 ctx.font=`${Math.max(7,Math.min(12,cw*1.05))}px "DM Mono",monospace`;ctx.textAlign="center";ctx.textBaseline="middle";
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
  const sx=Math.min(VW-1,Math.floor((x+.5)*VW/cols)),sy=Math.min(VH-1,Math.floor((y+.5)*VH/rows)),i=(sy*VW+sx)*4;
  let r=pixels[i],gg=pixels[i+1],b=pixels[i+2],lum=(r*.2126+gg*.7152+b*.0722)/255;
  // Lift dark midtones and use a wider character ramp, so foliage and wing detail survive ASCII conversion.
  let v=clamp((lum-.055)*1.72,0,1),ix=Math.min(chars.length-1,Math.floor(Math.pow(v,.68)*(chars.length-1)));
  if(v<.045)continue;
  const hue=(Math.atan2(Math.sqrt(3)*(gg-b),2*r-gg-b)*180/Math.PI+360)%360;
  const saturation=clamp(62+v*35,0,100),light=clamp(38+v*54,0,92);
  ctx.fillStyle=`hsl(${hue},${saturation}%,${light}%)`;
  ctx.fillText(chars[ix],(x+.5)*cw,(y+.5)*ch);
 }
}
function loop(now){
 requestAnimationFrame(loop);const dt=Math.min((now-last)/1000||0,.05);last=now;acc+=dt;
 if(acc<1/22)return;const step=acc;acc=0;if(!paused)t+=step;
 sceneFrame(paused?0:step);render();
}
addEventListener("resize",resize);
addEventListener("pointermove",e=>{pointer.x=e.clientX;pointer.y=e.clientY;pointer.on=true;},{passive:true});
addEventListener("pointerleave",()=>pointer.on=false);
pauseBtn.addEventListener("click",()=>{paused=!paused;pauseBtn.innerHTML=paused?'RESUME MOTION <b>▶</b>':'PAUSE MOTION <b>Ⅱ</b>';});
seed();resize();requestAnimationFrame(loop);
})();
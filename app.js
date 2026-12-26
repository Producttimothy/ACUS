const $ = s=>document.querySelector(s), de=document.documentElement.lang==='de';
$('#menu').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
const wave=$('canvas');
if(wave){
 const ctx=wave.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 let w,h,frame;
 function resize(){
  w=wave.clientWidth;h=wave.clientHeight;
  const d=Math.min(devicePixelRatio,2);
  wave.width=w*d;wave.height=h*d;ctx.scale(d,d);
  cancelAnimationFrame(frame);paint(0)
 }
 function paint(ms){
  ctx.clearRect(0,0,w,h);
  const t=ms*.00038, mobile=w<=700;
  for(let j=0;j<68;j++){
   const v=j/67;
   ctx.fillStyle='hsl('+(164+57*v)+' 94% '+(70-12*v)+'%)';
   ctx.beginPath();
   for(let i=0;i<190;i++){
    const u=i/189,x=w*(mobile?u:.32+.69*u),
    y=h*(.51+.235*Math.sin(6.6*u-1.6*v+t*.6-1.1)+.14*Math.sin(10*u+v*3-t*.45)+.29*(v-.5)),
    r=(.55+1.14*Math.pow(Math.sin(5*u+v+t),2))*(mobile?.68:1)*Math.min(1,u*2.7);
    ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,6.29)
   }
   ctx.fill()
  }
  const fade=ctx.createLinearGradient(0,0,w,0);
  fade.addColorStop(mobile?0:.39,'#07162e');fade.addColorStop(mobile?.16:.68,'#07162e00');ctx.fillStyle=fade;ctx.fillRect(0,0,w,h);
  if(!motion.matches)frame=requestAnimationFrame(next)
 }
 let last=0;
 function next(ms){if(ms-last>48){last=ms;paint(ms)}else frame=requestAnimationFrame(next)}
 resize();window.addEventListener('resize',resize);motion.onchange=resize;
 const metric=$('#metric'),region=$('#region');
 function draw(){
  const data=[[[24,32,28,44,41,56],[17,19,23,21,30,34]],[[8,11,10,16,15,20],[6,7,9,8,11,13]]][metric.selectedIndex];
  const vals=data[0].map((x,i)=>[x+data[1][i],x,data[1][i]][region.selectedIndex]);
  $('#sum').textContent=vals.reduce((a,b)=>a+b)+(metric.selectedIndex?'':' 000 €');
  $('.bars').innerHTML=vals.map((n,i)=>'<div style="height:'+n/Math.max(...vals)*94+'%"><span>'+n+'</span><small>'+ (de?['Jan','Feb','Mär','Apr','Mai','Jun']:['Jan','Feb','Mar','Apr','May','Jun'])[i]+'</small></div>').join('')
 }
 metric.onchange=region.onchange=draw;draw();
 $('#availability').textContent=de?acus.availabilityDE:acus.availabilityEN;
 if(acus.booking.startsWith('https://'))$('#book').href=acus.booking;
 else $('#book').onclick=()=>{$('#message').value ||= de?'Ich möchte ein kostenloses Erstgespräch vereinbaren. Mein Wunschtermin ist ':'I would like a free introductory call. My preferred date is ';$('#message').focus()};
 const form=$('form');
 if(!acus.email)$('form button').textContent=de?'Anfrage als Text speichern':'Save inquiry as text';
 form.onsubmit=e=>{
  e.preventDefault();
  const body=['#name','#email','#message'].map(s=>$(s).value).join('\n');
  if(acus.email){location.href='mailto:'+acus.email+'?subject=ACUS%20Project&body='+encodeURIComponent(body);return}
  const link=document.createElement('a');link.download='ACUS.txt';link.href=URL.createObjectURL(new Blob([body],{type:'text/plain'}));link.click();
  $('output').textContent=de?'Entwurf gespeichert. Kein Versand – die Kontaktadresse fehlt noch.':'Draft saved. Nothing sent – contact address not configured.'
 }
}

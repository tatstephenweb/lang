
const stories=[
 {t:"Annual Community Health Summit",by:"Programs",d:"November 30, 2026",g:"linear-gradient(135deg,#f2d8a7,#c98a3c)",l:"SUMMIT"},
 {t:"Women's Cooperative Partners With Hope Bridge on Skills and Small Business Support",by:"Publications",d:"November 28, 2026",g:"linear-gradient(135deg,#3da36b,#d8b23a)",l:"WOMEN"},
 {t:"Clean Water Project Reaches 40 New Villages",by:"Field Office",d:"November 21, 2026",g:"linear-gradient(135deg,#5ec1e8,#0b6aa6)",l:"WATER"},
 {t:"Back-to-School Drive Supports 3,000 Children",by:"Education",d:"November 15, 2026",g:"linear-gradient(135deg,#f0a35e,#c9503c)",l:"SCHOOL"},
 {t:"Volunteer Orientation Opens for January Cohort",by:"Volunteers",d:"November 10, 2026",g:"linear-gradient(135deg,#8c7ae6,#3d5fb5)",l:"VOLUNTEER"},
 {t:"Emergency Food Relief Delivered After Flooding",by:"Response Team",d:"November 4, 2026",g:"linear-gradient(135deg,#7bb661,#2f6f4a)",l:"RELIEF"},
 {t:"New Donor Report Published for 2025–2026",by:"Finance",d:"October 29, 2026",g:"linear-gradient(135deg,#9aa7b4,#3f5568)",l:"REPORT"},
 {t:"Youth Leadership Camp Registration Is Open",by:"Youth",d:"October 22, 2026",g:"linear-gradient(135deg,#f06292,#7b3fa0)",l:"YOUTH"}
];
const track=document.getElementById('track'),dots=document.getElementById('dots');
let i=0;
const per=()=>innerWidth>=768?2:1;
track.innerHTML=stories.map(s=>`
 <li class="shrink-0 px-0 md:px-[15px]" data-slide>
  <a href="#" class="block">
   <div class="flex h-[240px] items-center justify-center rounded-md shadow md:h-[300px]" style="background:${s.g}">
     <span class="brand text-4xl tracking-[0.2em] text-white drop-shadow md:text-5xl">${s.l}</span>
   </div>
   <div class="relative -mt-14 mx-4 rounded-md px-6 py-7 text-center md:mx-7" style="background:var(--card)">
     <h3 class="text-lg font-light uppercase leading-snug tracking-[0.2em] md:text-xl" style="color:var(--accent)">${s.t}</h3>
     <p class="meta mt-4 flex items-center justify-center gap-4 text-sm italic" style="color:var(--meta)">
       <span>by&nbsp; ${s.by}</span><span class="h-4 w-px bg-current opacity-30"></span><span>${s.d}</span>
     </p>
   </div>
  </a>
 </li>`).join('');
dots.innerHTML=stories.map((_,n)=>`<button class="dot h-3 w-3 rounded-full border-2" style="border-color:var(--accent)" aria-label="Story ${n+1}" data-i="${n}"></button>`).join('');
function render(){
  const p=per(),max=stories.length-p;
  i=Math.max(0,Math.min(i,max));
  track.querySelectorAll('[data-slide]').forEach(el=>el.style.width=(100/p)+'%');
  track.style.transform=`translateX(-${i*(100/p)}%)`;
  dots.querySelectorAll('.dot').forEach((d,n)=>d.setAttribute('aria-current',n===i));
}
document.getElementById('next').onclick=()=>{i=i>=stories.length-per()?0:i+1;render()};
document.getElementById('prev').onclick=()=>{i=i<=0?stories.length-per():i-1;render()};
dots.onclick=e=>{const b=e.target.closest('.dot');if(b){i=+b.dataset.i;render()}};
addEventListener('resize',render);render();
const mb=document.getElementById('menuBtn'),mn=document.getElementById('mobileNav');
mb.onclick=()=>{const o=mn.classList.toggle('hidden');mb.setAttribute('aria-expanded',!o)};

/* ---------- Slideshow ---------- */
(function(){
 // 1) Put your image file names here (any number of images).
 var SLIDES=['images/slide-1.JPG','images/slide-2.JPG','images/slide-3.JPG','images/slide-4.JPG'];
 // 2) Time each image stays on screen, in milliseconds (4000 = 4 seconds).
 var DELAY=4000;
 var FALLBACK=['#d62828','#1e5bd8','#f58a07','#000'];
 var box=document.getElementById('ss'),dots=document.getElementById('ssDots'),prev=document.getElementById('ssPrev'),next=document.getElementById('ssNext');
 var slides=[],ds=[],cur=0,timer=null;
 SLIDES.forEach(function(src,i){
  var d=document.createElement('div');d.className='slide';d.style.background=FALLBACK[i%FALLBACK.length];
  d.setAttribute('role','group');d.setAttribute('aria-label','Image '+(i+1)+' of '+SLIDES.length);
  var im=new Image();im.src=src;im.alt='HopeBridge Foundation community photo '+(i+1);im.loading=i===0?'eager':'lazy';
  im.onerror=function(){im.style.display='none'};
  d.appendChild(im);box.insertBefore(d,prev);slides.push(d);
  var b=document.createElement('button');b.setAttribute('aria-label','Go to image '+(i+1));
  b.onclick=function(){go(i);restart()};dots.appendChild(b);ds.push(b);
 });
 function go(n){
  cur=(n+slides.length)%slides.length;
  slides.forEach(function(s,i){s.classList.toggle('on',i===cur);ds[i].classList.toggle('on',i===cur)});
 }
 function restart(){clearInterval(timer);if(slides.length>1)timer=setInterval(function(){go(cur+1)},DELAY)}
 prev.onclick=function(){go(cur-1);restart()};
 next.onclick=function(){go(cur+1);restart()};
 box.addEventListener('mouseenter',function(){clearInterval(timer)});
 box.addEventListener('mouseleave',restart);
 var x0=null;
 box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
 box.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(cur+(dx<0?1:-1));restart()}x0=null});
 if(slides.length){go(0);restart()}else{box.style.display='none'}
})();

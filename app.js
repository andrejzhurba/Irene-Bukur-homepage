const slides=[...document.querySelectorAll('.hero-slide')];
const dots=document.querySelector('.hero-dots');
let current=0,timer;
slides.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',`Слайд ${i+1}`);b.addEventListener('click',()=>show(i));dots.append(b)});
function show(i){current=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===current));[...dots.children].forEach((d,n)=>d.classList.toggle('active',n===current));clearInterval(timer);timer=setInterval(()=>show(current+1),6500)}
document.querySelector('[data-hero-prev]').addEventListener('click',()=>show(current-1));
document.querySelector('[data-hero-next]').addEventListener('click',()=>show(current+1));
show(0);
const menuBtn=document.querySelector('.menu-toggle'),mobileNav=document.querySelector('.mobile-nav');
menuBtn.addEventListener('click',()=>{const open=mobileNav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open)});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}));
document.querySelector('.announcement button').addEventListener('click',e=>e.currentTarget.parentElement.remove());
const track=document.querySelector('.product-track');
document.querySelector('[data-products-prev]').addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.7,behavior:'smooth'}));
document.querySelector('[data-products-next]').addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.7,behavior:'smooth'}));
const toast=document.querySelector('.toast'),cart=document.querySelector('.cart b');let count=0;
document.querySelectorAll('.add-cart').forEach(btn=>btn.addEventListener('click',()=>{cart.textContent=++count;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800)}));
document.querySelector('.subscribe').addEventListener('submit',e=>{e.preventDefault();toast.textContent='Промокод уже на шляху до вас';toast.classList.add('show');e.currentTarget.reset();setTimeout(()=>toast.classList.remove('show'),2500)});

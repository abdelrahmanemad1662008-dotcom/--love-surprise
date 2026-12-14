const screens = [...document.querySelectorAll('.screen')];
let selectedAnswer = '';
let openedHearts = new Set();

function goTo(id) {
  screens.forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo({top: 0, behavior: 'smooth'});
}
function choose(button, answer) {
  document.querySelectorAll('.choice').forEach(c => c.classList.remove('selected'));
  button.classList.add('selected');
  selectedAnswer = answer;
  document.getElementById('questionHint').textContent = 'اختيار جميل ❤️';
  document.getElementById('questionNext').disabled = false;
}
function reveal(button, message) {
  button.classList.add('opened');
  openedHearts.add(button);
  document.getElementById('heartMessage').textContent = message;
  if (openedHearts.size >= 2) document.getElementById('heartsNext').disabled = false;
}
function openSurprise() {
  goTo('surprise');
  burstHearts();
}
function restart() {
  selectedAnswer = '';
  openedHearts.clear();
  document.querySelectorAll('.choice').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('.heart-card').forEach(c => c.classList.remove('opened'));
  document.getElementById('questionNext').disabled = true;
  document.getElementById('heartsNext').disabled = true;
  document.getElementById('heartMessage').textContent = 'اختاري قلب من التلاتة ❤️';
  goTo('welcome');
}
function burstHearts() {
  const layer = document.getElementById('sparkles');
  for (let i=0;i<22;i++) {
    const el=document.createElement('span');
    el.className='spark'; el.textContent=Math.random()>.5?'♥':'✦';
    el.style.left=Math.random()*100+'%'; el.style.animationDuration=(4+Math.random()*5)+'s';
    el.style.fontSize=(10+Math.random()*17)+'px'; layer.appendChild(el);
    setTimeout(()=>el.remove(),9500);
  }
}
setInterval(() => {
  const layer=document.getElementById('sparkles');
  const el=document.createElement('span');
  el.className='spark'; el.textContent=Math.random()>.55?'✦':'♥';
  el.style.left=Math.random()*100+'%'; el.style.animationDuration=(7+Math.random()*6)+'s';
  el.style.fontSize=(9+Math.random()*13)+'px'; layer.appendChild(el);
  setTimeout(()=>el.remove(),13000);
},700);

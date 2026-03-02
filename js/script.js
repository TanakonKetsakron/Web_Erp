document.addEventListener('DOMContentLoaded',function(){
  const navToggle=document.getElementById('navToggle');
  const mainNav=document.getElementById('mainNav');
  if(navToggle && mainNav){
    navToggle.addEventListener('click',()=>{
      mainNav.classList.toggle('open');
    });
  }

  // Theme toggle (saves preference to localStorage)
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('site-theme');
  function applyTheme(theme){
    document.documentElement.classList.remove('theme-dark','theme-light');
    if(theme === 'dark') document.documentElement.classList.add('theme-dark');
    else document.documentElement.classList.add('theme-light');
    localStorage.setItem('site-theme', theme);
  }
  // apply stored or system preference
  if(storedTheme){
    applyTheme(storedTheme);
  } else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches){
    applyTheme('dark');
  } else {
    applyTheme('light');
  }
  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const isDark = document.documentElement.classList.contains('theme-dark');
      applyTheme(isDark ? 'light' : 'dark');
      // toggle icon (simple swap)
      themeToggle.classList.toggle('is-dark', !isDark);
    });
  }

  const form=document.getElementById('offerForm');
  const status=document.getElementById('formStatus');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const data=new FormData(form);
      const name=data.get('name')||'';
      const email=data.get('email')||'';
      if(!name.trim() || !email.trim()){
        status.textContent='กรุณากรอกชื่อและอีเมล';
        status.style.color='crimson';
        return;
      }
      status.textContent='ส่งคำขอเรียบร้อยแล้ว — เราจะติดต่อกลับเร็วๆ นี้';
      status.style.color='green';
      form.reset();
    });
  }

  // Budget calculator for proposal section
  const calcBtn = document.getElementById('calcBtn');
  const inputBudget = document.getElementById('inputBudget');
  const inputPeople = document.getElementById('inputPeople');
  const inputPer = document.getElementById('inputPer');
  const calcResult = document.getElementById('calcResult');
  if(calcBtn && inputBudget && inputPeople && inputPer && calcResult){
    calcBtn.addEventListener('click', ()=>{
      const budget = Number(inputBudget.value) || 0;
      const people = Number(inputPeople.value) || 0;
      const per = Number(inputPer.value) || 0;
      const cost = people * per;
      const remaining = budget - cost;
      let text = `ต้นทุนอาหารรวม ${cost.toLocaleString()} ฿.`;
      if(remaining >= 0){
        text += ` เหลืองบสำรอง ${remaining.toLocaleString()} ฿ สำหรับสถานที่, ตกแต่ง, พนักงาน, ขนส่ง.`;
      } else {
        text += ` ขาดงบ ${Math.abs(remaining).toLocaleString()} ฿ — ต้องปรับเมนูหรือลดต้นทุน.`;
      }
      calcResult.textContent = text;
    });
  }
});
function openLightbox(src) {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  img.src = src;
  lightbox.style.display = "flex";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
function openLightbox(src){
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  img.src = src;
  lightbox.style.display = "flex";
}

function closeLightbox(){
  document.getElementById("lightbox").style.display = "none";
}
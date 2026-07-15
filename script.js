// Neon Noodle Co. — Standard Plan interactivity
document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav
  const burger = document.querySelector('.burger');
  const navlinks = document.querySelector('.navlinks');
  if (burger && navlinks){
    burger.addEventListener('click', () => {
      navlinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', navlinks.classList.contains('open'));
    });
  }

  // Active nav link
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navlinks a').forEach(a=>{
    if(a.getAttribute('href') === here) a.classList.add('active');
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    }, {threshold:.15});
    revealEls.forEach(el=>io.observe(el));
  }

  // Menu filter tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');
  if (filterBtns.length){
    filterBtns.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        filterBtns.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        menuCards.forEach(card=>{
          const match = cat === 'all' || card.dataset.cat === cat;
          card.classList.toggle('hide', !match);
          if (match){
            requestAnimationFrame(()=>card.classList.add('show'));
          }
        });
      });
    });
  }

  // Testimonial carousel
  const track = document.querySelector('.carousel-track');
  if (track){
    const slides = track.children.length;
    let index = 0;
    const dotsWrap = document.querySelector('.carousel-controls');
    const dots = [];
    for(let i=0;i<slides;i++){
      const d = document.createElement('button');
      d.className = 'dot' + (i===0?' active':'');
      d.setAttribute('aria-label', 'Go to testimonial ' + (i+1));
      d.addEventListener('click', ()=>goTo(i));
      dotsWrap.appendChild(d);
      dots.push(d);
    }
    function goTo(i){
      index = (i + slides) % slides;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d,di)=>d.classList.toggle('active', di===index));
    }
    document.querySelector('.arrow-prev')?.addEventListener('click', ()=>goTo(index-1));
    document.querySelector('.arrow-next')?.addEventListener('click', ()=>goTo(index+1));
    let auto = setInterval(()=>goTo(index+1), 6000);
    track.closest('.carousel').addEventListener('mouseenter', ()=>clearInterval(auto));
  }

  // FAQ accordion
  document.querySelectorAll('.acc-item').forEach(item=>{
    const q = item.querySelector('.acc-q');
    const a = item.querySelector('.acc-a');
    q.addEventListener('click', ()=>{
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.acc-item.open').forEach(o=>{
        if(o!==item){ o.classList.remove('open'); o.querySelector('.acc-a').style.maxHeight = null; }
      });
      item.classList.toggle('open', !isOpen);
      a.style.maxHeight = !isOpen ? a.scrollHeight + 'px' : null;
    });
  });

  // Contact form validation
  const form = document.getElementById('contact-form');
  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');
      [name, email, message].forEach(f => f.closest('.field').classList.remove('error'));

      if (!name.value.trim()){ name.closest('.field').classList.add('error'); valid = false; }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk){ email.closest('.field').classList.add('error'); valid = false; }
      if (!message.value.trim()){ message.closest('.field').classList.add('error'); valid = false; }

      const note = document.getElementById('submit-note');
      if (valid){
        note.textContent = "Thanks — your message is in the wok. We'll reply within a day.";
        note.classList.add('show');
        form.reset();
      } else {
        note.textContent = "Please fill in the highlighted fields.";
        note.classList.add('show');
      }
    });
  }
});

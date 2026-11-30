(function(){
  var d=document;
  var toggle=d.querySelector('.nav-toggle');
  var nav=d.getElementById('nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      var open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded','false');
      });
    });
  }

  /* Hero slider. Additional slides can be added as .slide figures in #slides. */
  var root=d.querySelector('.hero');
  if(root){
    var slides=[].slice.call(root.querySelectorAll('.slide'));
    var dots=[].slice.call(root.querySelectorAll('.dot'));
    var i=0;
    var n=slides.length;
    function show(k){
      if(!n) return;
      i=((k%n)+n)%n;
      slides.forEach(function(s,j){ s.classList.toggle('is-on', j===i); });
      dots.forEach(function(dot,j){
        var on=j===i;
        dot.classList.toggle('on', on);
        dot.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
    var prev=root.querySelector('.arrow.prev');
    var next=root.querySelector('.arrow.next');
    if(prev) prev.addEventListener('click', function(){ show(i-1); });
    if(next) next.addEventListener('click', function(){ show(i+1); });
    dots.forEach(function(dot,j){
      dot.addEventListener('click', function(){ show(j); });
    });
    /* Keep the dots in sync with the number of slides. */
    dots.forEach(function(dot,j){ dot.hidden = j>=n; });
    show(0);
  }

  var form=d.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var honey=form.querySelector('[name="_honey"]');
      if(honey && honey.value) return;
      var msg=form.querySelector('.form-msg');
      var btn=form.querySelector('.send') || form.querySelector('button');
      var data=new FormData(form);
      btn.disabled=true;
      fetch('https://formsubmit.co/ajax/lens@jcmsite.com',{
        method:'POST',
        headers:{'Accept':'application/json'},
        body:data
      }).then(function(r){
        return r.json().then(function(j){
          if(!r.ok) throw j;
          return j;
        }, function(){
          if(!r.ok) throw new Error('fail');
          return {};
        });
      }).then(function(){
        window.location.href='thanks/';
      }).catch(function(){
        if(msg){
          msg.textContent='Something went wrong. Please try again, or write to lens@jcmsite.com.';
          msg.className='form-msg err';
          msg.hidden=false;
        }
        btn.disabled=false;
      });
    });
  }
})();

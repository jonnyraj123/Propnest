(function(){
  var B = window.BOOKS, L = window.LANGS;

  function card(b, t){
    var off = Math.round((1 - b.price / b.mrp) * 100);
    return '<a class="book reveal" href="' + b.url + '">' +
      '<div class="cv"><span class="tag">' + off + '% ' + t.off + '</span>' +
      '<span class="lng">' + L[b.lang].name + '</span>' +
      '<img src="' + b.cover + '" alt="' + b.title + '" loading="lazy"></div>' +
      '<div class="bd"><h4>' + b.title + '</h4><p class="sub">' + b.sub + '</p>' +
      '<div class="price"><b>₹' + b.price + '</b><s>₹' + b.mrp + '</s></div>' +
      '<span class="buy">' + t.buy + ' →</span></div></a>';
  }
  function soon(t){
    return '<div class="book soon reveal"><div class="cv"><span class="q">📖</span></div>' +
      '<div class="bd"><h4>' + t.soon + '</h4><p class="sub">' + t.soonSub + '</p></div></div>';
  }

  /* ভাষার পেজ */
  var page = document.body.getAttribute('data-lang');
  if (page) {
    var t = L[page], books = B.filter(function(b){ return b.lang === page; });
    var chips = document.getElementById('chips'), list = document.getElementById('list');
    var html = '<button class="chip on" data-c="all">' + t.all + '</button>';
    t.cats.forEach(function(c){ html += '<button class="chip" data-c="' + c[0] + '">' + c[1] + ' ' + c[2] + '</button>'; });
    chips.innerHTML = html;

    function render(sel){
      var out = '';
      t.cats.forEach(function(c){
        if (sel !== 'all' && sel !== c[0]) return;
        var inCat = books.filter(function(b){ return b.cat === c[0]; });
        out += '<div class="cat-head">' + c[1] + ' ' + c[2] + '</div><div class="grid">';
        out += inCat.length ? inCat.map(function(b){ return card(b, t); }).join('') : soon(t);
        out += '</div>';
      });
      list.innerHTML = out; observe();
    }
    chips.addEventListener('click', function(e){
      var c = e.target.closest('.chip'); if (!c) return;
      [].forEach.call(chips.children, function(x){ x.classList.remove('on'); });
      c.classList.add('on'); render(c.getAttribute('data-c'));
    });
    render('all');
  }

  /* হোমপেজ */
  var feat = document.getElementById('featured');
  if (feat) {
    feat.innerHTML = B.map(function(b){ return card(b, L[b.lang]); }).join('') + soon(L.en);
    ['bn','hi','en'].forEach(function(k){
      var el = document.getElementById('c-' + k); if (!el) return;
      var n = B.filter(function(b){ return b.lang === k; }).length;
      el.textContent = n ? n + (n > 1 ? ' books' : ' book') : 'Coming soon';
    });
  }

  /* তারা */
  var s = document.querySelector('.stars');
  if (s) for (var i = 0; i < 40; i++) {
    var d = document.createElement('i');
    d.style.left = Math.random()*100 + '%'; d.style.top = Math.random()*100 + '%';
    d.style.animationDelay = Math.random()*3 + 's'; s.appendChild(d);
  }

  /* স্ক্রল অ্যানিমেশন */
  function observe(){
    var els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function(e){ e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function(en){
      en.forEach(function(x){ if (x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } });
    }, {threshold: .12});
    els.forEach(function(e){ io.observe(e); });
  }
  observe();
})();

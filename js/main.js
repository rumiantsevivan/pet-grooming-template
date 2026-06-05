/* =============================================================================
   PET GROOMING TEMPLATE — ENGINE
   Reads window.SITE (data.js) and builds every page. Shared header/footer
   injected here. Pricing is a size-based matrix (table on desktop, cards on
   mobile). You normally never touch this file for client work — edit data.js.
   ========================================================================== */
(function () {
  "use strict";
  var S = window.SITE || {};
  var B = S.business || {};
  var T = S.theme || {};
  var page = document.body.dataset.page || "home";

  function el(id){ return document.getElementById(id); }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  function stars(n){ var f=""; for(var i=0;i<5;i++) f+= i<n ? "★":"☆"; return f; }
  function timeToMinutes(str){ var m=String(str).match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i); if(!m) return null; var h=(+m[1])%12; if(/pm/i.test(m[3]))h+=12; return h*60+(+m[2]); }

  var rs=document.documentElement.style;
  if(T.brand) rs.setProperty("--brand",T.brand);
  if(T.brandDark) rs.setProperty("--brand-dark",T.brandDark);
  if(T.accent) rs.setProperty("--accent",T.accent);

  var DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var todayName=DAYS[new Date().getDay()];

  /* ---- ICONS ---- */
  var ICONS={
    paw:'<circle cx="5.5" cy="10" r="1.7"/><circle cx="9.5" cy="6.7" r="1.7"/><circle cx="14.5" cy="6.7" r="1.7"/><circle cx="18.5" cy="10" r="1.7"/><path d="M8.4 13.6c-1.5 1-2.6 2.4-2.6 3.9 0 1.6 1.3 2.3 2.7 2 1-.2 2-.6 3.5-.6s2.5.4 3.5.6c1.4.3 2.7-.4 2.7-2 0-1.5-1.1-2.9-2.6-3.9-1-.7-2.1-1.5-3.6-1.5s-2.6.8-3.6 1.5z"/>',
    dog:'<path d="M4.5 8L3 4.2 7 6.2M19.5 8L21 4.2 17 6.2"/><path d="M4.5 8c-1 2-1 5.2 0 7.4C5.8 18 8.7 19.6 12 19.6s6.2-1.6 7.5-4.2c1-2.2 1-5.4 0-7.4"/><circle cx="9.6" cy="11" r="1"/><circle cx="14.4" cy="11" r="1"/><path d="M12 13.6v1.6M10.4 16c.6.6 2.6.6 3.2 0"/>',
    cat:'<path d="M5 9L4 4l4 2.6M19 9l1-5-4 2.6"/><path d="M5 9c-1 2-1 4.2 0 6.2C6.2 17.4 9 18.8 12 18.8s5.8-1.4 7-3.6c1-2 1-4.2 0-6.2"/><circle cx="9.6" cy="11" r="1"/><circle cx="14.4" cy="11" r="1"/><path d="M12 13.4v1M9 15c1 1 5 1 6 0M6.5 12.6l-2 .4M6.5 13.8l-2 1M17.5 12.6l2 .4M17.5 13.8l2 1"/>',
    scissors:'<circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><path d="M8 7.6L20 18M8 16.4L20 6"/>',
    bath:'<path d="M3.5 12.5h17v2.5a4 4 0 0 1-4 4H7.5a4 4 0 0 1-4-4z"/><path d="M6.5 12.5V6.2a2 2 0 0 1 4 0M2.5 12.5h19"/><path d="M7 20.5l-1 1.5M17 20.5l1 1.5"/>',
    heart:'<path d="M12 20.3s-7-4.4-9.3-8.5C1.2 9 2.4 5.6 5.6 5.1c2-.3 3.5 1 4.4 2.3 1-1.3 2.4-2.6 4.4-2.3 3.2.5 4.4 3.9 2.9 6.7C19 15.9 12 20.3 12 20.3z"/>',
    shield:'<path d="M12 2.5l8 3.2v6c0 5-3.5 8.2-8 10-4.5-1.8-8-5-8-10v-6z"/><path d="M9 12l2 2 4-4"/>',
    star:'<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.5 6.1 20.6l1.2-6.6L2.5 9.4l6.6-.9z"/>',
    clock:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6.5V12l4 2.2"/>',
    comb:'<path d="M4 8.5h16v3H4z"/><path d="M6.5 11.5v8M9.5 11.5v8M12 11.5v8M14.5 11.5v8M17.5 11.5v8"/>',
    check:'<path d="M20 6L9 17l-5-5"/>',
  };
  function icon(name,cls){ var p=ICONS[name]||ICONS.paw; return '<svg class="'+(cls||"ic")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }
  var SOCIAL={
    facebook:'<path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/>',
    instagram:'<path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 3.06A6.74 6.74 0 1 0 18.74 12 6.74 6.74 0 0 0 12 5.26zm0 11.12A4.38 4.38 0 1 1 16.38 12 4.38 4.38 0 0 1 12 16.38zm6.96-11.39a1.58 1.58 0 1 1-1.57-1.57 1.58 1.58 0 0 1 1.57 1.57z"/>',
    tiktok:'<path d="M16.6 5.82a4.28 4.28 0 0 1-1.06-2.82h-3.2v12.9a2.6 2.6 0 1 1-2.6-2.6c.27 0 .53.04.78.12v-3.3a5.9 5.9 0 0 0-.78-.05A5.9 5.9 0 1 0 15.74 16V9.4a7.5 7.5 0 0 0 4.4 1.4V7.6a4.28 4.28 0 0 1-3.54-1.78z"/>',
    yelp:'<path d="M12.3 2.3c1.1-.18 3.6.74 4.2 1.55.2.27.3.6.27.94l-.55 7.3c-.08 1.06-1.45 1.42-2.05.54L9.9 6.85a1.07 1.07 0 0 1 .12-1.37c.6-.6 1.6-2.9 2.28-3.18zM8.2 14.2l-4.6-1.5c-1-.33-1.07-1.74-.1-2.17 0 0 2.45-1.07 3.2-1.07.42 0 .8.24.98.62l1.5 3.1c.45.92-.5 1.9-1 1.02zm.65 1.85c.5-.36 1.2-.05 1.27.56l.4 4.85c.08.98-1.15 1.45-1.74.66 0 0-1.6-2.13-1.83-2.85a1.07 1.07 0 0 1 .35-1.16zm5.2.3c.4-.45 1.13-.3 1.34.27l1.65 4.55c.34.93-.78 1.74-1.55 1.12 0 0-2-1.66-2.4-2.3a1.07 1.07 0 0 1 .07-1.2zm1.07-2.3c-.2-.6.34-1.18.95-1.05l4.77 1.02c.97.2.94 1.62-.05 1.96 0 0-2.5.83-3.26.78a1.07 1.07 0 0 1-.93-.78z"/>',
  };

  /* ---- shared bits ---- */
  function bookHref(){ return B.bookingLink ? B.bookingLink : "contact.html"; }
  function bookAttrs(){ return B.bookingLink ? ' target="_blank" rel="noopener"' : ''; }
  function bookServiceHref(name){ return (B.bookingLink? B.bookingLink : "contact.html?service="+encodeURIComponent(name)); }
  function navLink(href,label,key){ return '<a href="'+href+'"'+(page===key?' class="active"':"")+'>'+label+'</a>'; }

  function buildHeader(){
    var slot=el("header"); if(!slot) return;
    slot.outerHTML=
    '<header class="site-header" id="siteHeader"><div class="wrap nav">'+
      '<a class="brand" href="index.html"><span class="brand__mark">'+icon("paw","brand__ic")+'</span>'+
        '<span class="brand__txt"><span class="brand__name">'+esc(B.name)+'</span>'+
        '<span class="brand__type">'+esc(B.type)+'</span></span></a>'+
      '<nav class="nav__links" id="navLinks">'+
        navLink("index.html","Home","home")+navLink("services.html","Grooming &amp; Pricing","services")+
        navLink("gallery.html","Happy Pets","gallery")+navLink("about.html","About","about")+
        navLink("contact.html","Contact","contact")+
      '</nav>'+
      '<div class="nav__cta">'+
        '<a class="nav__phone" href="tel:'+esc(B.phoneTel)+'">'+esc(B.phone)+'</a>'+
        '<a class="btn btn--primary" href="'+bookHref()+'"'+bookAttrs()+'>Book a Groom</a>'+
        '<button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>'+
      '</div>'+
    '</div></header>';
    var burger=el("burger"), links=el("navLinks");
    if(burger) burger.addEventListener("click",function(){ burger.classList.toggle("open"); links.classList.toggle("open"); });
    var hdr=el("siteHeader");
    window.addEventListener("scroll",function(){ hdr.classList.toggle("scrolled",window.scrollY>8); });
  }
  function buildFooter(){
    var slot=el("footer"); if(!slot) return;
    var soc=B.social||{};
    var socHtml=Object.keys(soc).filter(function(k){return soc[k]&&SOCIAL[k];}).map(function(k){
      return '<a href="'+esc(soc[k])+'" target="_blank" rel="noopener" aria-label="'+k+'"><svg viewBox="0 0 24 24">'+SOCIAL[k]+'</svg></a>'; }).join("");
    var hoursHtml=(S.hours||[]).map(function(h){ return '<li><span>'+esc(h.day.slice(0,3))+'</span><span>'+esc(h.open)+'</span></li>'; }).join("");
    slot.outerHTML=
    '<footer class="site-footer"><div class="wrap"><div class="footer-grid">'+
      '<div class="footer-col footer-brand"><div class="footer-brand__name">'+icon("paw","brand__ic")+esc(B.name)+'</div>'+
        '<p>'+esc(B.intro||B.tagline||"")+'</p><div class="socials">'+socHtml+'</div></div>'+
      '<div class="footer-col"><h5>Explore</h5><a href="index.html">Home</a><a href="services.html">Grooming &amp; Pricing</a>'+
        '<a href="gallery.html">Happy Pets</a><a href="about.html">About</a><a href="contact.html">Contact</a></div>'+
      '<div class="footer-col"><h5>Visit</h5><a href="https://maps.google.com/?q='+encodeURIComponent(B.address||"")+'" target="_blank" rel="noopener">'+esc(B.address)+'</a>'+
        '<a href="tel:'+esc(B.phoneTel)+'">'+esc(B.phone)+'</a><a href="mailto:'+esc(B.email)+'">'+esc(B.email)+'</a></div>'+
      '<div class="footer-col"><h5>Hours</h5><ul class="footer-hours">'+hoursHtml+'</ul></div>'+
    '</div><div class="footer-bottom"><span>© '+new Date().getFullYear()+' '+esc(B.name)+'. All rights reserved.</span>'+
      '<span>'+esc(B.insured||"")+' · Made with ♥ for pets</span></div></div></footer>';
  }

  function reviewCards(){
    return (S.reviews||[]).map(function(rv){
      return '<article class="rcard reveal"><div class="rcard__stars">'+stars(rv.stars||5)+'</div>'+
        '<p class="rcard__text">"'+esc(rv.text)+'"</p><div class="rcard__foot">'+
        '<span class="rcard__author">'+esc(rv.author)+'</span><span>'+esc(rv.source||"")+'</span></div></article>'; }).join("");
  }
  function galleryItem(g,i){ return '<figure class="gphoto" data-idx="'+i+'"><img loading="lazy" src="'+esc(g.src)+'" alt="'+esc(g.caption||"")+'">'+
    (g.caption?'<figcaption class="gphoto__cap">'+esc(g.caption)+'</figcaption>':'')+'</figure>'; }
  function mapEmbed(){ var q=encodeURIComponent(B.address||(B.lat+","+B.lng));
    return '<iframe class="map-embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q='+q+'&z=15&output=embed"></iframe>'; }
  function hoursList(){ return '<ul class="hours-list">'+(S.hours||[]).map(function(h){ var t=h.day===todayName?' class="today"':'';
    return '<li'+t+'><span class="day">'+esc(h.day)+'</span><span>'+esc(h.open)+'</span></li>'; }).join("")+'</ul>'; }
  function minPrice(p){ var vals=Object.keys(p||{}).map(function(k){return p[k];}).filter(function(v){return /\d/.test(v);}); return vals[0]||""; }

  function beforeAfter(){
    return (S.beforeAfter||[]).map(function(b){
      return '<figure class="ba reveal"><div class="ba__pair">'+
        '<div class="ba__img"><img loading="lazy" src="'+esc(b.before)+'" alt="Before"><span class="ba__tag">Before</span></div>'+
        '<div class="ba__img"><img loading="lazy" src="'+esc(b.after)+'" alt="After"><span class="ba__tag ba__tag--after">After</span></div>'+
        '</div>'+(b.caption?'<figcaption>'+esc(b.caption)+'</figcaption>':'')+'</figure>'; }).join("");
  }

  /* ---- PRICING MATRIX (table on desktop, cards on mobile) ---- */
  function pricingMatrix(){
    var sizes=S.petSizes||[];
    var head='<div class="pm__row pm__row--head"><div class="pm__svc">Service</div>'+
      sizes.map(function(s){ return '<div class="pm__cell"><b>'+esc(s.label)+'</b><small>'+esc(s.note||"")+'</small></div>'; }).join("")+'</div>';
    var rows=(S.services||[]).map(function(sv){
      return '<div class="pm__row reveal"><div class="pm__svc"><b>'+esc(sv.name)+'</b><small>'+esc(sv.desc||"")+'</small>'+
        '<a class="pm__book" href="'+bookServiceHref(sv.name)+'"'+bookAttrs()+'>Book &rarr;</a></div>'+
        sizes.map(function(s){ return '<div class="pm__cell" data-label="'+esc(s.label)+'">'+esc((sv.prices||{})[s.key]||"—")+'</div>'; }).join("")+'</div>';
    }).join("");
    return '<div class="pmatrix" style="--cols:'+sizes.length+'">'+head+rows+'</div>'+
      (S.priceDisclaimer?'<p class="pm__note">'+esc(S.priceDisclaimer)+'</p>':'');
  }
  function addonsList(){
    return '<div class="addons">'+(S.addons||[]).map(function(a){
      return '<div class="addon"><span>'+esc(a.name)+'</span><b>'+esc(a.price)+'</b></div>'; }).join("")+'</div>';
  }

  function trustStrip(target){
    if(!el(target)) return;
    el(target).innerHTML='<div class="wrap"><div class="trust__grid">'+(S.trust||[]).map(function(x){
      return '<div class="tr"><div class="tr__ic">'+icon(x.icon||"paw")+'</div><div class="tr__big">'+esc(x.big)+'</div><div class="tr__small">'+esc(x.small)+'</div></div>'; }).join("")+'</div></div>';
  }

  /* =========================================================================
     HOME
     ====================================================================== */
  function renderHome(){
    var h=S.hero||{};
    if(el("hero")){
      el("hero").innerHTML='<img class="hero__bg" src="'+esc(h.image)+'" alt="">'+
        '<div class="wrap"><div class="hero__inner">'+
          '<span class="eyebrow">'+esc(h.eyebrow||B.type)+'</span><h1>'+esc(h.headline||B.tagline)+'</h1>'+
          '<p>'+esc(h.sub||B.intro)+'</p>'+
          '<div class="hero__cta"><a class="btn btn--primary btn--lg" href="'+bookHref()+'"'+bookAttrs()+'>Book a Groom</a>'+
            '<a class="btn btn--light btn--lg" href="tel:'+esc(B.phoneTel)+'">Call '+esc(B.phone)+'</a></div>'+
          '<div class="hero__rating"><span class="hero__stars">'+stars(Math.round(B.rating||5))+'</span>'+
            '<span>'+esc(B.rating)+' · '+esc(B.reviewCount)+' happy reviews</span></div>'+
        '</div></div>';
    }
    trustStrip("trust");
    if(el("homeBA")) el("homeBA").innerHTML=beforeAfter();
    if(el("homePets")){
      el("homePets").innerHTML=(S.petsWeGroom||[]).map(function(p){
        return '<div class="petchip reveal">'+icon(p.icon||"paw")+'<span>'+esc(p.label)+'</span></div>'; }).join("");
    }
    if(el("homeServices")){
      el("homeServices").innerHTML=(S.services||[]).slice(0,3).map(function(sv){
        return '<article class="scard reveal"><h3 class="scard__name">'+esc(sv.name)+'</h3>'+
          '<p class="scard__desc">'+esc(sv.desc||"")+'</p>'+
          '<div class="scard__from">from <b>'+esc(minPrice(sv.prices))+'</b></div>'+
          '<a class="scard__link" href="'+bookServiceHref(sv.name)+'"'+bookAttrs()+'>Book this <span>&rarr;</span></a></article>'; }).join("");
    }
    if(el("homeReviews")) el("homeReviews").innerHTML=reviewCards();
    if(el("homeGallery")) el("homeGallery").innerHTML=(S.gallery||[]).slice(0,6).map(galleryItem).join("");
    if(el("homeMap")) el("homeMap").innerHTML='<div class="map-wrap">'+mapEmbed()+'</div>';
    if(el("homeInfo")){
      el("homeInfo").innerHTML=
        '<div class="info-block"><h4>Address</h4><p><a href="https://maps.google.com/?q='+encodeURIComponent(B.address)+'" target="_blank" rel="noopener">'+esc(B.address)+'</a></p></div>'+
        '<div class="info-block"><h4>Phone</h4><p><a class="bigphone" href="tel:'+esc(B.phoneTel)+'">'+esc(B.phone)+'</a></p></div>'+
        '<div class="info-block"><h4>Hours</h4>'+hoursList()+'</div>';
    }
  }

  /* =========================================================================
     SERVICES (pricing matrix + add-ons)
     ====================================================================== */
  function renderServices(){
    if(el("pricing")) el("pricing").innerHTML=pricingMatrix();
    if(el("addons")) el("addons").innerHTML=addonsList();
  }

  /* =========================================================================
     GALLERY
     ====================================================================== */
  function renderGallery(){ if(el("galleryGrid")) el("galleryGrid").innerHTML=(S.gallery||[]).map(galleryItem).join(""); }

  /* =========================================================================
     ABOUT
     ====================================================================== */
  function renderAbout(){
    var a=S.about||{};
    if(el("aboutSplit")){
      el("aboutSplit").innerHTML=
        '<div class="split__media reveal"><img src="'+esc(a.image||"img/about.jpg")+'" alt="'+esc(B.name)+'"></div>'+
        '<div class="split__body reveal"><span class="eyebrow">About us</span><h2>'+esc(a.heading||"")+'</h2>'+
          (a.body||[]).map(function(p){return '<p>'+esc(p)+'</p>';}).join("")+
          (a.groomer?'<blockquote class="owner"><p>"'+esc(a.groomer.quote)+'"</p><cite>— '+esc(a.groomer.name)+', '+esc(a.groomer.role)+'</cite></blockquote>':'')+
        '</div>';
    }
    trustStrip("aboutStats");
    if(el("aboutCare")){
      el("aboutCare").innerHTML=
        '<div class="care reveal"><div class="care__ic">'+icon("heart")+'</div><h3>Gentle handling</h3><p>'+esc(a.handling||"")+'</p></div>'+
        '<div class="care reveal"><div class="care__ic">'+icon("bath")+'</div><h3>Safe products</h3><p>'+esc(a.products||"")+'</p></div>'+
        '<div class="care reveal"><div class="care__ic">'+icon("shield")+'</div><h3>Certified &amp; insured</h3><p>'+esc((a.certifications||[]).join(" · "))+'</p></div>';
    }
  }

  /* =========================================================================
     CONTACT / BOOKING
     ====================================================================== */
  function renderContact(){
    var c=S.contact||{};
    if(el("contactHead")) el("contactHead").innerHTML='<span class="eyebrow">Get in touch</span><h1>'+esc(c.heading||"Book a groom")+'</h1><p>'+esc(c.sub||"")+'</p>';
    if(el("contactInfo")){
      el("contactInfo").innerHTML=
        '<div class="info-block"><h4>Address</h4><p><a href="https://maps.google.com/?q='+encodeURIComponent(B.address)+'" target="_blank" rel="noopener">'+esc(B.address)+'</a></p></div>'+
        '<div class="info-block"><h4>Phone</h4><p><a class="bigphone" href="tel:'+esc(B.phoneTel)+'">'+esc(B.phone)+'</a></p></div>'+
        '<div class="info-block"><h4>Email</h4><p><a href="mailto:'+esc(B.email)+'">'+esc(B.email)+'</a></p></div>'+
        '<div class="info-block"><h4>Hours</h4>'+hoursList()+'</div>'+
        '<div class="map-wrap" style="margin-top:18px">'+mapEmbed()+'</div>';
    }
    var sel=el("svcSelect");
    if(sel){ sel.innerHTML='<option value="">Which service?</option>'+(S.services||[]).map(function(s){return '<option>'+esc(s.name)+'</option>';}).join(""); }
    var szsel=el("sizeSelect");
    if(szsel){ szsel.innerHTML='<option value="">Pet size</option>'+(S.petSizes||[]).map(function(s){return '<option>'+esc(s.label)+(s.note?(" ("+s.note+")"):"")+'</option>';}).join(""); }
    var dsel=el("dateSelect");
    if(dsel){
      var closed={}; (S.hours||[]).forEach(function(h){ if(/closed/i.test(h.open)) closed[h.day]=true; });
      var days=(S.booking&&S.booking.daysAhead)||21, dopts='<option value="">Preferred date</option>', now=new Date();
      for(var i=0;i<days;i++){ var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i); if(closed[DAYS[d.getDay()]]) continue;
        var label=d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}); if(i===0)label+=" (today)";else if(i===1)label+=" (tomorrow)";
        dopts+='<option value="'+label+'" data-offset="'+i+'">'+label+'</option>'; }
      dsel.innerHTML=dopts;
    }
    var tsel=el("timeSelect");
    if(tsel){
      var allTimes=((S.booking&&S.booking.times)||[]), lead=(S.booking&&S.booking.minLeadMinutes!=null)?S.booking.minLeadMinutes:60;
      var fill=function(isToday){ var av=allTimes; if(isToday){ var now=new Date(), cut=now.getHours()*60+now.getMinutes()+lead; av=allTimes.filter(function(t){var m=timeToMinutes(t);return m!=null&&m>=cut;}); }
        tsel.innerHTML = av.length? ('<option value="">Drop-off time</option>'+av.map(function(t){return '<option>'+esc(t)+'</option>';}).join("")) : '<option value="">No times left today — pick another date</option>'; };
      fill(false);
      if(dsel) dsel.addEventListener("change",function(){ var o=dsel.options[dsel.selectedIndex]; fill(o&&o.getAttribute("data-offset")==="0"); });
    }
    var qs=new URLSearchParams(location.search), preSvc=qs.get("service");
    if(preSvc&&sel){ sel.value=preSvc; var note=el("prefillNote"); if(note){ note.innerHTML='Booking <strong>'+esc(preSvc)+'</strong>. Add your pet\'s details below.'; note.style.display="block";
      setTimeout(function(){var f=el("bookForm"); if(f) f.scrollIntoView({behavior:"smooth",block:"center"});},150);} }
    wireForm();
  }
  function wireForm(){
    var form=el("bookForm"); if(!form) return;
    form.addEventListener("submit",function(e){
      e.preventDefault();
      var d={ owner:form.owner.value.trim(), phone:form.phone.value.trim(), email:form.email.value.trim(),
        pet:form.pet.value.trim(), type:form.type.value, breed:form.breed.value.trim(), size:form.size.value,
        service:form.service.value, date:form.date.value, time:form.time.value, notes:form.notes.value.trim() };
      if(!d.owner||!d.phone){ return; }
      var okView=function(){ showSuccess(form); };
      var endpoint=B.formEndpoint;
      if(endpoint){ var btn=form.querySelector("[type=submit]"); btn.disabled=true; btn.textContent="Sending…";
        fetch(endpoint,{method:"POST",headers:{"Accept":"application/json","Content-Type":"application/json"},body:JSON.stringify(d)})
        .then(function(r){ if(r.ok) okView(); else throw 0; }).catch(function(){ btn.disabled=false; btn.textContent="Request booking"; mailto(d); });
      } else { mailto(d); okView(); }
    });
  }
  function mailto(d){
    var subj="Grooming booking — "+(d.pet||d.owner||"");
    var body="Owner: "+d.owner+"\nPhone: "+d.phone+"\nEmail: "+d.email+"\n\nPet: "+d.pet+" ("+d.type+")\nBreed: "+d.breed+"\nSize: "+d.size+
      "\nService: "+d.service+"\nDate: "+d.date+"\nTime: "+d.time+"\nNotes: "+d.notes;
    window.location.href="mailto:"+B.email+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
  }
  function showSuccess(form){ var box=el("formSuccess"); if(!box) return; form.style.display="none"; box.classList.add("show"); }

  /* ---- lightbox ---- */
  function wireLightbox(){
    var photos=[].slice.call(document.querySelectorAll(".gphoto")); if(!photos.length) return;
    var lb=el("lightbox"); if(!lb) return; var imgEl=lb.querySelector("img");
    var srcs=(S.gallery||[]).map(function(g){return g.src;}); var cur=0;
    function show(i){ cur=(i+srcs.length)%srcs.length; imgEl.src=srcs[cur]; }
    photos.forEach(function(p){ p.addEventListener("click",function(){ show(+p.dataset.idx); lb.classList.add("open"); }); });
    lb.querySelector(".lightbox__close").addEventListener("click",function(){ lb.classList.remove("open"); });
    lb.querySelector(".prev").addEventListener("click",function(e){ e.stopPropagation(); show(cur-1); });
    lb.querySelector(".next").addEventListener("click",function(e){ e.stopPropagation(); show(cur+1); });
    lb.addEventListener("click",function(e){ if(e.target===lb) lb.classList.remove("open"); });
    document.addEventListener("keydown",function(e){ if(!lb.classList.contains("open"))return; if(e.key==="Escape")lb.classList.remove("open"); if(e.key==="ArrowLeft")show(cur-1); if(e.key==="ArrowRight")show(cur+1); });
  }
  function wireReveal(){
    var els=document.querySelectorAll(".reveal:not(.in)");
    if(!("IntersectionObserver" in window)){ els.forEach(function(e){e.classList.add("in");}); return; }
    var io=new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }); },{threshold:.12,rootMargin:"0px 0px -40px 0px"});
    els.forEach(function(e){ io.observe(e); });
  }

  if(page==="home") document.title=B.name+" — "+B.type+" in "+((B.address||"").split(",")[1]||"").trim();
  buildHeader(); buildFooter();
  if(page==="home") renderHome();
  if(page==="services") renderServices();
  if(page==="gallery") renderGallery();
  if(page==="about") renderAbout();
  if(page==="contact") renderContact();
  wireLightbox(); wireReveal();
})();

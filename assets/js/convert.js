/* Clean Cleaners NYC conversion helpers: Google stars + monthly savings banner */
(function(){
  var GMAP='https://www.google.com/maps/search/?api=1&query=CLEAN+CLEANERS+NYC+LLC+2171+68th+St+Brooklyn+NY+11204';
  var css='.cc-stars{display:inline-flex;align-self:flex-start;width:fit-content;align-items:center;gap:8px;margin-top:12px;padding:8px 14px;border-radius:999px;background:#fff;border:1.5px solid #D6E2F2;color:#1B2140;font:700 14px/1.2 Manrope,system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(42,52,97,.08)}'+
  '.cc-stars .s{color:#F5B400;letter-spacing:1px;font-size:16px}.cc-stars .g{font-weight:800;color:#2A3461}.cc-stars:hover{border-color:#2DA8DD}'+
  '.cc-proof{display:flex;flex-wrap:wrap;gap:10px;align-self:flex-start;margin-top:12px}.cc-proof .cc-stars{margin-top:0}.cc-tt .tl{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:6px;background:#009FD9;color:#fff;font:900 13px/1 Montserrat,sans-serif}'+
  '.cc-month{margin:0 auto;max-width:1180px;padding:0 20px}.cc-month .in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;background:linear-gradient(120deg,#2A3461,#1E2A55);color:#fff;border-radius:22px;padding:22px 26px}'+
  '.cc-month b.t{font:800 clamp(18px,2.2vw,24px)/1.25 Montserrat,sans-serif}.cc-month .sv{display:inline-block;background:#2DA8DD;color:#fff;border-radius:999px;padding:4px 12px;font-weight:800;font-size:14px;margin-left:6px}'+
  '.cc-month p{margin:6px 0 0;color:#C9D2EA;font-size:15px}.cc-month a.btn{background:#fff;color:#2A3461;white-space:nowrap}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function track(n,p){try{if(window.gtag)window.gtag('event',n,p||{})}catch(e){}}
  var path=location.pathname;
  var priv=/(partner|portal|gift|creator|careers|policies|referral|refer-a-friend|realtor|dispatch)/.test(path);
  // 1) Google stars next to the main Book button
  if(!priv){
    var btns=document.querySelector('.hero .btns');
    if(btns&&!document.querySelector('.cc-proof')){
      var row=document.createElement('div');row.className='cc-proof';var a=document.createElement('a');a.className='cc-stars';a.href=GMAP;a.target='_blank';a.rel='noopener';a.innerHTML='<span class="s" aria-hidden="true">★★★★★</span><span class="g">5.0</span><span>20 Google reviews</span>';a.setAttribute('aria-label','Rated 5.0 out of 5 from 20 Google reviews');a.addEventListener('click',function(){track('google_stars_click')});var tt=document.createElement('a');tt.className='cc-stars cc-tt';tt.href='https://www.thumbtack.com/ny/brooklyn/house-cleaning/clean-cleaners-nyc-llc/service/513832679907409927';tt.target='_blank';tt.rel='noopener';tt.innerHTML='<span class="tl" aria-hidden="true">T</span><span class="g">Thumbtack 4.8</span><span class="s" aria-hidden="true">★★★★★</span><span>114 reviews · Hired 353 times</span>';tt.setAttribute('aria-label','Thumbtack: rated 4.8 from 114 reviews, hired 353 times');tt.addEventListener('click',function(){track('thumbtack_badge_click')});row.appendChild(a);row.appendChild(tt);btns.parentNode.insertBefore(row,btns.nextSibling);
    }
  }
  // 2) Monthly plan savings banner on deep cleaning pages
  if(/deep-cleaning|house-cleaning|^\/$|home-preview/.test(path)&&!priv&&!document.querySelector('.cc-month')){
    var up=path.split('/').filter(Boolean).length; var rel=up?Array(up+1).join('../'):'';
    if(/home-preview/.test(path)) rel='../';
    var sec=document.createElement('section');sec.className='section';sec.style.padding='28px 0';
    sec.innerHTML='<div class="cc-month"><div class="in"><div><b class="t">Keep it clean every month <span class="sv">from $169 + tax</span></b><p>Our monthly cleaning service: one cleaning a month on your schedule, starting at $169 + tax per cleaning. Starting price based on a 1 bedroom, 1 bathroom apartment.</p></div><a class="btn" href="'+rel+'recurring-cleaning/">See monthly plans</a></div></div>';
    sec.querySelector('a').addEventListener('click',function(){track('monthly_banner_click')});
    var anchor=document.querySelector('.dc-list');
    anchor=anchor?anchor.closest('section'):document.getElementById('cc-calc')||document.querySelector('main section');
    if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor.nextSibling);
  }
})();

/* Conversion tracking: Book, Call, Text and Email clicks */
(function(){
  function send(n,p){try{if(window.gtag)window.gtag('event',n,Object.assign({transport_type:'beacon',page_path:location.pathname},p||{}))}catch(e){}}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    var h=a.getAttribute('href')||'',label=(a.textContent||'').trim().slice(0,60);
    if(/zenbooker\.com|(^|\/)book\.html/.test(h))send('book_click',{link_text:label});
    else if(/^tel:/.test(h))send('call_click',{link_text:label});
    else if(/^sms:/.test(h))send('text_click',{link_text:label});
    else if(/^mailto:/.test(h))send('email_click',{link_text:label});
  },true);
})();

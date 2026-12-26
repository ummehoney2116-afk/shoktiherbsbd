const PRICE=350, REGULAR=500;
const P=[
['heart','হার্ট কিউর সিরাপ','✅',['হার্টকে সবল ও সক্রিয় রাখতে সহায়তা করে।','হার্টের স্বাভাবিক কার্যক্রম বজায় রাখতে সহায়ক।','হার্ট ব্লক, হার্ট অ্যাটাকের ঝুঁকি কমাতে সহায়ক।','বুক ধড়ফড়ানি, চিন চিন ব্যথা ও অস্বস্তি কমাতে সহায়ক।','কোলেস্টেরল দূর করে রক্তনালীকে পরিষ্কার রাখতে সহায়ক।','রক্তচাপ নিয়ন্ত্রণে সহায়ক। ইনশা-আল্লাহ্।']],
['liver','লিভার কিউর সিরাপ','✅',['লিভারকে সুস্থ ও কার্যকর রাখতে সাহায্য করে।' ,'লিভার সিরোসিস, ফ্যাটি লিভার, ও অন্যান্য লিভারজনিত সমস্যায় উপকারী।','শরীর থেকে টক্সিন ও অপ্রয়োজনীয় চর্বি বের করে দেয়।','হজমশক্তি বৃদ্ধি করে ও ক্ষুধামন্দা দূর করে।','শরীরকে ক্লান্তি, অবসাদ ও দুর্বলতা থেকে রক্ষা করে।','কোষ্ঠকাঠিন্য, পেট ফাঁপা ও পেটের ব্যথা কমায়। ইনশা-আল্লাহ্।']],
['urine','ইউরিন কিউর সিরাপ','✅',['কিডনি ও প্রস্রাব জনিত বিভিন্ন সমস্যায় উপকারী','প্রস্রাবে জ্বালা-পোড়া, ফোঁটা-ফোঁটা প্রস্রাব সমস্যায় সহায়ক।',' প্রস্রাব ক্লিয়ার না হওয়া সমস্যায় সহায়ক।','জন্ডিস নিরাময়ে কার্যকর ভূমিকা রাখবে। ইনশা-আল্লাহ্।']],
['gas','গ্যাস কিউর সিরাপ','✅',['আইবিএস, গ্যাস্ট্রিক ব্যাথা, আমাশয়, বদহজম, খাবারে অরুচি সমস্যায় পেটের সুস্বাস্থ্য রক্ষায় সহায়ক।','পেট ফাঁপা, গ্যাস ও বদহজম কমাতে সহায়ক।','ক্ষুধামন্দা ও হজমশক্তির দুর্বলতা কাটাতে উপকারী।',' আইবিএস (IBS) জনিত বারবার পাতলা পায়খানা, পেটে মোচড় ও অস্বস্তি কমাতে সহায়ক।','বায়ু নির্গমনের সাথে অনিচ্ছাকৃতভাবে মল বের হয়ে আসার সমস্যায় উপকারী।',' অন্ত্রের স্বাভাবিক কার্যক্রম বজায় রাখতে সাহায্য করে।',' দীর্ঘদিনের পেটের গোলযোগ নিয়ন্ত্রণে সহায়ক ভূমিকা রাখে।','পেটকে স্বাভাবিক ও আরামদায়ক রাখতে সহায়তা করে। ইনশা-আল্লাহ্।']],
['cough','কফ কিউর সিরাপ','✅',['খুশ খুশে কাশি ও বুকে কফ্ জমা নিরাময়ে সহায়ক।','তীব্র কাশি ও গলা ব্যথা নিরাময়ে সহায়ক।','কাশির সাথে কফ ও রক্ত আসার সমস্যা নিরাময়ে সহায়ক।','শ্বাষকষ্টের সমস্যা সমাধানে কার্যকরী ভূমিকা পালন করে।','শ্বসনতন্ত্রের প্রদাহ নিরাময়ে সহায়তা করে। ইনশা-আল্লাহ্।']],
['blood','ব্লাড কিউর সিরাপ','✅',['চুলকানি, খুজরী পাসরা, একজিমা, দাউদ, রক্তের এ্যালার্জি পরিশুদ্ধিতে সহায়ক।','রক্তদোষ ও রক্তের অস্বাভাবিকতা সংশোধনে সহায়ক।','মাথার ত্বকের বিভিন্ন সমস্যায় উপকার প্রদান করে।',' ত্বককে সুস্থ ও সতেজ রাখতে সহায়তা করে।','মৌসুমি পরিবর্তনের সময় শরীরের স্বাভাবিক সুস্থতা বজায় রাখতে সহায়ক। ইনশা-আল্লাহ্।']],
['leuco','লিকুরিয়া কিউর সিরাপ','✅',['মহিলাদের অতিরিক্ত সাদাস্রাব, অনিয়মিত ঋতুস্রাব ও প্রজনন স্বাস্থ্য বজায় রাখতে সহায়তা করে।','বন্ধ্যাত্বজনিত সমস্যার পরিচর্যায় সহায়ক।','পুরুষের আগে ও পরে ধাতু যাওয়ার সমস্যার পরিচর্যায় সহায়ক।','প্রস্রাবের সাথে ধাতু যাওয়ার সমস্যার পরিচর্যায় সহায়ক।','পুরুষের ধাতু ক্ষয় রোধে সহায়ক। ইনশা-আল্লাহ্।']],
['bleed','ব্লিডিং অফ সিরাপ','✅',['মাসিকের অতিরিক্ত রক্তস্রাবের সমস্যায় সহায়ক।',' শরীরের যেকোন অঙ্গ থেকে অস্বাভাবিক রক্তক্ষরণ নিয়ন্ত্রণে সহায়তা করতে পারে।','অভ্যন্তরীণ রক্তপাতজনিত সমস্যা ব্যবস্থাপনায় সহায়ক।','রক্তের স্বাভাবিক প্রবাহ ও ভারসাম্য বজায় রাখতে সাহায্য করে।','শরীরের রক্তজনিত অস্বস্তি কমাতে সহায়ক।','নিয়মিত ব্যবহারে আরামদায়ক অনুভূতি দিতে পারে। ইনশা-আল্লাহ্।']]
].map(([id,name,icon,points])=>({id,name,icon,points,img:`images/${id}.png`}));

const $=s=>document.querySelector(s);
const cart=()=>{try{return JSON.parse(localStorage.cart||'[]')}catch{return[]}};
const save=c=>{localStorage.cart=JSON.stringify(c);badge()};
function add(id,bottles){const c=cart(),x=c.find(i=>i.id===id);x?x.bottles+=bottles:c.push({id,bottles});save(c)}
function badge(){$('#count').textContent=cart().reduce((n,i)=>n+i.bottles,0)}
const pic=p=>p.img?`<img src="${p.img}" alt="${p.name}">`:'<div class="ph">ছবি পরে যোগ হবে</div>';
document.body.insertAdjacentHTML('afterbegin','<header><img src="images/logo.png" alt=""><b>Shokti Herbs BD</b><a href="index.html">হোম</a><a href="blog/index.html">ব্লগ</a><a href="https://www.facebook.com/shoktiherbsbd/">Facebook</a><a href="cart.html">🛒 কার্ট (<span id="count">0</span>)</a></header>');
document.body.insertAdjacentHTML('beforeend','<footer>ডেলিভারি: ঢাকা সিটির ভিতরে ৳৭০, সিটির বাইরে ৳৯০, ঢাকা জেলার বাইরে ৳১২০ · ক্যাশ অন ডেলিভারি · +8801812121212<details><summary>রিটার্ন নীতি</summary><ul type=bullet><li>পণ্য পাওয়ার ৩ দিনের মধ্যে জানাতে হবে।</li><li>ভুল বা ত্রুটিপূর্ণ পণ্যে রিপ্লেসমেন্ট বা রিফান্ড, এবং রিটার্ন কুরিয়ার চার্জ আমরা বহন করব। </li><li>পণ্য অব্যবহৃত ও অক্ষত, ট্যাগ, ইনভয়েস ও প্যাকেজিংসহ থাকতে হবে।</li><li>পার্সেল ডেলিভারি ম্যানের সামনে চেক করুন।</li><li>ব্যক্তিগত পছন্দ পরিবর্তনে রিটার্ন সীমিত বা বাতিলযোগ্য।</li><li>অর্ডার করে পণ্য রিসিভ না করলে ডেলিভারি চার্জ দিতে হবে।</li></ul></details></footer>');
badge();


// ===== header, footer, order bar, WhatsApp =====
const WA='https://wa.me/8801822522922', TEL='tel:+8801812121212', FB='https://www.facebook.com/shoktiherbsbd/';

$('header').innerHTML=`
<div class="top"><a href="${TEL}">📞 +8801812121212</a><a href="${FB}">Facebook</a></div>
<div class="mid"><img src="images/logo.png" alt=""><b>Shokti Herbs BD</b>
<form action="index.html"><input name="q" placeholder="পণ্য খুঁজুন..."><button aria-label="খুঁজুন">🔍</button></form>
<a href="${TEL}">📞 হটলাইন<br>+8801812121212</a>
<a class="cartbtn" href="cart.html">🛒 কার্ট (<span id="count">0</span>)</a></div>
<nav class="menu"><a href="index.html">হোম</a><a href="index.html#row">সব পণ্য</a><a href="product.html?id=liver"> হার্ট কিউর</a><a href="product.html?id=heart"> লিভার কিউর</a><a href="blog/index.html">ব্লগ</a></nav>`;
badge();

const policy=$('footer details');
$('footer').innerHTML=`<div class="cols">
<div><h3>Shokti Herbs BD</h3><p>ইউনানী ও ভেষজ পণ্য। <br>সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।</p></div>
<div><h3>পণ্য</h3>${P.map(p=>`<a href="product.html?id=${p.id}">${p.name}</a>`).join('')}</div>
<div><h3>যোগাযোগ</h3><a href="${TEL}">📞 +8801812121212</a><a class="fwa" href="${WA}">WhatsApp</a><a class="fb" href="${FB}">Facebook পেজ</a></div>
</div>`;
if(policy) $('footer').append(policy);

document.body.insertAdjacentHTML('beforeend',`<a class="float" href="${WA}" target="_blank" aria-label="WhatsApp"><img src="images/whatsapp.png" alt="" onerror="this.replaceWith('💬')"></a>`);

if($('#m')){
  const item=P.find(x=>x.id===new URLSearchParams(location.search).get('id'))||P[0];
  document.body.classList.add('hasbar');
  document.body.insertAdjacentHTML('beforeend',`<div class="bar">${item.img?`<img src="${item.img}" alt="">`:''}<span>${item.name}<br><b>৳${PRICE}</b></span>
  <button aria-label="কার্টে যোগ করুন" onclick="document.querySelector('#add').click()">🛒</button>
  <button class="red" onclick="document.querySelector('#buy').click()">অর্ডার করুন</button></div>`);
}

document.addEventListener('DOMContentLoaded',()=>{
  const q=new URLSearchParams(location.search).get('q');
  if(q) document.querySelectorAll('#row .card').forEach(c=>c.hidden=!c.textContent.includes(q));
});

// ===== update 2 =====
const FBICON='<svg width="28" height="28" viewBox="0 0 24 24" style="vertical-align:middle"><circle cx="12" cy="12" r="12" fill="#1877f2"/><path fill="#fff" d="M13.5 24v-9h3l.5-3.5h-3.5V9.3c0-1 .3-1.8 1.8-1.8H17V4.400c-.3 0-1.4-.1-2.600-.1-2.600 0-4.400 1.600-4.400 4.500v2.700H7V15h3v9z"/></svg>';

document.addEventListener('DOMContentLoaded',()=>{

  // menu
  const menu=$('.menu');
  if(menu) menu.innerHTML='<a href="index.html">হোম</a><a href="index.html#row">সব পণ্য</a><a href="product.html?id=heart">হার্ট কিউর</a><a href="product.html?id=liver">লিভার কিউর</a><a href="blog/index.html">ব্লগ</a>';

    // footer
  const col=$('footer .cols>div'), d=$('footer details');
  if(col&&d){
    col.innerHTML='<h3>Shokti Herbs BD</h3><p>ইউনানী ও ভেষজ পণ্য।<br>সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।</p><p><p>ডেলিভারি চার্জ:<br>ঢাকা সিটির ভিতরে ৳৭০<br>ঢাকা সিটির বাইরে ৳৯০<br>ঢাকা জেলার বাইরে ৳১২০</p>';
    col.insertAdjacentHTML('afterend',`<div><h2>রিটার্ন নীতি</h2>${d.querySelector('ul').outerHTML}</div>`);
    d.remove();
  }

  // Facebook logo
  document.querySelectorAll('a[href*="facebook.com"]').forEach(a=>{a.innerHTML=FBICON;a.setAttribute('aria-label','Facebook')});

  // home: 4 ta kore, chobi te click
  const row=$('#row');
  if(row){
    document.querySelectorAll('main>button').forEach(b=>b.remove());
    row.querySelectorAll('.card').forEach(c=>{
      const pic=c.querySelector('img,.ph');
      pic.onclick=()=>location.href=c.querySelector('a').href;
    });
  }

  // product: option onujayi dam
  const m=$('#m');
  if(m){
    const update=()=>{
      const n=size*qty;
      m.querySelector('section>span').textContent=(450*n).toLocaleString('bn-BD',{useGrouping:false})+' ml';
      m.querySelector('.box').innerHTML=`⚡ বিশেষ অফার মূল্য<br><big>৳${PRICE*n}</big> <s>৳${REGULAR*n}</s> <em>🔥 ৩০% ছাড়</em> ৳${(REGULAR-PRICE)*n} সাশ্রয়!`;
      const bar=$('.bar span b');
      if(bar) bar.textContent='৳'+PRICE*n;
    };
    m.addEventListener('click',update);
    update();
  }
});
/*footer WhatsApp logo*/
document.addEventListener('DOMContentLoaded',()=>{
  const w=$('footer a.fwa');
  if(w) w.innerHTML='<img src="images/whatsapp.png" alt="">WhatsApp';
});
// offer box ar chobi eki line e
function alignPic(){
  const box=$('#m .box'), pic=$('#m aside');
  if(!box||!pic) return;
  pic.style.marginTop='0px';
  if(pic.offsetLeft>=box.offsetLeft+box.offsetWidth){
    pic.style.marginTop=(box.getBoundingClientRect().top-pic.getBoundingClientRect().top)+'px';
  }
}
window.addEventListener('load',alignPic);
window.addEventListener('resize',alignPic);
// footer e fb logo'r pashe lekha
document.addEventListener('DOMContentLoaded',()=>{
  const a=$('footer a[href*="facebook.com"]');
  if(!a) return;
  a.classList.add('fb');
  a.innerHTML=FBICON+' Facebook';
});
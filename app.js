
const B=[
{n:'Lugogo',t:'China Town Store, Lugogo Mall',loc:'Lugogo Mall, Lugogo By-Pass, Nakawa, Kampala',tel:'0759 878 110',tel2:'+256 414 576 295',close:'9:00 pm',q:'China Town Store Lugogo Mall Kampala',lat:0.3269,lng:32.6044,note:'Our first store, opened in 2024.'},
{n:'Akamwesi',t:'China Town, Akamwesi Shopping Mall',loc:'Akamwesi Mall, Kyebando, Gayaza Road, Kampala',close:'9:00 pm',q:'China Town Akamwesi Shopping Mall Kyebando Kampala',lat:0.3797,lng:32.5911,note:'Opened in April 2025 on the Kampala to Gayaza road.'},
{n:'Freedom City',t:'China Town, Freedom City Mall',loc:'Freedom City Mall, Entebbe Road, Kampala',tel:'041 4341168',close:'10:00 pm',q:'China Town Freedom City Mall Entebbe Road Kampala',lat:0.2503,lng:32.5370,note:'Opened in November 2025 along the Entebbe highway.'},
{n:'Kabalagala',t:'China Town, Kabalagala',loc:'Kabalagala, Makindye Division, Kampala',q:'China Town Kabalagala Kampala',lat:0.2969,lng:32.5944,soon:1,note:'Opening soon. Check back for the date.'}
];
/* Add emails and social links here, for example: emails:['hello@example.com'], social:[['Facebook','https://facebook.com/...']] */
const C={wa:'256759878110',main:'0759 878 110',emails:[],social:[]};
const $=s=>document.querySelector(s);
const P=[['index.html','Home'],['locations.html','Locations'],['feedback.html','Feedback'],['contact.html','Contact']];
function shell(cur){
document.body.insertAdjacentHTML('afterbegin',`<header><a class="brand" href="index.html"><svg viewBox="0 0 100 100" fill="none" stroke="#c8242b" stroke-width="7" aria-hidden="true"><path d="M50 5 92 47 78 61M50 95 8 53 22 39"/><path d="M50 28 72 50 50 72 28 50Z"/></svg>China town</a><nav>${P.map(p=>`<a class="keep ${p[0]==cur?'on':''}" href="${p[0]}">${p[1]}</a>`).join('')}</nav><button class="icon" id="theme" aria-label="Change theme">🌙</button></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><p>© China town Uganda · Call <a href="tel:+256759878110">${C.main}</a></p></footer>`);
const set=x=>{document.documentElement.dataset.theme=x;$('#theme').textContent=x=='dark'?'☀️':'🌙';try{localStorage.setItem('ct_theme',x)}catch{}};
set((()=>{try{return localStorage.getItem('ct_theme')}catch{}})()||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#theme').onclick=()=>set(document.documentElement.dataset.theme=='dark'?'light':'dark');}
const dir=b=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(b.q);
const tel=b=>b.tel&&'tel:+256'+b.tel.replace(/\D/g,'').replace(/^0/,'');
function km(a,b,c,d){const r=x=>x*Math.PI/180,h=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 12742*Math.asin(Math.sqrt(h))}
function nearest(cb,err){if(!navigator.geolocation)return err('Your browser cannot share location.');
navigator.geolocation.getCurrentPosition(p=>{const l=B.map((b,i)=>({i,d:km(p.coords.latitude,p.coords.longitude,b.lat,b.lng)})).sort((x,y)=>x.d-y.d);cb(l)},()=>err('We could not get your location. Allow location access or pick a branch yourself.'),{timeout:10000})}

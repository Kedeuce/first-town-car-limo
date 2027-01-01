(function(){
const FONTS=['Playfair Display','Jost','Inter','Montserrat','Poppins','Lora','Merriweather','Cormorant Garamond','EB Garamond','Cinzel','Marcellus','Italiana','Bodoni Moda','Libre Baskerville','Crimson Pro','Spectral','Fraunces','DM Serif Display','DM Sans','Work Sans','Nunito Sans','Raleway','Oswald','Bebas Neue','Anton','Archivo','Manrope','Outfit','Plus Jakarta Sans','Karla','Rubik','Quicksand','Josefin Sans','Dancing Script','Great Vibes','Parisienne','Cinzel Decorative','Playfair Display SC','Cormorant','Cormorant SC','Libre Caslon Text','Libre Caslon Display','Cardo','Prata','Abril Fatface','Yeseva One','DM Serif Text','Zilla Slab','Bitter','Arvo','Josefin Slab','Alfa Slab One','Rokkitt','Crete Round','Patua One','Vidaloka','Old Standard TT','Alice','Gilda Display','Forum','Tenor Sans','Judson','Poiret One','Limelight','Lato','Open Sans','Roboto','Source Sans 3','Noto Sans','PT Sans','Ubuntu','Fira Sans','Barlow','Barlow Condensed','Archivo Narrow','Heebo','Cabin','Dosis','Exo 2','Titillium Web','Yanone Kaffeesatz','Abel','Comfortaa','Lexend','Sora','Space Grotesk','Chivo','Overpass','Public Sans','Figtree','Instrument Sans','Hanken Grotesk','Albert Sans','Epilogue','Allura','Alex Brush','Pinyon Script','Tangerine','Sacramento','Herr Von Muellerhoff','Petit Formal Script','Italianno','Arizonia','Rouge Script','Euphoria Script','Oleo Script','Lobster','Pacifico','Satisfy','Caveat','Kalam','Amatic SC','Courgette','Kaushan Script','Yellowtail','Berkshire Swash','Grand Hotel','Unica One','Julius Sans One','Syncopate','Michroma','Audiowide','Rajdhani','Teko','Saira Condensed','Pathway Gothic One','Special Elite','Pirata One','Monoton','Bungee','Titan One','Russo One','Carter One','Space Mono','IBM Plex Mono','DM Mono'];
const DEF={headingFont:'Playfair Display',bodyFont:'Jost',gold:'#c6a15b',gold2:'#e8cf9a',cream:'#f7f1e6',ink:'#141210',headerBg:'#0a0908',heroH:100,sectionPad:120,cardPad:38,cardRadius:4,pageW:1180,brandSize:23,brandSubSize:9,brandSpacing:1,brandSubSpacing:26,brandLH:108,brandGap:12,brandLayout:'row',brandTextShow:true,callSize:12,heroTitleSize:88,heroTitleLH:100,eyebrowSize:11,eyebrowSpacing:42,headerPadY:10,headerPadX:4,headerOpacity:94,headerGap:18,headerJustify:'space-between',heroPadTop:150,headerHeight:0,headerRadius:0,headerBorderW:0,headerBorderColor:'#c6a15b',headerBlur:14,headerShadow:47,headerAlign:'center',brandBoxW:0,brandMaxVw10:64,brandC1:'#f7f1e6',brandC2:'#e8cf9a',brandC3:'#c6a15b',brandSubColor:'#e8cf9a',callPadX:18,callPadY:9,callGap:6,callRadius:2,callBorderW:1,callLayout:'column',callLabelShow:'show',callBg:'#1c150b',callText:'#e8cf9a',callBorderColor:'#c6a15b',callBoxOpacity:85,navSize:12,navSpacing:28,navGap:0,navColor:'#f7f1e6',logoHeaderH:0,logoFit:'contain',
phone:'(720) 364-2002',email:'abmlimos@gmail.com',priceAirport:95,priceHourly:85,priceWedding:395,heroImage:'/hero.jpg',fleet1Image:'/fleet1.jpg',fleet2Image:'/fleet2.jpg',fleet3Image:'/fleet3.jpg',logoImage:'/logo-ftc.png',texts:{},
extraPics:[],
logoCfg:{showHeader:true,showHero:true,headerSize:160,headerX:0,headerY:0,heroSize:420,heroX:0,heroY:0},
topCfg:{},topWritingElegantV1:false,topHeroGapV1:false,
imgCfg:{hero:{fit:'contain',zoom:100,x:0,y:0,boxW:100,boxH:100,opacity:100},fleet1:{fit:'contain',zoom:100,x:0,y:0,boxW:100,boxH:210,opacity:100},fleet2:{fit:'contain',zoom:100,x:0,y:0,boxW:100,boxH:210,opacity:100},fleet3:{fit:'contain',zoom:100,x:0,y:0,boxW:100,boxH:210,opacity:100}}};
let S=JSON.parse(JSON.stringify(DEF)),pin='',pinSet=false,fontsLoaded=false;
const $=id=>document.getElementById(id);
const _fontsLoaded=new Set();
function loadFonts(list){const want=[...new Set((list||[]).filter(Boolean))].filter(f=>!_fontsLoaded.has(f));
want.forEach(f=>_fontsLoaded.add(f));
for(let i=0;i<want.length;i+=20){const fams=want.slice(i,i+20).map(f=>'family='+encodeURIComponent(f).replace(/%20/g,'+')+':wght@300;400;500;600;700').join('&');
const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+fams+'&display=swap';document.head.appendChild(l);}}
const CFGDEF=JSON.parse(JSON.stringify(DEF.imgCfg));
function cfg(k){S.imgCfg=S.imgCfg||{};const c={...CFGDEF[k],...(S.imgCfg[k]||{})};
c.fit=c.fit==='cover'?'cover':'contain';
const cl=(v,a,b,d)=>{v=Number(v);return isFinite(v)?Math.min(b,Math.max(a,v)):d;};
c.zoom=cl(c.zoom,40,300,100);c.x=cl(c.x,-120,120,0);c.y=cl(c.y,-120,120,0);c.boxW=cl(c.boxW,40,100,100);
c.boxH=k==='hero'?cl(c.boxH,30,100,100):cl(c.boxH,100,520,210);c.opacity=cl(c.opacity,0,100,100);S.imgCfg[k]=c;return c;}
const LOGODEF=JSON.parse(JSON.stringify(DEF.logoCfg));
function logoCfg(){S.logoCfg={...LOGODEF,...(S.logoCfg||{})};const c=S.logoCfg;
const cl=(v,a,b,d)=>{v=Number(v);return isFinite(v)?Math.min(b,Math.max(a,v)):d;};
c.showHeader=c.showHeader!==false;c.showHero=c.showHero!==false;
c.headerSize=cl(c.headerSize,8,4000,64);c.headerX=cl(c.headerX,-900,900,0);c.headerY=cl(c.headerY,-500,600,0);
c.heroSize=cl(c.heroSize,8,4000,190);c.heroX=cl(c.heroX,-900,900,0);c.heroY=cl(c.heroY,-600,700,0);
return c;}
const TOPELS=[['logoHeader','Header logo'],['brand','① First Town Car'],['brandEm','② / ABM Limo'],['brandSub','③ Header small line'],['nav','Menu links'],['call','Call button'],['logoHero','Hero logo'],['heroImage','Header photo'],['eyebrow','④ Hero small line'],['heroTitle1','⑤ Heading line 1'],['heroTitle2','⑥ Heading line 2'],['heroSub','⑦ Hero paragraph'],['heroBtns','Hero buttons'],['heroMeta','Hero numbers']];
const TOPEDIT={brand:'brand',brandEm:'brandEm',brandSub:'brandSub',eyebrow:'eyebrow',heroTitle1:'heroTitle1',heroTitle2:'heroTitle2',heroSub:'heroSub',
footerBrandName:'footerBrandName',footerBrandEm:'footerBrandEm',footerAddress:'address',footerHours:'footerHours',footerTagline:'footerTagline',
footerNavServices:'footerNavServices',footerNavAirport:'footerNavAirport',footerNavWeddings:'footerNavWeddings',footerNavFleet:'footerNavFleet',footerNavPricing:'footerNavPricing',footerNavFaq:'footerNavFaq',footerNavBook:'footerNavBook'};
const ORIGINAL_TOP=new Set(TOPELS.map(e=>e[0]));
const PART_LABELS={};TOPELS.forEach(([k,l])=>PART_LABELS[k]=l);
const BOTTOMELS=[['footerBox','Bottom / footer box'],['footerBrand','Bottom company name'],['footerBrandName','Bottom name — First Town Car'],['footerBrandEm','Bottom name — / ABM Limo'],['footerAddress','Bottom address'],['footerContact','Bottom phone + email'],['footerPhone','Bottom phone number'],['footerEmail','Bottom email'],['footerHours','Bottom hours writing'],['footerNav','Bottom menu links'],['footerTagline','Bottom tagline writing']];
BOTTOMELS.forEach(([k,l])=>PART_LABELS[k]=l);
/* Jones 2026-12-27: control/change/delete ANY part, bottom writings included.
   Tag every meaningful page part with the same part system the top uses:
   tap selects it, red ✕ deletes it, Settings edits words/size/move/font/color.
   Keys come from the original HTML text/order, so they stay stable on reload. */
function tagPageParts(){
const used=new Set();document.querySelectorAll('[data-top]').forEach(el=>used.add(el.dataset.top));
const slug=t=>String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,34)||'part';
const counts={};
const labelFor=el=>{const t=(el.textContent||'').replace(/\s+/g,' ').trim();
const kind=el.matches('section')?'Section':el.matches('article')?'Box':el.matches('.card')?'Card':el.matches('details')?'Question box':el.matches('form')?'Booking form':el.matches('label')?'Form field':el.matches('h2,h3')?'Heading':el.matches('summary')?'Question':el.matches('a')?'Link':el.matches('button')?'Button':'Writing';
return kind+(t?' — '+t.slice(0,42):'');};
const register=(el,key,label)=>{if(!key)return;
if(!el.dataset.top)el.dataset.top=key;
if(ORIGINAL_TOP.has(el.dataset.top))el.classList.add('dragPart');
if(el.matches('span,em,small,a'))el.classList.add('partInline');
PART_LABELS[el.dataset.top]=label||el.dataset.partLabel||PART_LABELS[el.dataset.top]||labelFor(el);
const leafText=el.matches('h2,h3,p,summary,.kicker,.from,.note,.sub,.icon,a,span,em,small')&&
![...el.children].some(c=>c.tagName!=='BR');
if(!el.dataset.edit&&leafText&&!el.matches('a[href^="tel:"],a[href^="mailto:"]')&&!el.querySelector('[data-price]')){
el.dataset.edit=el.dataset.top;}
if(el.dataset.edit)TOPEDIT[el.dataset.top]=el.dataset.edit;};
/* Existing editable writings below the top become full parts too. */
document.querySelectorAll('[data-edit]').forEach(el=>register(el,el.dataset.top||el.dataset.edit,el.dataset.partLabel));
const sel='main section,main article,main .card,main details,main form,main form label,main h2,main h3,main p,main summary,main .kicker,main .rule,main .icon,main .from,main .price,main .note,main .sub,main .grid,main .localGrid,main .faqWrap,main .bookWrap,main a,#estimateBox,main button[type="submit"],footer .fbrand,footer nav';
document.querySelectorAll(sel).forEach(el=>{
if(el.dataset.top){register(el,el.dataset.top,el.dataset.partLabel);return;}
const sec=el.closest('section');const area=sec?(sec.id||'section'):(el.closest('footer')?'footer':'page');
const base='part-'+slug(area)+'-'+slug(el.tagName+'-'+(el.className||'')+'-'+(el.textContent||'').slice(0,28));
counts[base]=(counts[base]||0)+1;let key=base+(counts[base]>1?'-'+counts[base]:'');
while(used.has(key)){counts[base]++;key=base+'-'+counts[base];}
used.add(key);register(el,key);});
document.querySelectorAll('[data-top]').forEach(el=>register(el,el.dataset.top,el.dataset.partLabel));}
tagPageParts();
/* Direct-drag CSS injected here too so it ships even if index.html is
   served from a cached deployment file. */
(function(){const st=document.createElement('style');st.textContent=
'body.adminOn:not(.previewOn) [data-top]:not(:has([data-top])),body.adminOn:not(.previewOn) .fleetimg.hasImg,body.adminOn:not(.previewOn) .heroImg,body.adminOn:not(.previewOn) .siteLogo.hasLogo{touch-action:none!important;cursor:grab}'+
'body.adminOn:not(.previewOn) [data-top]:has([data-top]){touch-action:pan-y!important}'+
'#topHandles .th{width:22px;height:22px;margin:-11px 0 0 -11px;font-size:11px}'+
'body.draggingPart #topHandles,body.draggingPart #topDelBtn{display:none!important}'+
/* Hero pic drag (Jones 2026-12-27): heroImg had pointer-events:none until
   selected, so it could never be grabbed. In edit mode the pic itself
   takes the touch; writings above it still drag themselves, and the
   heading box/sky let touches through to the pic. */
'body.adminOn:not(.previewOn) .heroImg{pointer-events:auto!important}'+
'body.adminOn:not(.previewOn) .hero h1,body.adminOn:not(.previewOn) .hero .sky{pointer-events:none!important}'+
'body.adminOn:not(.previewOn) .hero h1 [data-top]{pointer-events:auto!important}';
document.head.appendChild(st);})();
const TOPDEF={show:true,x:0,y:0,scale:100,spacing:null,lh:null,opacity:100,align:'',font:'',color:'',weight:'',boxW:0,boxH:0,wrap:'wrap',z:0};
let snapOn=true;const topUndo=[];
function topCfg(k){S.topCfg=S.topCfg||{};const raw=S.topCfg[k]||{};const c={...TOPDEF,...raw};
const cl=(v,a,b,d)=>{v=Number(v);return isFinite(v)?Math.min(b,Math.max(a,v)):d;};
c.show=c.show!==false;c.x=cl(c.x,-1400,1400,0);c.y=cl(c.y,-900,900,0);c.scale=cl(c.scale,20,400,100);
c.opacity=cl(c.opacity,0,100,k==='heroImage'&&raw.opacity==null?45:100);
c.z=raw.z==null?Math.max(1,TOPELS.findIndex(e=>e[0]===k)+2):cl(c.z,0,99,2);
if(c.spacing!=null)c.spacing=cl(c.spacing,-10,100,0);if(c.lh!=null)c.lh=cl(c.lh,70,220,120);
if(!['','left','center','right'].includes(c.align))c.align='';
c.boxW=cl(c.boxW,0,1400,0);c.boxH=cl(c.boxH,0,700,0);
if(!['wrap','nowrap','breaks','balance'].includes(c.wrap))c.wrap='wrap';S.topCfg[k]=c;return c;}
const PHONE_RE=/\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}(?:\s*\/\s*\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4})*/;
function rewritePhoneLinks(root){
const p=window.__ftcPhone;if(!p||!root.querySelectorAll)return;
root.querySelectorAll('a[href^="tel:"],a[href^="sms:"]').forEach(a=>{
if(a.classList.contains('callNum'))return;
const isSms=a.getAttribute('href').startsWith('sms:');
const want=(isSms?'sms:':'tel:')+p.tel+(isSms?(a.getAttribute('href').includes('?')?'?'+a.getAttribute('href').split('?').slice(1).join('?'):''):'');
if(a.getAttribute('href')!==want)a.href=want;
if(a.classList.contains('call')||a.closest('.hero'))return;
if(!a.dataset.phoneTpl&&PHONE_RE.test(a.textContent))
a.dataset.phoneTpl=a.textContent.replace(PHONE_RE,'%%PHONE%%');
if(a.dataset.phoneTpl){const t=a.dataset.phoneTpl.replace('%%PHONE%%',p.display);
if(a.textContent!==t)a.textContent=t;}});}
/* Booking/agent messages add call links later — rewrite those too. */
new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{
if(n.nodeType===1)rewritePhoneLinks(n.parentNode||document);}));})
.observe(document.body,{childList:true,subtree:true});
function apply(){
const r=document.documentElement.style;
r.setProperty('--headingFont',"'"+S.headingFont+"'");r.setProperty('--bodyFont',"'"+S.bodyFont+"'");
r.setProperty('--gold',S.gold);r.setProperty('--gold2',S.gold2);r.setProperty('--cream',S.cream);
r.setProperty('--ink',S.ink);r.setProperty('--headerBg',S.headerBg);
r.setProperty('--heroH',S.heroH);r.setProperty('--sectionPad',S.sectionPad);
r.setProperty('--cardPad',S.cardPad);r.setProperty('--cardRadius',S.cardRadius);r.setProperty('--pageW',S.pageW);
const _cl=(v,a,b,d)=>{v=Number(v);return isFinite(v)?Math.min(b,Math.max(a,v)):d;};
S.brandSize=_cl(S.brandSize,8,140,23);S.brandSubSize=_cl(S.brandSubSize,6,70,9);S.brandSpacing=_cl(S.brandSpacing,-10,100,1);
S.brandSubSpacing=_cl(S.brandSubSpacing,-10,160,26);S.brandLH=_cl(S.brandLH,60,260,108);S.brandGap=_cl(S.brandGap,0,240,14);
S.callSize=_cl(S.callSize,8,56,12);S.heroTitleSize=_cl(S.heroTitleSize,34,150,104);S.heroTitleLH=_cl(S.heroTitleLH,85,160,102);
S.eyebrowSize=_cl(S.eyebrowSize,8,22,11);S.eyebrowSpacing=_cl(S.eyebrowSpacing,0,90,50);
[['--brandSize',S.brandSize],['--brandSubSize',S.brandSubSize],['--brandSpacing',S.brandSpacing],['--brandSubSpacing',S.brandSubSpacing],['--brandLH',S.brandLH],['--brandGap',S.brandGap],['--callSize',S.callSize],['--heroTitleSize',S.heroTitleSize],['--heroTitleLH',S.heroTitleLH],['--eyebrowSize',S.eyebrowSize],['--eyebrowSpacing',S.eyebrowSpacing]].forEach(([k,v])=>r.setProperty(k,v));
{const bw=document.querySelector('.brandWrap'),bt=document.querySelector('.brand');
if(bw){bw.style.flexDirection=S.brandLayout==='column'?'column':'row';bw.style.alignItems=S.brandLayout==='column'?'flex-start':'center';}
if(bt)bt.style.display=S.brandTextShow===false?'none':'';}
document.querySelectorAll('[data-edit]').forEach(el=>{const v=S.texts[el.dataset.edit];if(v!=null&&v!=='')el.textContent=v;});
const prices={airport:S.priceAirport,hourly:S.priceHourly,wedding:S.priceWedding};
document.querySelectorAll('[data-price]').forEach(el=>el.textContent='$'+prices[el.dataset.price]);
if(typeof RATES!=='undefined'){RATES={'Airport Transfer':+S.priceAirport,'Corporate':+S.priceHourly,'Wedding':+S.priceWedding,'Event / Night Out':+S.priceHourly,'Hourly Charter':+S.priceHourly,'Other':+S.priceAirport};
if(typeof updEst==='function')updEst();}
/* Phone may hold two numbers: "(720) 364-2002 / (720) 000-0000".
   Both display separated; each call number dials itself. */
const phoneRaw=String(S.phone||'').trim()||DEF.phone;
const phoneNums=phoneRaw.match(/\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/g)||[phoneRaw];
const phoneDisplay=phoneNums.join(' / ');
const telFor=n=>{const d=String(n).replace(/\D/g,'');return d.length===11&&d[0]==='1'?'+'+d:d.length===10?'+1'+d:'+'+d;};
const tel=telFor(phoneNums[0]);
window.__ftcPhone={display:phoneDisplay,numbers:phoneNums,tel};
rewritePhoneLinks(document);
/* Elegant separated numbers: small CALL label, each number its own link. */
const callLinks=phoneNums.map(n=>'<a class="callNum" href="tel:'+telFor(n)+'">'+n+'</a>').join('');
document.querySelectorAll('header .call,.hero .btns .ghost').forEach(a=>{
const html='<span class="callLabel">Call</span><span class="callNums">'+callLinks+'</span>';
if(a.innerHTML!==html)a.innerHTML=html;});
document.querySelectorAll('.stickyCall').forEach(a=>{if(a.innerHTML!==callLinks)a.innerHTML=callLinks;});
const ah=document.querySelector('#agentHead small');if(ah)ah.textContent='Open 24/7 · '+phoneDisplay;
document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{if(a.textContent.includes('@'))a.textContent=S.email;});
{const hd=document.querySelector('header');if(hd){const _c=(v,a,b,d)=>{v=Number(v);return isFinite(v)?Math.min(b,Math.max(a,v)):d;};
S.headerPadY=_c(S.headerPadY,0,200,10);S.headerPadX=_c(S.headerPadX,0,20,4);S.headerOpacity=_c(S.headerOpacity,0,100,94);S.headerGap=_c(S.headerGap,0,240,18);S.heroPadTop=_c(S.heroPadTop,0,700,150);
S.headerHeight=_c(S.headerHeight,0,520,0);S.headerRadius=_c(S.headerRadius,0,120,0);S.headerBorderW=_c(S.headerBorderW,0,16,0);S.headerBlur=_c(S.headerBlur,0,50,14);S.headerShadow=_c(S.headerShadow,0,100,47);
S.brandBoxW=_c(S.brandBoxW,0,1600,0);S.brandMaxVw10=_c(S.brandMaxVw10,20,220,64);
S.callBoxOpacity=_c(S.callBoxOpacity,0,100,85);S.callPadX=_c(S.callPadX,0,100,18);S.callPadY=_c(S.callPadY,0,80,9);S.callGap=_c(S.callGap,0,80,6);S.callRadius=_c(S.callRadius,0,100,2);S.callBorderW=_c(S.callBorderW,0,16,1);
S.navSize=_c(S.navSize,8,48,12);S.navSpacing=_c(S.navSpacing,-10,140,28);S.navGap=_c(S.navGap,0,120,0);S.logoHeaderH=_c(S.logoHeaderH,0,900,0);
[['--headerHeight',S.headerHeight+'px'],['--headerRadius',S.headerRadius+'px'],['--headerBorderW',S.headerBorderW+'px'],['--headerBorderColor',S.headerBorderColor||'#c6a15b'],['--headerBlur',S.headerBlur+'px'],['--headerShadow',S.headerShadow/100],['--brandMaxVw',(S.brandMaxVw10/10)+'vw'],['--brandC1',S.brandC1||'#f7f1e6'],['--brandC2',S.brandC2||'#e8cf9a'],['--brandC3',S.brandC3||'#c6a15b'],['--brandSubColor',S.brandSubColor||'#e8cf9a'],['--callPadX',S.callPadX+'px'],['--callPadY',S.callPadY+'px'],['--callGap',S.callGap+'px'],['--callRadius',S.callRadius+'px'],['--callBorderW',S.callBorderW+'px'],['--callBgA',(()=>{const hx=String(S.callBg||'#1c150b').replace('#','');const n=parseInt(hx.length===3?hx.split('').map(c=>c+c).join(''):hx,16);const c=isFinite(n)?[(n>>16)&255,(n>>8)&255,n&255]:[28,21,11];return 'rgba('+c[0]+','+c[1]+','+c[2]+','+(S.callBoxOpacity/100)+')';})()],['--callBgB','rgba(10,9,8,'+(S.callBoxOpacity/100)+')'],['--callText',S.callText||'#e8cf9a'],['--callBorderA',(()=>{const hx=String(S.callBorderColor||'#c6a15b').replace('#','');const n=parseInt(hx.length===3?hx.split('').map(c=>c+c).join(''):hx,16);const c=isFinite(n)?[(n>>16)&255,(n>>8)&255,n&255]:[198,161,91];return 'rgba('+c[0]+','+c[1]+','+c[2]+','+(0.6*S.callBoxOpacity/100)+')';})()],['--navSize',S.navSize+'px'],['--navSpacing',(S.navSpacing/100)+'em'],['--navGap',S.navGap+'px'],['--navColor',S.navColor||'#f7f1e6']].forEach(([k,v])=>r.setProperty(k,v));
hd.style.minHeight=S.headerHeight?S.headerHeight+'px':'';hd.style.alignItems=['flex-start','center','flex-end','stretch'].includes(S.headerAlign)?S.headerAlign:'center';
const _bw=document.querySelector('.brandWrap');if(_bw){_bw.style.maxWidth=S.brandBoxW?('min('+S.brandBoxW+'px,96vw)'):'';_bw.style.flex=S.brandBoxW?('0 1 '+S.brandBoxW+'px'):'';}
document.querySelectorAll('header .callNums').forEach(el=>el.style.flexDirection=S.callLayout==='row'?'row':'column');
document.querySelectorAll('header .callLabel').forEach(el=>el.style.display=S.callLabelShow==='hide'?'none':'');
document.querySelectorAll('header nav a').forEach(el=>el.style.marginLeft=S.navGap?(S.navGap+'px'):'');
const _lh=$('logoHeader');if(_lh){_lh.style.height=S.logoHeaderH?S.logoHeaderH+'px':'auto';_lh.style.objectFit=['contain','cover','fill'].includes(S.logoFit)?S.logoFit:'contain';}
hd.style.padding=S.headerPadY+'px clamp(10px,'+S.headerPadX+'vw,80px)';hd.style.gap=S.headerGap+'px';
hd.style.justifyContent=['flex-start','center','flex-end','space-between','space-around'].includes(S.headerJustify)?S.headerJustify:'space-between';
{const hx=String(S.headerBg||'#0a0908').replace('#','');const n=parseInt(hx.length===3?hx.split('').map(c=>c+c).join(''):hx,16);
const base=isFinite(n)?[(n>>16)&255,(n>>8)&255,n&255]:[10,9,8];
const o=Math.max(0,Math.min(100,S.headerOpacity))/100;
/* Top opacity = TRUE see-through (Jones 2026-12-27: "I don't see nothing
   through"): slider is the alpha of the dark top background. 0 = fully
   transparent, the dark hero/photo shows through; 100 = solid dark.
   Identical in Edit, Preview and visitor. */
const rgba=(c,a)=>'rgba('+c[0]+','+c[1]+','+c[2]+','+Math.max(0,Math.min(1,a)).toFixed(3)+')';
hd.style.background='radial-gradient(ellipse 62% 190% at 18% -60%,'+rgba([198,161,91],o*.38)+',transparent 62%),radial-gradient(ellipse 46% 170% at 88% -70%,'+rgba([232,207,154],o*.27)+',transparent 64%),linear-gradient(180deg,'+rgba(base,o)+' 0%,'+rgba([42,28,13],o*.94)+' 48%,'+rgba(base,o*.9)+' 82%,'+rgba(base,o*.86)+' 100%)';}
const hero=document.querySelector('.hero');if(hero)hero.style.paddingTop=S.heroPadTop+'px';
/* Dark hero behind the transparent top in Edit/Preview: header is sticky
   in-flow there, so without this transparency showed the cream page.
   CSS pulls the hero up by --hdrH and adds the same to its top padding,
   so hero content stays in the exact same spot, only its dark
   background/photo extends behind the top. Visitor header is fixed over
   the hero already. */
document.documentElement.style.setProperty('--hdrH',hd.offsetHeight+'px');}}
{const lc=logoCfg();[['logoHeader',lc.showHeader,lc.headerSize,lc.headerX,lc.headerY],['logoHero',lc.showHero,lc.heroSize,lc.heroX,lc.heroY]].forEach(([id,show,size,x,y])=>{
const el=$(id);if(!el)return;el.draggable=false;const on=!!S.logoImage&&show;
el.classList.toggle('hasLogo',on);
if(on&&el.getAttribute('src')!==S.logoImage)el.src=S.logoImage;
el.style.width=size+'px';el.style.maxWidth='none';el.style.maxHeight='none';el.style.flex='none';el.style.transform='translate('+x+'px,'+y+'px)';el.style.position='relative';el.style.zIndex=topCfg(id).z;});}
document.querySelectorAll('[data-top]').forEach(el=>{const k=el.dataset.top,c=topCfg(k),isLogo=k==='logoHeader'||k==='logoHero',isHeroImg=k==='heroImage';
const editing=document.body.classList.contains('adminOn')&&!document.body.classList.contains('previewOn');el.classList.toggle('topHiddenAdmin',!c.show&&editing);
el.style.zIndex=c.z;if(!isHeroImg&&getComputedStyle(el).position==='static')el.style.position='relative';
if(isHeroImg){/* transform/size handled by imgCfg below; layer + opacity here */}
else if(!isLogo){el.style.display=c.show?(el.classList.contains('partInline')?'inline-block':''):'none';
const revealDefault=el.classList.contains('reveal')&&!c.x&&!c.y&&c.scale===100;
const structuralBox=['headerBox','heroBox','footerBox'].includes(k);
el.style.transform=structuralBox?'none':(revealDefault?'':'translate('+c.x+'px,'+c.y+'px) scale('+(c.scale/100)+')');
el.style.transformOrigin=c.align==='left'?'left center':c.align==='right'?'right center':'center center';
if(!['heroTitle2','brand','brandEm'].includes(k)&&(c.x||c.y||c.scale!==100))el.style.animation='none';else if(['heroTitle2','brand','brandEm'].includes(k))el.style.animation='';}
else if(!c.show)el.style.display='none';else el.style.display='';
if(!isLogo&&!isHeroImg){el.style.width=c.boxW?('min('+c.boxW+'px,94vw)'):'';
el.style.minHeight=c.boxH?(c.boxH+'px'):'';
el.style.textWrap=c.wrap==='balance'?'balance':'';
const textPart=!!TOPEDIT[k]||el.matches('span,em,small,a,h2,h3,p,summary,.kicker,.from,.note,.sub');
el.style.whiteSpace=textPart?(c.wrap==='nowrap'?'nowrap':(c.wrap==='breaks'?'pre':'pre-wrap')):'';
el.style.overflowWrap=c.wrap==='nowrap'?'normal':'break-word';
if(c.wrap==='nowrap')el.style.maxWidth='none';else el.style.maxWidth='';}
el.style.opacity=(!editing&&el.classList.contains('reveal')&&c.opacity===100&&!c.x&&!c.y&&c.scale===100)?'':c.opacity/100;
if(c.font)el.style.fontFamily="'"+c.font+"'";else el.style.fontFamily='';
if(c.color&&!['heroTitle2','brand','brandEm'].includes(k))el.style.color=c.color;else el.style.color='';
if(c.spacing!=null)el.style.letterSpacing=(c.spacing/100)+'em';else el.style.letterSpacing='';
if(c.lh!=null)el.style.lineHeight=c.lh/100;else el.style.lineHeight='';
if(c.align)el.style.textAlign=c.align;else el.style.textAlign='';
if(c.weight)el.style.fontWeight=c.weight;else el.style.fontWeight='';});
const hi=$('heroImg');if(hi){hi.draggable=false;const c=cfg('hero');
const hc=topCfg('heroImage');if(S.heroImage&&hc.show){if(hi.getAttribute('src')!==S.heroImage)hi.src=S.heroImage;hi.style.display='block';hi.style.opacity=hc.opacity/100;/* TRUE 0-100 opacity (Jones 2026-12-27: hero pic opacity not working — was mapped 55-100 and edit CSS forced .45/.85) */hi.style.zIndex=hc.z;
hi.style.objectFit=c.fit;hi.style.width=c.boxW+'%';hi.style.height=c.boxH+'%';
hi.style.transform='translate(calc(-50% + '+c.x+'%),calc(-50% + '+c.y+'%)) scale('+(c.zoom/100)+')';}
else hi.style.display='none';}
['fleet1','fleet2','fleet3'].forEach(k=>{const box=document.querySelector('[data-fleet="'+k+'"]');if(!box)return;const url=S[k+'Image'];const c=cfg(k);
box.style.height=c.boxH+'px';box.style.width=c.boxW+'%';
if(url){box.classList.add('hasImg');let img=box.querySelector('img');
if(!img){box.innerHTML='';img=document.createElement('img');img.loading='lazy';img.draggable=false;img.alt=(S.texts[k+'Name']||'First Town Car / ABM Limo vehicle')+' — Denver limo service';
img.onerror=()=>{box.classList.remove('hasImg');box.innerHTML='Photo coming soon';};box.appendChild(img);}
if(img.getAttribute('src')!==url)img.src=url;
img.style.objectFit=c.fit;img.style.opacity=c.opacity/100;img.style.transform='translate('+c.x+'%,'+c.y+'%) scale('+(c.zoom/100)+')';}
else{box.classList.remove('hasImg');if(!box.querySelector('small'))box.innerHTML=(S.texts[k+'Name']||k)+'<small>Photo coming soon</small>';}});
{const bw=document.querySelector('.brandWrap'),h1=document.querySelector('.hero h1');
if(bw){bw.style.position='relative';bw.style.zIndex=Math.max(topCfg('logoHeader').z,topCfg('brand').z,topCfg('brandEm').z,topCfg('brandSub').z);}
if(h1){h1.style.position='relative';h1.style.zIndex=Math.max(topCfg('heroTitle1').z,topCfg('heroTitle2').z);}}
renderExtraPics();
if(document.body.classList.contains('adminOn')&&typeof positionHandles==='function')positionHandles();
}

/* Extra pic upload slots (Master 2026-12-27): more pics in Settings -> Images.
   Saved in settings.extraPics; shown in the gallery after Fleet only when
   a pic is uploaded and Show is on. Nothing shows until he adds one. */
function extraPics(){if(!Array.isArray(S.extraPics))S.extraPics=[];
const cl=(v,a,b,d)=>{v=Number(v);return isFinite(v)?Math.min(b,Math.max(a,v)):d;};
S.extraPics=S.extraPics.slice(0,60).map((e,i)=>{e=(e&&typeof e==='object')?e:{};
return{id:String(e.id||('x'+i)),url:String(e.url||''),show:e.show!==false,
fit:e.fit==='cover'?'cover':'contain',zoom:cl(e.zoom,2,1000,100),x:cl(e.x,-120,120,0),
y:cl(e.y,-120,120,0),boxW:cl(e.boxW,2,300,100),boxH:cl(e.boxH,20,3000,260),opacity:cl(e.opacity,0,100,100),
/* Free placement (Master 2026-12-27): dragged anywhere on the page.
   fx = left edge as % of page width, fy = px from top of page,
   fw = width as % of page width — holds sensibly phone + desktop. */
free:e.free===true,fx:cl(e.fx,-290,98,10),fy:cl(e.fy,-2000,60000,0),fw:cl(e.fw,2,300,60)};});
return S.extraPics;}
let selectedExtra=-1;
/* Only what's clicked is editable (Master 2026-12-27): nothing is selected
   or locked on entry/upload; tapping a part makes only that part active,
   tapping another part switches, tapping empty area deselects. */
let activeEdit=null,lastExtraPointerAt=0,lastExtraEndEvent=null;
const extraAlphaCache=new Map();
function preloadExtraAlpha(url){if(!url||extraAlphaCache.has(url))return;
const rec={ready:false,failed:false,w:0,h:0,data:null};extraAlphaCache.set(url,rec);
const img=new Image();img.crossOrigin='anonymous';
img.onload=()=>{try{const sc=Math.min(1,512/Math.max(img.naturalWidth||1,img.naturalHeight||1));
const c=document.createElement('canvas');c.width=Math.max(1,Math.round((img.naturalWidth||1)*sc));
c.height=Math.max(1,Math.round((img.naturalHeight||1)*sc));
const x=c.getContext('2d');x.drawImage(img,0,0,c.width,c.height);
rec.data=x.getImageData(0,0,c.width,c.height).data;rec.w=c.width;rec.h=c.height;rec.ready=true;}
catch(e){rec.failed=true;}};
img.onerror=()=>{rec.failed=true;};img.src=url;}
function extraAlphaAt(box,px,py){const img=box&&box.querySelector('img');if(!img)return false;
const r=img.getBoundingClientRect();if(px<r.left||px>r.right||py<r.top||py>r.bottom)return false;
const rec0=extraAlphaCache.get(img.getAttribute('src')||img.src);
const nw=img.naturalWidth||(rec0&&rec0.w)||0,nh=img.naturalHeight||(rec0&&rec0.h)||0,cw=img.clientWidth||r.width,ch=img.clientHeight||r.height;
if(!nw||!nh||!cw||!ch)return true;
const fit=getComputedStyle(img).objectFit||'contain';let dw=cw,dh=ch;
if(fit==='contain'||fit==='cover'){const sc=fit==='contain'?Math.min(cw/nw,ch/nh):Math.max(cw/nw,ch/nh);dw=nw*sc;dh=nh*sc;}
const lx=(px-r.left)/(r.width/cw),ly=(py-r.top)/(r.height/ch);
const u=(lx-(cw-dw)/2)/dw,v=(ly-(ch-dh)/2)/dh;
if(u<0||u>1||v<0||v>1)return false;
const rec=extraAlphaCache.get(img.getAttribute('src')||img.src);
if(!rec||!rec.ready||rec.failed)return true;/* opaque / not loaded yet: rectangle */
const ax=Math.min(rec.w-1,Math.max(0,Math.floor(u*rec.w))),ay=Math.min(rec.h-1,Math.max(0,Math.floor(v*rec.h)));
return rec.data[(ay*rec.w+ax)*4+3]>12;}
function extraBoxAtPoint(px,py){const boxes=[...document.querySelectorAll('.extraFreeBox,.extraBox')].reverse();
return boxes.find(b=>b.style.display!=='none'&&extraAlphaAt(b,px,py))||null;}
function clearEditSelection(rebuild){activeEdit=null;selectedExtra=-1;markExtraSel();
document.querySelectorAll('[data-top]').forEach(el=>el.classList.remove('topSel'));
document.body.classList.remove('heroImgSel');
if(typeof positionHandles==='function')positionHandles();
if(rebuild&&typeof panelIsOpen==='function'&&panelIsOpen()){focusCtl=null;buildPanel();}}
function setActiveEdit(type,k){activeEdit={type,k};
if(type!=='extra'){selectedExtra=-1;markExtraSel();}
if(type!=='top'){document.querySelectorAll('[data-top]').forEach(el=>el.classList.remove('topSel'));
document.body.classList.remove('heroImgSel');if(typeof positionHandles==='function')positionHandles();}}
function extraImg(e){const img=document.createElement('img');img.src=e.url;
img.alt='First Town Car / ABM Limo photo — Denver limo service';
img.loading='lazy';img.draggable=false;img.style.objectFit=e.fit;img.style.opacity=e.opacity/100;
img.style.transform='translate('+e.x+'%,'+e.y+'%) scale('+(e.zoom/100)+')';return img;}
function renderExtraPics(){const sec=document.getElementById('extraPics');if(!sec)return;
const all=extraPics();
if(location.pathname.includes('admin'))all.forEach(e=>{if(e.url)preloadExtraAlpha(e.url);});
const gallery=all.map((e,i)=>[e,i]).filter(([e])=>e.url&&e.show&&!e.free);
const free=all.map((e,i)=>[e,i]).filter(([e])=>e.url&&e.show&&e.free);
sec.style.display=gallery.length?'':'none';
const grid=sec.querySelector('.extraGrid');
if(grid){const sig=gallery.map(([e])=>[e.id,e.url,e.fit,e.zoom,e.x,e.y,e.boxW,e.boxH,e.opacity].join('|')).join('~');
if(grid.dataset.sig!==sig){grid.dataset.sig=sig;grid.innerHTML='';
gallery.forEach(([e,i])=>{const box=document.createElement('div');box.className='extraBox'+(i===selectedExtra?' sel':'');
box.dataset.extraIdx=i;box.style.width=e.boxW+'%';box.style.height=e.boxH+'px';
const img=extraImg(e);img.onerror=()=>{box.style.display='none';};
box.appendChild(img);grid.appendChild(box);});}}
const layer=document.getElementById('extraFree');if(!layer)return;
const fsig=free.map(([e])=>[e.id,e.url,e.fit,e.zoom,e.x,e.y,e.opacity,e.fx,e.fy,e.fw].join('|')).join('~');
if(layer.dataset.sig===fsig)return;layer.dataset.sig=fsig;layer.innerHTML='';
free.forEach(([e,i])=>{const box=document.createElement('div');
box.className='extraFreeBox'+(i===selectedExtra?' sel':'');box.dataset.extraIdx=i;
box.style.left=e.fx+'%';box.style.top=e.fy+'px';box.style.width=e.fw+'%';
const img=extraImg(e);img.style.height='auto';
img.onerror=()=>{box.style.display='none';};
box.appendChild(img);layer.appendChild(box);});}
function markExtraSel(){document.querySelectorAll('.extraBox,.extraFreeBox').forEach(b=>
b.classList.toggle('sel',Number(b.dataset.extraIdx)===selectedExtra));}
async function loadSite(){try{const _adm=location.pathname.includes('admin');const r=await fetch(_adm?'/api/site?fresh=1&v=agentopacity1':'/api/site?v=agentopacity1',{cache:_adm?'no-store':'default'});const d=await r.json();pinSet=!!d.pinSet;
if(d.settings){S={...DEF,...d.settings,texts:{...(d.settings.texts||{})},imgCfg:{...JSON.parse(JSON.stringify(DEF.imgCfg)),...(d.settings.imgCfg||{})},logoCfg:{...JSON.parse(JSON.stringify(DEF.logoCfg)),...(d.settings.logoCfg||{})},topCfg:{...(d.settings.topCfg||{})}};if(S.topCfg.heroTitle&&!S.topCfg.heroTitle1)S.topCfg.heroTitle1=S.topCfg.heroTitle;delete S.topCfg.heroTitle;
if(!S.topWritingElegantV1){/* Jones 2026-12-26: top writing messed up — reset ONLY brand/call writing to elegant defaults, preserve everything else (logo, hero, photos, prices, phone numbers). Flag persists on next Save so his future drags are kept. */
['brand','brandEm','brandSub','call'].forEach(k=>{const o=S.topCfg[k]||{};S.topCfg[k]={...TOPDEF,show:o.show!==false,z:o.z==null?8:o.z,opacity:o.opacity==null?100:o.opacity};});
Object.assign(S,{brandSize:23,brandSpacing:1,brandSubSize:9,brandSubSpacing:26,brandLH:108,brandGap:12,callSize:12,headerPadY:10});
const _nums=String(S.phone||'').match(/\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/g);if(_nums)S.phone=_nums.join(' / ');
S.topWritingElegantV1=true;}
if(!S.topHeroGapV1){/* Extra space after hero only: hero logo was offset (65,-472) leaving its empty slot in flow. Reset only that offset; flag persists on next Save so future drags are kept. */
S.logoCfg={...LOGODEF,...(S.logoCfg||{}),heroX:0,heroY:0};S.topHeroGapV1=true;}
if(S.topBigControlV1){/* Jones 2026-12-26: put top back how it was before bigger/elegant changes; keep TOP BOX controls, defaults = old look. Only undo values that change forced/saved. */
Object.assign(S,{headerHeight:0,headerPadY:10,heroPadTop:150,brandSize:23,callSize:12,headerBorderW:0,headerBlur:14,headerShadow:47,brandMaxVw10:64,brandSubColor:'#e8cf9a',callPadY:9,callBg:'#1c150b',navSize:12,navSpacing:28,navGap:0,navColor:'#f7f1e6'});
S.logoCfg={...LOGODEF,...(S.logoCfg||{})};if(S.logoCfg.headerSize===96)S.logoCfg.headerSize=64;
delete S.topBigControlV1;}
if(!S.topRestoreV2){/* Jones 2026-12-27: top part missing — saved logo had magnified to 1200px offset +87/+102 and header opacity 12, pushing brand/call off-screen. Restore ONLY the top arrangement to the elegant defaults; keep his logo/hero/fleet photos, deleted ABM part, texts, numbers, prices, fonts and colors. Flag persists on next Save so his future top edits are kept. */
['logoHeader','brand','brandSub','nav','call'].forEach(k=>{const o=S.topCfg[k]||{};S.topCfg[k]={...TOPDEF,show:o.show!==false,z:o.z==null?8:o.z,opacity:o.opacity==null?100:o.opacity};});
Object.assign(S,{headerHeight:0,headerPadY:10,headerPadX:4,headerOpacity:94,headerGap:18,headerBlur:14,headerShadow:47,heroPadTop:150,brandSize:23,brandSpacing:1,brandSubSize:9,brandLH:108,brandGap:12,brandBoxW:0,brandMaxVw10:64,callSize:12,callLayout:'column',callPadX:18,callPadY:9,callGap:6,navSize:12,navSpacing:28,navGap:0});
S.logoCfg={...LOGODEF,...(S.logoCfg||{}),showHeader:true,headerSize:64,headerX:0,headerY:0};
S.topRestoreV1=true;S.topRestoreV2=true;}}
loadFonts([S.headingFont,S.bodyFont,...Object.values(S.topCfg||{}).map(c=>c&&c.font).filter(Boolean)]);apply();}catch(e){apply();}document.documentElement.classList.remove('admBoot');}
loadSite();

/* ---------- admin ---------- */
const isAdmin=/^\/admin\/?$/.test(location.pathname)||new URLSearchParams(location.search).has('admin');
if(!isAdmin)return;
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}
const TEXTF=[['brand','Brand name'],['brandEm','Brand second part'],['brandSub','Brand tagline'],['eyebrow','Hero small line'],['heroTitle1','Hero headline'],['heroTitle2','Hero headline italic'],['heroSub','Hero paragraph'],['servicesTitle1','Services heading'],['servicesTitle2','Services heading italic'],['fleetTitle1','Fleet heading'],['fleetTitle2','Fleet heading italic'],['fleetSub','Fleet paragraph'],['fleet1Name','Car 1 name'],['fleet1Desc','Car 1 description'],['fleet2Name','Car 2 name'],['fleet2Desc','Car 2 description'],['fleet3Name','Car 3 name'],['fleet3Desc','Car 3 description'],['pricingTitle1','Pricing heading'],['pricingTitle2','Pricing heading italic'],['bookTitle1','Booking heading'],['bookTitle2','Booking heading italic'],['address','Address']];
function curText(k){if(S.texts[k]!=null)return S.texts[k];const el=document.querySelector('[data-edit="'+k+'"]');return el?el.textContent.trim():'';}
function fontOpts(sel){return FONTS.map(f=>'<option '+(f===sel?'selected':'')+' style="font-family:\''+f+'\'" value="'+f+'">'+f+'</option>').join('');}
function fontField(k,label){return '<label>'+label+' ('+FONTS.length+' fonts)</label><select data-set="'+k+'" style="font-family:\''+S[k]+'\';font-size:18px">'+fontOpts(S[k])+'</select><div data-fontprev="'+k+'" style="font-family:\''+S[k]+'\';font-size:26px;line-height:1.25;color:#f7f1e6;background:#141110;border:1px solid #3a2c18;border-radius:6px;padding:10px 12px;margin:6px 0 12px">First Town Car — Arrive like you mean it</div>';}
function slider(k,label,min,max,unit){return '<label>'+label+' ('+unit+')</label><div class="row"><input type="range" data-set="'+k+'" min="'+min+'" max="'+max+'" value="'+S[k]+'"><input type="number" data-set="'+k+'" min="'+min+'" max="'+max+'" value="'+S[k]+'"></div>';}
function color(k,label){return '<label>'+label+'</label><div class="row"><input type="color" data-set="'+k+'" value="'+S[k]+'"><input type="text" data-set="'+k+'" value="'+S[k]+'"></div>';}
const IMG_ACCEPT='image/png,image/jpeg,image/webp,image/gif,image/heic,image/heif,image/avif,image/bmp,image/svg+xml,.png,.jpg,.jpeg,.webp,.gif,.heic,.heif,.avif,.bmp,.svg';
function cfgSlider(key,prop,label,min,max,unit){const v=cfg(key)[prop];
return '<label>'+label+' ('+unit+')</label><div class="row"><input type="range" data-cfg="'+key+':'+prop+'" min="'+min+'" max="'+max+'" value="'+v+'"><input type="number" data-cfg="'+key+':'+prop+'" min="'+min+'" max="'+max+'" value="'+v+'"></div>';}
function imgField(k,label){const key=k.replace('Image','');const c=cfg(key);const hero=key==='hero';
return '<label>'+label+'</label>'+(S[k]?'<img alt="Uploaded site photo preview" src="'+S[k]+'" style="width:100%;max-height:190px;object-fit:contain;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/22px 22px;border-radius:4px">':'')+
'<label class="upBtn">📷 Upload / replace photo<input type="file" accept="'+IMG_ACCEPT+'" data-img="'+k+'" style="display:none"></label><small style="display:block;color:#8a7f6d;margin:-4px 0 8px">PNG, JPG, WebP, GIF, HEIC/HEIF, AVIF, BMP or SVG — auto-converted &amp; shrunk</small>'+
'<div class="imgCfg"><label>Picture fit</label><select data-cfg="'+key+':fit">'+
'<option value="contain" '+(c.fit==='contain'?'selected':'')+'>Whole picture — no cropping</option>'+
'<option value="cover" '+(c.fit==='cover'?'selected':'')+'>Fill the box — may crop edges</option></select>'+
cfgSlider(key,'zoom','Picture size / zoom',40,300,'%')+
cfgSlider(key,'x','Move left / right',-120,120,'%')+
cfgSlider(key,'y','Move up / down',-120,120,'%')+
cfgSlider(key,'boxW','Box width',40,100,'%')+
(hero?cfgSlider(key,'boxH','Box height',30,100,'% of hero'):cfgSlider(key,'boxH','Box height',100,520,'px'))+
'<label>Photo opacity (%)</label><div class="row"><input type="range" data-imgopacity="'+key+'" min="0" max="100" value="'+(hero?Math.round(topCfg('heroImage').opacity):Math.round(c.opacity))+'"><input type="number" data-imgopacity="'+key+'" min="0" max="100" value="'+(hero?Math.round(topCfg('heroImage').opacity):Math.round(c.opacity))+'"></div>'+
'<p class="hint">Or drag the picture itself on the page to position it; pinch on the picture to zoom. Changes show live — tap Save below to keep them.</p>'+
'<button type="button" class="rmBtn" data-cfgrst="'+key+'">Reset picture framing</button></div>'+
(S[k]?'<button type="button" class="rmBtn" data-rmimg="'+k+'">Remove photo</button>':'');}

function extraSlider(i,prop,label,min,max,unit){const v=Math.round(extraPics()[i][prop]*10)/10;
return '<label>'+label+' ('+unit+')</label><div class="row"><input type="range" step="0.1" data-extra-cfg="'+i+':'+prop+'" min="'+min+'" max="'+max+'" value="'+v+'"><input type="number" step="any" data-extra-cfg="'+i+':'+prop+'" min="'+min+'" max="'+max+'" value="'+v+'"></div>';}
function extraOneField(e,i){let h='<div class="imgCfg"><b style="font-size:17px">Extra pic '+(i+1)+(e.free?' — placed anywhere ✋':'')+'</b>'+
(e.url?'<img alt="Extra pic '+(i+1)+' preview" src="'+e.url+'" style="width:100%;max-height:190px;object-fit:contain;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/22px 22px;border-radius:4px;margin-top:8px">':'<p class="hint">Empty slot — upload a pic.</p>')+
'<label class="upBtn">📷 '+(e.url?'Replace':'Upload')+' extra pic '+(i+1)+'<input type="file" multiple accept="'+IMG_ACCEPT+'" data-extra-img="'+i+'" style="display:none"></label>'+
'<label style="display:flex;gap:10px;align-items:center;text-transform:none;letter-spacing:0;font-size:16px"><input type="checkbox" data-extra-show="'+i+'" '+(e.show?'checked':'')+' style="width:22px;height:22px;margin:0"> Show this pic on the site</label>'+
'<label>Picture fit</label><select data-extra-cfg="'+i+':fit"><option value="contain" '+(e.fit==='contain'?'selected':'')+'>Whole picture — no cropping</option><option value="cover" '+(e.fit==='cover'?'selected':'')+'>Fill the box — may crop edges</option></select>'+
extraSlider(i,'zoom','Picture size / zoom — tiny to huge',2,1000,'%')+extraSlider(i,'x','Move left / right',-120,120,'%')+
extraSlider(i,'y','Move up / down',-120,120,'%')+extraSlider(i,'boxW','Box width — tiny to huge',2,300,'%')+
extraSlider(i,'boxH','Box height',20,3000,'px')+extraSlider(i,'opacity','Photo opacity',0,100,'%')+
(e.url&&e.show?(e.free?
'<p class="hint" style="margin:10px 0 4px">✋ This pic sits anywhere on the page. Drag it with your finger to move it, pinch it to resize. Same spot in Preview and on the main site.</p>'+
extraSlider(i,'fw','Pic width on page — tiny to huge',2,300,'% of page')+'<p class="hint" style="margin:-6px 0 8px">= about '+Math.round(e.fw/100*(window.innerWidth||390))+' px wide on this screen — type an exact % above</p>'+extraSlider(i,'fx','Position left / right',-290,95,'% of page')+
extraSlider(i,'fy','Position down the page',-2000,12000,'px from top')+
'<button type="button" class="rmBtn" data-extra-unfree="'+i+'">↩ Reset position — back to gallery</button>'
:'<p class="hint" style="margin:10px 0 4px">✋ Drag this pic on the page to put it anywhere you want — or tap below and then drag it.</p>'+
'<button type="button" class="rmBtn" data-extra-freebtn="'+i+'" style="font-size:16px;font-weight:700">✋ Put this pic anywhere</button>'):'')+
(e.url?'<p class="hint" style="margin:10px 0 4px">Use this pic as:</p><div style="display:flex;flex-wrap:wrap;gap:8px">'+
[['heroImage','Hero'],['fleet1Image','Car 1'],['fleet2Image','Car 2'],['fleet3Image','Car 3'],['logoImage','Logo']].map(([k,l])=>'<button type="button" class="rmBtn" style="width:auto;padding:10px 14px" data-extra-use="'+i+':'+k+'">'+l+'</button>').join('')+'</div>':'')+
(e.url?'<button type="button" class="rmBtn" data-extra-rm="'+i+'">Remove this pic</button>':'')+
'<button type="button" class="rmBtn" data-extra-del="'+i+'">🗑 Delete extra pic '+(i+1)+' slot</button></div>';
return h;}
function extraPicsField(){const list=extraPics();let h='<h3>Extra pics — load more pictures</h3>'+
'<p class="hint">Add as many extra pics as you want. Shown pics appear in a gallery under the Fleet section — drag any pic on the page to put it anywhere you want. Tap Save to keep them.</p>'+
'<label class="upBtn">📷 Load extra pics (pick many at once)<input type="file" multiple accept="'+IMG_ACCEPT+'" data-extra-multi="1" style="display:none"></label>';
list.forEach((e,i)=>{h+=extraOneField(e,i);});
h+='<button type="button" class="rmBtn" data-extra-add="1" style="font-size:16px;font-weight:700">＋ Add another extra pic slot</button>';
return h;}
function logoSlider(prop,label,min,max){const v=Math.round(logoCfg()[prop]);
return '<label>'+label+' (px)</label><div class="row"><input type="range" data-logo="'+prop+'" min="'+min+'" max="'+max+'" value="'+v+'"><input type="number" data-logo="'+prop+'" min="'+min+'" max="'+(prop.endsWith('Size')?4000:max)+'" value="'+v+'"></div>';}
function logoField(){const c=logoCfg();
return '<h3>Logo</h3>'+(S.logoImage?'<img alt="Uploaded logo preview" src="'+S.logoImage+'" style="width:100%;max-height:220px;object-fit:contain;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/22px 22px;border-radius:4px">':'')+
'<label class="upBtn">✦ Upload / replace logo<input type="file" accept="'+IMG_ACCEPT+'" data-img="logoImage" style="display:none"></label>'+
'<small style="display:block;color:#8a7f6d;margin:-4px 0 8px">Transparent PNG works best — transparency is kept, empty edges are trimmed. PNG, WebP, SVG and other image formats also work.</small>'+
'<div class="imgCfg"><label style="display:flex;gap:10px;align-items:center;text-transform:none;letter-spacing:0;font-size:16px"><input type="checkbox" data-logo-show="showHeader" '+(c.showHeader?'checked':'')+' style="width:22px;height:22px;margin:0"> Show logo in header</label>'+
logoSlider('headerSize','Header logo size — any size',8,4000)+logoSlider('headerX','Header move left / right',-80,500)+logoSlider('headerY','Header move up / down',-60,240)+
'<label style="display:flex;gap:10px;align-items:center;text-transform:none;letter-spacing:0;font-size:16px;margin-top:20px"><input type="checkbox" data-logo-show="showHero" '+(c.showHero?'checked':'')+' style="width:22px;height:22px;margin:0"> Show logo in hero (top section)</label>'+
logoSlider('heroSize','Hero logo size — any size',8,4000)+logoSlider('heroX','Hero move left / right',-500,500)+logoSlider('heroY','Hero move up / down',-260,320)+
'<p class="hint">Or drag either logo itself on the page to move it; pinch a logo to resize it to any size, or type an exact px size. Header and hero move separately. Tap Save below to keep the logo, size and position.</p>'+
'<button type="button" class="rmBtn" data-logorst="1">Reset logo size &amp; position</button></div>'+
(S.logoImage?'<button type="button" class="rmBtn" data-rmimg="logoImage">Remove logo</button>':'');}
let selectedTop='brand';
function topSlider(prop,label,min,max,unit){const c=topCfg(selectedTop);const v=c[prop]==null?(prop==='lh'?120:0):Math.round(c[prop]);
return '<label>'+label+' ('+unit+')</label><div class="row"><input type="range" data-topprop="'+prop+'" min="'+min+'" max="'+max+'" value="'+v+'"><input type="number" data-topprop="'+prop+'" min="'+min+'" max="'+max+'" value="'+v+'"></div>';}
function topPartField(){const c=topCfg(selectedTop),isLogo=selectedTop==='logoHeader'||selectedTop==='logoHero';
const label=PART_LABELS[selectedTop]||selectedTop;
let h=
'<div class="imgCfg"><b style="font-size:18px">'+label+'</b>'+
(c.show?'<button type="button" class="delPartBtn" data-topdel="1">🗑 Delete this part</button>'
:'<p class="hint" style="color:#e8a09a!important;font-size:15px">This part is deleted — visitors and edit mode don\'t see it. Tap Save to keep it deleted.</p><button type="button" class="delPartBtn bringBack" data-topdel="1">↩ Bring this part back</button>')+
'<label style="display:flex;gap:10px;align-items:center;text-transform:none;letter-spacing:0;font-size:16px"><input type="checkbox" data-topshow="1" '+(c.show?'checked':'')+' style="width:22px;height:22px;margin:0"> Show this part</label>';
if(selectedTop==='heroImage'){const hc=cfg('hero');
h+='<label>Picture fit</label><select data-cfg="hero:fit"><option value="contain" '+(hc.fit==='contain'?'selected':'')+'>Whole picture — no cropping</option><option value="cover" '+(hc.fit==='cover'?'selected':'')+'>Fill the top — may crop edges</option></select>'+
cfgSlider('hero','zoom','Photo size / zoom',40,300,'%')+cfgSlider('hero','x','Move left / right',-120,120,'%')+cfgSlider('hero','y','Move up / down',-120,120,'%')+
cfgSlider('hero','boxW','Photo box width',40,100,'%')+cfgSlider('hero','boxH','Photo box height',30,100,'% of hero')+
'<p class="hint">In Arrange mode, select Header photo and drag anywhere on the photo itself. Corner handles zoom it; side handles change its box.</p>';}
else if(isLogo){const pre=selectedTop==='logoHeader'?'header':'hero';
h+=logoSlider(pre+'Size','Logo size — any size',8,4000)+logoSlider(pre+'X','Move left / right',-900,900)+logoSlider(pre+'Y','Move up / down',-600,700);}
else h+=topSlider('x','Move left / right',-600,600,'px')+topSlider('y','Move up / down',-400,400,'px')+topSlider('scale','Text size',30,300,'%')+
'<h4 style="margin:18px 0 4px;font-size:17px">✏️ This writing box</h4><p class="hint">Drag the gold ⤡ circle at the corner of the box on the page to make the box wider/taller, or use these sliders. 0 = automatic.</p>'+
topSlider('boxW','Box width (0 = auto)',0,1400,'px')+topSlider('boxH','Box height — minimum (0 = auto)',0,700,'px')+
'<label>How sentences wrap</label><select data-topwrap="1">'+[['wrap','Wrap to fit the box'],['breaks','Only break where I press Enter'],['balance','Balance lines evenly'],['nowrap','Keep on ONE line — never wrap']].map(([v,l])=>'<option '+(c.wrap===v?'selected':'')+' value="'+v+'">'+l+'</option>').join('')+'</select>';
if(TOPEDIT[selectedTop]){const ek=TOPEDIT[selectedTop];
h+='<label>Words in this box — press Enter for a new line</label><textarea class="topWords" rows="4" data-topwords="'+ek+'">'+esc(curText(ek))+'</textarea>'+
'<div class="lineBtns"><button type="button" data-linebtn="sentences">Each sentence<br>on its own line</button><button type="button" data-linebtn="oneline">Put it all<br>on one line</button><button type="button" data-linebtn="break">Add a line break<br>at the end ⏎</button><button type="button" data-linebtn="inline">✏️ Type right<br>on the page</button></div>'+
'<p class="hint">Tip: narrow the box width and sentences stack into more lines. Widen it and they spread out. Alignment buttons below move the words inside the box.</p>';}
const selEl=document.querySelector('[data-top="'+selectedTop+'"]');
if(selEl&&selEl.dataset.price){const pm={airport:['priceAirport','Airport price $'],hourly:['priceHourly','Hourly price $/hr'],wedding:['priceWedding','Wedding price $']}[selEl.dataset.price];
if(pm)h+='<label>'+pm[1]+'</label><input type="number" data-set="'+pm[0]+'" value="'+S[pm[0]]+'">';}
if(['footerPhone','footerContact'].includes(selectedTop))h+='<label>Phone numbers</label><input type="text" autocomplete="tel" data-set="phone" value="'+esc(S.phone)+'">';
if(['footerEmail','footerContact'].includes(selectedTop))h+='<label>Email</label><input type="email" data-set="email" value="'+esc(S.email)+'">';
h+=topSlider('opacity','Opacity',0,100,'%');
if(!isLogo)h+=topSlider('spacing','Letter spacing',-10,100,'% em')+topSlider('lh','Line height',70,220,'%')+
'<label>Font for this part</label><select data-topfont="1"><option value="">Same as site</option>'+FONTS.map(f=>'<option '+(f===c.font?'selected':'')+' style="font-family:\''+f+'\'" value="'+f+'">'+f+'</option>').join('')+'</select>'+
'<label>Text weight</label><select data-topweight="1"><option value="">Same as site</option>'+['300','400','500','600','700'].map(w=>'<option '+(w===String(c.weight)?'selected':'')+' value="'+w+'">'+w+'</option>').join('')+'</select>'+
'<label>Color for this part</label><div class="row"><input type="color" data-topcolor="1" value="'+(c.color||'#c6a15b')+'"><button type="button" class="rmBtn" data-topcolorrst="1">Use site color</button></div>';
h+='<label>Alignment</label><div class="alignRow">'+[['left','⬅ Left'],['center','↔ Center'],['right','Right ➡'],['','Site']].map(([v,l])=>'<button type="button" data-topalign="'+v+'" class="'+(c.align===v?'on':'')+'">'+l+'</button>').join('')+'</div>'+
'<label>Layer — what sits on top (now '+c.z+')</label><div class="alignRow"><button type="button" data-layer="1">⬆ Bring forward</button><button type="button" data-layer="-1">⬇ Send backward</button></div>'+
'<button type="button" class="rmBtn" data-topelrst="1">Reset this part</button></div>';
return h;}
function topField(){
let h='<h3>✦ Top area — your business card</h3><p class="hint">The most important part of the site. Tap <b>Arrange on page</b> for a clean canvas: drag writings, logo and header photo anywhere, snap guides line them up, corner handles resize, layer buttons bring parts forward/back. Double-tap words to type.</p>'+
'<p class="hint"><b>Delete a part:</b> tap it on the page, then tap the red <b>✕</b> on it — or tap its name below and hit <b>🗑 Delete this part</b>. Deleted parts vanish right away; tap <b>Undo</b> or its name to bring one back. Tap <b>Save</b> to keep deletions.</p>'+
'<div class="canvasBtns"><button type="button" data-preview="1">👁 Preview visitor view</button><button type="button" data-movehero="1">🖼 Move header photo</button><button type="button" data-arrange="1">✦ Arrange on page</button><button type="button" class="light" data-premium="1">Premium layout</button><button type="button" class="light" data-topundo="1">↩ Undo move</button><label style="display:flex;gap:8px;align-items:center;justify-content:center;border:1px solid #c6a15b;border-radius:12px;padding:12px;margin:0;text-transform:none;letter-spacing:0;font-size:14px"><input type="checkbox" data-snap="1" '+(snapOn?'checked':'')+' style="width:20px;height:20px;margin:0"> Snap guides</label></div><div class="topChips">'+
TOPELS.map(([k,l])=>{const gone=!topCfg(k).show;return '<button type="button" data-topsel="'+k+'" class="'+(k===selectedTop?'on':'')+(gone?' gone':'')+'">'+(gone?'🗑 ':'')+l+(gone?' (deleted)':'')+'</button>';}).join('')+'</div>'+topPartField()+
'<h3>Header bar &amp; hero top</h3><div class="imgCfg">'+
slider('headerPadY','Header top-bottom padding',0,200,'px')+
slider('headerPadX','Header side padding',0,12,'% screen')+
slider('headerGap','Space between header parts',0,240,'px')+
slider('headerOpacity','Header opacity (see-through)',0,100,'%')+
color('headerBg','Header background color')+
'<label>Header parts alignment</label><select data-set="headerJustify">'+[['space-between','Spread out'],['flex-start','Left'],['center','Center'],['flex-end','Right'],['space-around','Even space']].map(([v,l])=>'<option '+(S.headerJustify===v?'selected':'')+' value="'+v+'">'+l+'</option>').join('')+'</select>'+
slider('heroPadTop','Hero top space',0,700,'px')+'</div>';
return h;}
function partChips(list){return list.map(([k,l])=>{const gone=!topCfg(k).show;
return '<button type="button" data-topsel="'+k+'" class="'+(k===selectedTop?'on':'')+(gone?' gone':'')+'">'+(gone?'🗑 ':'')+l+(gone?' (deleted)':'')+'</button>';}).join('');}
function bottomField(){return '<h3>⬇ Bottom writings — you control these too</h3><p class="hint">Tap the company name or any writing at the bottom of the page itself, or tap its name here. Then change the words, move/resize it, or hit <b>🗑 Delete this part</b>. Same for <b>any part anywhere on the site</b> — headings, cards, boxes, links, form fields: tap it, its controls come here, red <b>✕</b> deletes it. In <b>Arrange</b> you can drag any part.</p><div class="topChips">'+partChips(BOTTOMELS)+'</div>';}
function deletedField(){const gone=[...document.querySelectorAll('[data-top]')].map(el=>el.dataset.top).filter((k,i,arr)=>arr.indexOf(k)===i&&!topCfg(k).show);
if(!gone.length)return '';
return '<h3>🗑 Deleted parts — bring any back</h3><div class="topChips">'+partChips(gone.map(k=>[k,topLabel(k)]))+'</div>';}
function selSet(k,label,opts){return '<label>'+label+'</label><select data-set="'+k+'">'+opts.map(([v,l])=>'<option '+(String(S[k])===v?'selected':'')+' value="'+v+'">'+l+'</option>').join('')+'</select>';}
function topBoxField(){return '<h3>👑 TOP BOX — YOU CONTROL EVERYTHING</h3><div class="imgCfg"><p class="hint" style="margin:0 0 6px">This is the main part of the site. Every box, size, space and color up top is yours — changes show live behind this panel, tap <b>Save</b> to keep them. Drag any part on the page in Arrange too.</p>'+
slider('headerHeight','Top box height (0 = auto, how it was)',0,520,'px')+
slider('headerPadY','Top box padding top / bottom',0,200,'px')+
slider('headerPadX','Top box padding sides',0,20,'% screen')+
slider('headerGap','Space between logo-words / menu / numbers',0,240,'px')+
selSet('headerJustify','Top parts spread',[['space-between','Spread out'],['flex-start','Left'],['center','Center'],['flex-end','Right'],['space-around','Even space']])+
selSet('headerAlign','Top parts vertical position',[['center','Middle'],['flex-start','Top'],['flex-end','Bottom'],['stretch','Stretch full height']])+
slider('headerRadius','Top box corner roundness',0,120,'px')+
slider('headerBorderW','Top box bottom line thickness',0,16,'px')+
color('headerBorderColor','Top box line color')+
slider('headerBlur','Top box glass blur',0,50,'px')+
slider('headerShadow','Top box shadow strength',0,100,'%')+
slider('headerOpacity','Top box opacity (see-through)',0,100,'%')+
color('headerBg','Top box background color')+
slider('heroPadTop','Space below top box (hero starts)',0,700,'px')+
'<h4 style="margin:20px 0 4px;font-size:17px">Logo</h4>'+
slider('logoHeaderH','Header logo box height (0 = auto)',0,900,'px')+
selSet('logoFit','Logo fit in its box',[['contain','Whole logo — no crop'],['cover','Fill box — may crop'],['fill','Stretch to box']])+
'<p class="hint">Logo width / any size + position: Settings → Logo below, or pinch it in Arrange.</p>'+
'<h4 style="margin:20px 0 4px;font-size:17px">Company name + small line</h4>'+
slider('brandBoxW','Words box width (0 = auto)',0,1600,'px')+
slider('brandSize','Company name size',8,140,'px')+
slider('brandMaxVw10','Company name screen cap (64 = 6.4% screen)',20,220,'tenths %')+
slider('brandSpacing','Company name letter spacing',-10,100,'% em')+
slider('brandLH','Company name line height',60,260,'%')+
slider('brandSubSize','Small line size',6,70,'px')+
slider('brandSubSpacing','Small line letter spacing',-10,160,'% em')+
slider('brandGap','Space between logo and words',0,240,'px')+
color('brandC1','Name gradient color 1')+color('brandC2','Name gradient color 2 (shine)')+color('brandC3','Name gradient color 3')+
color('brandSubColor','Small line color')+
'<h4 style="margin:20px 0 4px;font-size:17px">Phone number buttons</h4>'+
slider('callSize','Number text size',8,56,'px')+
selSet('callLayout','Numbers layout',[['column','Stacked — one above other'],['row','Side by side']])+
selSet('callLabelShow','Small CALL label above numbers',[['show','Show'],['hide','Hide']])+
slider('callPadX','Number button width padding',0,100,'px')+
slider('callPadY','Number button height padding',0,80,'px')+
slider('callGap','Space between the two numbers',0,80,'px')+
slider('callRadius','Number button corner roundness',0,100,'px')+
slider('callBorderW','Number button border thickness',0,16,'px')+
slider('callBoxOpacity','Phone number box opacity (see-through)',0,100,'%')+color('callBg','Number button background')+color('callText','Number text color')+color('callBorderColor','Number button border color')+
'<h4 style="margin:20px 0 4px;font-size:17px">Menu links</h4>'+
slider('navSize','Menu text size',8,48,'px')+
slider('navSpacing','Menu letter spacing',-10,140,'% em')+
slider('navGap','Space between menu links (0 = auto)',0,120,'px')+
color('navColor','Menu color')+
'</div>';}

/* Jones 2026-12-26: click any editable box/part in edit mode and ITS sliders
   come to the front of Settings — no scrolling around hunting for them. */
let focusCtl=null,focusTimer=0,tapStart=null,tapMoved=0;
function relatedTopSliders(k){
if(k==='brand'||k==='brandEm')return slider('brandSize','Company name size',8,140,'px')+slider('brandSpacing','Company name letter spacing',-10,100,'% em')+slider('brandLH','Company name line height',60,260,'%')+slider('brandBoxW','Words box width (0 = auto)',0,1600,'px')+slider('brandMaxVw10','Company name screen cap (64 = 6.4% screen)',20,220,'tenths %')+slider('brandGap','Space between logo and words',0,240,'px')+color('brandC1','Name gradient color 1')+color('brandC2','Name gradient color 2 (shine)')+color('brandC3','Name gradient color 3');
if(k==='brandSub')return slider('brandSubSize','Small line size',6,70,'px')+slider('brandSubSpacing','Small line letter spacing',-10,160,'% em')+slider('brandGap','Space between logo and words',0,240,'px')+color('brandSubColor','Small line color');
if(k==='call'||k==='heroBtns')return slider('callSize','Number text size',8,56,'px')+selSet('callLayout','Numbers layout',[['column','Stacked — one above other'],['row','Side by side']])+selSet('callLabelShow','Small CALL label above numbers',[['show','Show'],['hide','Hide']])+slider('callPadX','Number button width padding',0,100,'px')+slider('callPadY','Number button height padding',0,80,'px')+slider('callGap','Space between the two numbers',0,80,'px')+slider('callRadius','Number button corner roundness',0,100,'px')+slider('callBorderW','Number button border thickness',0,16,'px')+slider('callBoxOpacity','Phone number box opacity (see-through)',0,100,'%')+color('callBg','Number button background')+color('callText','Number text color')+color('callBorderColor','Number button border color')+'<label>Phone numbers</label><input type="text" autocomplete="tel" data-set="phone" value="'+esc(S.phone)+'"><small style="display:block;color:#8a7f6d;margin:-4px 0 8px">Two numbers OK — separate with a slash. Each number is separately tappable.</small>';
if(k==='nav')return slider('navSize','Menu text size',8,48,'px')+slider('navSpacing','Menu letter spacing',-10,140,'% em')+slider('navGap','Space between menu links (0 = auto)',0,120,'px')+color('navColor','Menu color');
if(k==='logoHeader')return slider('logoHeaderH','Header logo box height (0 = auto)',0,900,'px')+selSet('logoFit','Logo fit in its box',[['contain','Whole logo — no crop'],['cover','Fill box — may crop'],['fill','Stretch to box']])+slider('brandGap','Space between logo and words',0,240,'px');
if(k==='eyebrow')return slider('eyebrowSize','Hero small line size',8,22,'px')+slider('eyebrowSpacing','Hero small line letter spacing',0,90,'% em');
if(k==='heroTitle1'||k==='heroTitle2')return slider('heroTitleSize','Hero heading size',34,150,'px')+slider('heroTitleLH','Hero heading line height',85,160,'%');
if(k==='heroMeta')return '<label>Airport price $</label><input type="number" data-set="priceAirport" value="'+S.priceAirport+'">';
return '';}
function focusField(){if(!focusCtl)return '';
const head=t=>'<h3 style="margin-top:14px">🎯 '+t+' — its controls</h3><p class="hint">You tapped this part, so its sliders are right here at the front. Everything else is still below.</p>';
if(focusCtl.type==='top'){const rel=relatedTopSliders(focusCtl.k);
return head(topLabel(focusCtl.k))+(rel?'<div class="imgCfg">'+rel+'</div>':'')+topPartField();}
if(focusCtl.type==='fleet'){const n={fleet1:'Car 1 photo',fleet2:'Car 2 photo',fleet3:'Car 3 photo'}[focusCtl.k];
return head(n)+imgField(focusCtl.k+'Image',n);}
if(focusCtl.type==='extra'){const i=Number(focusCtl.k),e=extraPics()[i];
if(e)return head('Extra pic '+(i+1))+extraOneField(e,i);}
if(focusCtl.type==='text'){const k=focusCtl.k,l=(TEXTF.find(e=>e[0]===k)||[])[1]||k;
return head(l)+'<label>'+l+'</label>'+(k==='heroSub'||k.endsWith('Desc')?'<textarea rows="3" data-text="'+k+'">'+esc(curText(k))+'</textarea>':'<input type="text" data-text="'+k+'" value="'+esc(curText(k))+'">')+
'<h3>Fonts</h3>'+fontField('headingFont','Heading font')+fontField('bodyFont','Body font');}
if(focusCtl.type==='price'){const m={airport:['priceAirport','Airport price $'],hourly:['priceHourly','Hourly price $/hr'],wedding:['priceWedding','Wedding price $']}[focusCtl.k];
return head(m[1])+'<label>'+m[1]+'</label><input type="number" data-set="'+m[0]+'" value="'+S[m[0]]+'"><label>Phone</label><input type="text" autocomplete="tel" data-set="phone" value="'+esc(S.phone)+'"><label>Email</label><input type="email" data-set="email" value="'+esc(S.email)+'">';}
if(focusCtl.type==='header')return head('Top box')+'<div class="imgCfg">'+
slider('headerHeight','Top box height (0 = auto)',0,520,'px')+slider('headerPadY','Top box padding top / bottom',0,200,'px')+slider('headerPadX','Top box padding sides',0,20,'% screen')+slider('headerGap','Space between logo-words / menu / numbers',0,240,'px')+
selSet('headerJustify','Top parts spread',[['space-between','Spread out'],['flex-start','Left'],['center','Center'],['flex-end','Right'],['space-around','Even space']])+
selSet('headerAlign','Top parts vertical position',[['center','Middle'],['flex-start','Top'],['flex-end','Bottom'],['stretch','Stretch full height']])+
slider('headerRadius','Top box corner roundness',0,120,'px')+slider('headerBorderW','Top box bottom line thickness',0,16,'px')+color('headerBorderColor','Top box line color')+
slider('headerBlur','Top box glass blur',0,50,'px')+slider('headerShadow','Top box shadow strength',0,100,'%')+slider('headerOpacity','Top box opacity (see-through)',0,100,'%')+color('headerBg','Top box background color')+
slider('heroPadTop','Space below top box (hero starts)',0,700,'px')+'</div>';
if(focusCtl.type==='hero')return head('Hero (top section)')+'<div class="imgCfg">'+
slider('heroH','Hero height',55,120,'% screen')+slider('heroPadTop','Hero top space',0,700,'px')+slider('sectionPad','Section spacing',30,180,'px')+'</div>'+imgField('heroImage','Hero photo (top of page)');
if(focusCtl.type==='footer')return head('Footer')+'<label>Address</label><input type="text" data-text="address" value="'+esc(curText('address'))+'"><label>Phone</label><input type="text" autocomplete="tel" data-set="phone" value="'+esc(S.phone)+'"><label>Email</label><input type="email" data-set="email" value="'+esc(S.email)+'">';
if(focusCtl.type==='contact')return head('Prices & contact')+
'<label>Airport price $</label><input type="number" data-set="priceAirport" value="'+S.priceAirport+'"><label>Hourly price $/hr</label><input type="number" data-set="priceHourly" value="'+S.priceHourly+'"><label>Wedding price $</label><input type="number" data-set="priceWedding" value="'+S.priceWedding+'"><label>Phone</label><input type="text" autocomplete="tel" data-set="phone" value="'+esc(S.phone)+'"><label>Email</label><input type="email" data-set="email" value="'+esc(S.email)+'">';
return head(focusCtl.label||'This box')+'<div class="imgCfg">'+
slider('sectionPad','Section spacing',30,180,'px')+slider('cardPad','Card padding',14,64,'px')+slider('cardRadius','Card corner roundness',0,32,'px')+slider('pageW','Page width',900,1400,'px')+slider('heroH','Hero height',55,120,'% screen')+'</div>'+
color('gold','Gold / accent')+color('gold2','Light gold')+color('cream','Page background')+color('ink','Text color');}
let lastFocusKey='',lastFocusAt=0;
function openFocus(fc){const fk=fc.type+':'+(fc.k||fc.label||''),now=Date.now();
/* pointerup tap + the click after it both land here — open once. */
if(fk===lastFocusKey&&now-lastFocusAt<700){$('adminPanel').scrollTop=0;return;}
lastFocusKey=fk;lastFocusAt=now;
focusCtl=fc;
if(fc.type==='top'){selectedTop=fc.k;setActiveEdit('top',fc.k);markTopSel();}
else if(fc.type==='extra'){selectedExtra=Number(fc.k);setActiveEdit('extra',selectedExtra);markExtraSel();}
else setActiveEdit(fc.type,fc.k||fc.label);
if(panelIsOpen())buildPanel();else setPanel(true);
$('adminPanel').scrollTop=0;positionHandles();
requestAnimationFrame(()=>{$('adminPanel').scrollTop=0;});}
function queueFocus(fc){clearTimeout(focusTimer);focusTimer=setTimeout(()=>openFocus(fc),240);}
function panelIsOpen(){return $('adminPanel').style.display==='block';}
function setPanel(open){const pn=$('adminPanel');pn.style.display=open?'block':'none';
document.body.classList.toggle('panelOpen',!!open);
if(open)buildPanel();positionHandles();}
function buildPanel(){const _pn=$('adminPanel'),_sc=_pn?_pn.scrollTop:0;
$('adminPanel').innerHTML=
'<div id="panelHead"><span class="grab"></span><b>⚙ Settings — top stays visible</b>'+
'<button type="button" data-paneltall="1">'+(_pn.classList.contains('panelTall')?'⤡ Smaller':'⤢ Bigger')+'</button>'+
'<button type="button" data-panelhide="1">▼ Hide</button></div>'+
focusField()+bottomField()+deletedField()+topBoxField()+topField()+'<h3>Fonts</h3>'+
fontField('headingFont','Heading font')+fontField('bodyFont','Body font')+
'<h3>Top writings — header &amp; hero</h3><div class="imgCfg"><p class="hint" style="margin:0 0 6px">Fix the header/top brand words here. Sizes shrink automatically on small phones so the logo, words and call button never overlap or mangle.</p>'+
slider('brandSize','Header brand size — First Town Car / ABM Limo',8,140,'px')+
slider('brandSpacing','Header brand letter spacing',-5,40,'% em')+
slider('brandLH','Header brand line height',85,180,'%')+
slider('brandSubSize','Header small line size — Denver · Open 24 Hours',6,70,'px')+
slider('brandSubSpacing','Header small line letter spacing',0,80,'% em')+
slider('brandGap','Space between logo and words',0,240,'px')+
'<label>Logo + words layout</label><select data-set="brandLayout"><option value="row" '+(S.brandLayout!=='column'?'selected':'')+'>Side by side</option><option value="column" '+(S.brandLayout==='column'?'selected':'')+'>Logo above words</option></select>'+
'<label style="display:flex;gap:10px;align-items:center;text-transform:none;letter-spacing:0;font-size:16px;margin-top:16px"><input type="checkbox" data-brand-text="1" '+(S.brandTextShow!==false?'checked':'')+' style="width:22px;height:22px;margin:0"> Show header words next to logo</label>'+
slider('callSize','Call button text size',8,56,'px')+
slider('heroTitleSize','Hero heading size — Arrive like you mean it',34,150,'px')+
slider('heroTitleLH','Hero heading line height',85,160,'%')+
slider('eyebrowSize','Hero small line size',8,22,'px')+
slider('eyebrowSpacing','Hero small line letter spacing',0,90,'% em')+
'<button type="button" class="rmBtn" data-toprst="1">Reset top writings</button></div>'+
'<h3>Colors — original black / gold / cream</h3><button type="button" class="rmBtn" data-colorrst="1" style="font-size:16px;font-weight:700;color:#8a6a2f">↩ Restore original elegant colors</button>'+color('gold','Gold / accent')+color('gold2','Light gold')+color('cream','Page background')+color('ink','Text color')+color('headerBg','Header color')+
'<h3>Box sizes & layout</h3>'+slider('heroH','Hero height',55,120,'% screen')+slider('sectionPad','Section spacing',30,180,'px')+slider('cardPad','Card padding',14,64,'px')+slider('cardRadius','Card corner roundness',0,32,'px')+slider('pageW','Page width',900,1400,'px')+
logoField()+'<h3>Images</h3>'+imgField('heroImage','Hero photo (top of page)')+imgField('fleet1Image','Car 1 photo')+imgField('fleet2Image','Car 2 photo')+imgField('fleet3Image','Car 3 photo')+extraPicsField()+
'<h3>Prices & contact</h3>'+
'<label>Airport price $</label><input type="number" data-set="priceAirport" value="'+S.priceAirport+'">'+
'<label>Hourly price $/hr</label><input type="number" data-set="priceHourly" value="'+S.priceHourly+'">'+
'<label>Wedding price $</label><input type="number" data-set="priceWedding" value="'+S.priceWedding+'">'+
'<label>Phone</label><input type="text" autocomplete="tel" data-set="phone" placeholder="(720) 364-2002 / (720) 000-0000" value="'+esc(S.phone)+'">'+
'<small style="display:block;color:#8a7f6d;margin:-4px 0 8px">Two numbers OK — separate with a slash, e.g. (720) 364-2002 / (720) 000-0000. Both show as separate gold buttons, and each number is separately tappable.</small>'+
'<label>Email</label><input type="email" data-set="email" value="'+esc(S.email)+'">'+
'<h3>Words on the page</h3>'+TEXTF.map(([k,l])=>'<label>'+l+'</label>'+(k==='heroSub'||k.endsWith('Desc')?'<textarea rows="3" data-text="'+k+'">'+esc(curText(k))+'</textarea>':'<input type="text" data-text="'+k+'" value="'+esc(curText(k))+'">')).join('')+
'<p style="color:#8a7f6d;line-height:1.6">Changes show live on the page behind this panel. Tap <b>Save</b> up top to keep them for visitors.</p>';
apply();
$('adminPanel').querySelectorAll('[data-set]').forEach(el=>{
const upd=()=>{let v=el.value;if(el.type==='range'||el.type==='number')v=Number(v);
S[el.dataset.set]=v;
document.querySelectorAll('[data-set="'+el.dataset.set+'"]').forEach(o=>{if(o!==el)o.value=v;});
if(el.tagName==='SELECT')el.style.fontFamily="'"+v+"'";
if(el.dataset.set==='headingFont'||el.dataset.set==='bodyFont'){loadFonts([v]);document.querySelectorAll('[data-fontprev="'+el.dataset.set+'"]').forEach(p=>p.style.fontFamily="'"+v+"'");}
apply();};
el.addEventListener('input',upd);el.addEventListener('change',upd);});
$('adminPanel').querySelectorAll('[data-text]').forEach(el=>el.addEventListener('input',()=>{S.texts[el.dataset.text]=el.value;document.querySelectorAll('[data-text="'+el.dataset.text+'"],[data-topwords="'+el.dataset.text+'"]').forEach(o=>{if(o!==el)o.value=el.value;});apply();}));
$('adminPanel').querySelectorAll('[data-img]').forEach(el=>el.addEventListener('change',()=>uploadImg(el)));
$('adminPanel').querySelectorAll('[data-rmimg]').forEach(el=>el.onclick=()=>{S[el.dataset.rmimg]='';apply();buildPanel();});

$('adminPanel').querySelectorAll('[data-extra-multi]').forEach(el=>el.addEventListener('change',()=>uploadExtra(el,-1)));
$('adminPanel').querySelectorAll('[data-extra-img]').forEach(el=>el.addEventListener('change',()=>uploadExtra(el,Number(el.dataset.extraImg))));
$('adminPanel').querySelectorAll('[data-extra-add]').forEach(el=>el.onclick=()=>{extraPics().push({id:'x'+Date.now(),url:'',show:true,fit:'contain',zoom:100,x:0,y:0,boxW:100,boxH:260,opacity:100,free:false,fx:10,fy:0,fw:60});apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-extra-del]').forEach(el=>el.onclick=()=>{extraPics().splice(Number(el.dataset.extraDel),1);clearEditSelection(false);focusCtl=null;apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-extra-rm]').forEach(el=>el.onclick=()=>{extraPics()[Number(el.dataset.extraRm)].url='';clearEditSelection(false);focusCtl=null;apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-extra-show]').forEach(el=>el.addEventListener('change',()=>{extraPics()[Number(el.dataset.extraShow)].show=el.checked;apply();}));
$('adminPanel').querySelectorAll('[data-extra-unfree]').forEach(el=>el.onclick=()=>{const e=extraPics()[Number(el.dataset.extraUnfree)];e.free=false;apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-extra-freebtn]').forEach(el=>el.onclick=()=>{const i=Number(el.dataset.extraFreebtn),e=extraPics()[i];
e.free=true;e.fx=10;e.fy=Math.round(window.scrollY+170);if(!e.fw)e.fw=60;selectedExtra=i;setActiveEdit('extra',i);apply();markExtraSel();buildPanel();
alert('Extra pic '+(i+1)+' is on the page — drag it anywhere you want, pinch to resize, then tap Save.');});
$('adminPanel').querySelectorAll('[data-extra-use]').forEach(el=>el.onclick=()=>{const[i,k]=el.dataset.extraUse.split(':');S[k]=extraPics()[Number(i)].url;apply();buildPanel();alert('Pic set as '+({heroImage:'Hero photo',fleet1Image:'Car 1 photo',fleet2Image:'Car 2 photo',fleet3Image:'Car 3 photo',logoImage:'Logo'}[k])+' — tap Save to keep it.');});
$('adminPanel').querySelectorAll('[data-extra-cfg]').forEach(el=>{const[i,prop]=el.dataset.extraCfg.split(':');
const upd=()=>{extraPics()[Number(i)][prop]=prop==='fit'?el.value:Number(el.value);
document.querySelectorAll('[data-extra-cfg="'+el.dataset.extraCfg+'"]').forEach(o=>{if(o!==el)o.value=el.value;});apply();};
el.addEventListener('input',upd);el.addEventListener('change',upd);});
$('adminPanel').querySelectorAll('[data-cfg]').forEach(el=>{const[key,prop]=el.dataset.cfg.split(':');
const upd=()=>{cfg(key)[prop]=prop==='fit'?el.value:Number(el.value);
document.querySelectorAll('[data-cfg="'+el.dataset.cfg+'"]').forEach(o=>{if(o!==el)o.value=el.value;});apply();};
el.addEventListener('input',upd);el.addEventListener('change',upd);});
$('adminPanel').querySelectorAll('[data-imgopacity]').forEach(el=>{const key=el.dataset.imgopacity;
const upd=()=>{const v=Math.max(0,Math.min(100,Number(el.value)||0));if(key==='hero')topCfg('heroImage').opacity=v;else cfg(key).opacity=v;
document.querySelectorAll('[data-imgopacity="'+key+'"]').forEach(o=>{if(o!==el)o.value=v;});
if(key==='hero')document.querySelectorAll('[data-topprop="opacity"]').forEach(o=>o.value=v);apply();};
el.addEventListener('input',upd);el.addEventListener('change',upd);});
$('adminPanel').querySelectorAll('[data-logo]').forEach(el=>{const prop=el.dataset.logo;
const upd=()=>{logoCfg()[prop]=Number(el.value);
document.querySelectorAll('[data-logo="'+prop+'"]').forEach(o=>{if(o!==el)o.value=el.value;});apply();};
el.addEventListener('input',upd);el.addEventListener('change',upd);});
$('adminPanel').querySelectorAll('[data-logo-show]').forEach(el=>el.addEventListener('change',()=>{logoCfg()[el.dataset.logoShow]=el.checked;topCfg(el.dataset.logoShow==='showHeader'?'logoHeader':'logoHero').show=el.checked;apply();}));
$('adminPanel').querySelectorAll('[data-brand-text]').forEach(el=>el.addEventListener('change',()=>{S.brandTextShow=el.checked;apply();}));
$('adminPanel').querySelectorAll('[data-colorrst]').forEach(el=>el.onclick=()=>{Object.assign(S,{gold:DEF.gold,gold2:DEF.gold2,cream:DEF.cream,ink:DEF.ink,headerBg:DEF.headerBg});apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-toprst]').forEach(el=>el.onclick=()=>{Object.assign(S,{brandSize:24,brandSubSize:10,brandSpacing:4,brandSubSpacing:42,brandLH:110,brandGap:14,brandLayout:'row',brandTextShow:true,callSize:12,heroTitleSize:104,heroTitleLH:102,eyebrowSize:11,eyebrowSpacing:50});apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-logorst]').forEach(el=>el.onclick=()=>{S.logoCfg={...LOGODEF};apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-topsel]').forEach(el=>el.onclick=()=>openFocus({type:'top',k:el.dataset.topsel}));
$('adminPanel').querySelectorAll('[data-topprop]').forEach(el=>{const prop=el.dataset.topprop;
const upd=()=>{topCfg(selectedTop)[prop]=Number(el.value);
document.querySelectorAll('[data-topprop="'+prop+'"]').forEach(o=>{if(o!==el)o.value=el.value;});
if(prop==='opacity'&&selectedTop==='heroImage')document.querySelectorAll('[data-imgopacity="hero"]').forEach(o=>o.value=el.value);apply();};
el.addEventListener('input',upd);el.addEventListener('change',upd);});
$('adminPanel').querySelectorAll('[data-topdel]').forEach(el=>el.onclick=()=>toggleDeleteTop(selectedTop));
$('adminPanel').querySelectorAll('[data-topshow]').forEach(el=>el.addEventListener('change',()=>{topCfg(selectedTop).show=el.checked;
if(selectedTop==='logoHeader')logoCfg().showHeader=el.checked;if(selectedTop==='logoHero')logoCfg().showHero=el.checked;apply();}));
$('adminPanel').querySelectorAll('[data-topfont]').forEach(el=>el.addEventListener('change',()=>{topCfg(selectedTop).font=el.value;el.style.fontFamily=el.value?"'"+el.value+"'":'';if(el.value)loadFonts([el.value]);apply();}));
$('adminPanel').querySelectorAll('[data-topweight]').forEach(el=>el.addEventListener('change',()=>{topCfg(selectedTop).weight=el.value;apply();}));
$('adminPanel').querySelectorAll('[data-topcolor]').forEach(el=>el.addEventListener('input',()=>{topCfg(selectedTop).color=el.value;apply();}));
$('adminPanel').querySelectorAll('[data-topcolorrst]').forEach(el=>el.onclick=()=>{topCfg(selectedTop).color='';apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-topalign]').forEach(el=>el.onclick=()=>{topCfg(selectedTop).align=el.dataset.topalign;apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-topwrap]').forEach(el=>el.addEventListener('change',()=>{topCfg(selectedTop).wrap=el.value;apply();}));
$('adminPanel').querySelectorAll('[data-topwords]').forEach(el=>el.addEventListener('input',()=>{S.texts[el.dataset.topwords]=el.value;apply();
document.querySelectorAll('[data-text="'+el.dataset.topwords+'"],[data-topwords="'+el.dataset.topwords+'"]').forEach(o=>{if(o!==el)o.value=el.value;});}));
$('adminPanel').querySelectorAll('[data-linebtn]').forEach(el=>el.onclick=()=>{const ek=TOPEDIT[selectedTop];if(!ek)return;let t=curText(ek);
if(el.dataset.linebtn==='sentences'){t=t.replace(/\s*\n\s*/g,' ').replace(/([.!?])\s+/g,'$1\n').replace(/\s+—\s+/g,'\n— ').trim();}
else if(el.dataset.linebtn==='oneline'){t=t.replace(/\s*\n\s*/g,' ').trim();topCfg(selectedTop).wrap='nowrap';}
else if(el.dataset.linebtn==='break'){t=t.replace(/\n+$/,'')+'\n';}
else if(el.dataset.linebtn==='inline'){startInlineEdit(selectedTop);return;}
S.texts[ek]=t;apply();buildPanel();});
$('adminPanel').querySelectorAll('[data-topelrst]').forEach(el=>el.onclick=()=>{S.topCfg[selectedTop]={...TOPDEF};
if(selectedTop==='logoHeader'){Object.assign(logoCfg(),{showHeader:true,headerSize:86,headerX:0,headerY:0});}
if(selectedTop==='logoHero'){Object.assign(logoCfg(),{showHero:true,heroSize:260,heroX:0,heroY:0});}
apply();buildPanel();});
markTopSel();_pn.scrollTop=_sc;
$('adminPanel').querySelectorAll('[data-panelhide]').forEach(el=>el.onclick=()=>setPanel(false));
$('adminPanel').querySelectorAll('[data-paneltall]').forEach(el=>el.onclick=()=>{_pn.classList.toggle('panelTall');el.textContent=_pn.classList.contains('panelTall')?'⤡ Smaller':'⤢ Bigger';positionHandles();});
$('adminPanel').querySelectorAll('[data-arrange]').forEach(el=>el.onclick=()=>setArrange(true));
$('adminPanel').querySelectorAll('[data-preview]').forEach(el=>el.onclick=()=>setPreview(true));
$('adminPanel').querySelectorAll('[data-movehero]').forEach(el=>el.onclick=()=>{selectedTop='heroImage';markTopSel();setArrange(true);});
$('adminPanel').querySelectorAll('[data-premium]').forEach(el=>el.onclick=()=>premiumLayout());
$('adminPanel').querySelectorAll('[data-topundo]').forEach(el=>el.onclick=()=>undoTop());
$('adminPanel').querySelectorAll('[data-snap]').forEach(el=>el.addEventListener('change',()=>{snapOn=el.checked;hideGuides();}));
$('adminPanel').querySelectorAll('[data-layer]').forEach(el=>el.onclick=()=>moveLayer(Number(el.dataset.layer)));
$('adminPanel').querySelectorAll('[data-cfgrst]').forEach(el=>el.onclick=()=>{S.imgCfg[el.dataset.cfgrst]={...CFGDEF[el.dataset.cfgrst]};apply();buildPanel();});
}
function isHeic(f){return /heic|heif/i.test(f.type||'')||/\.(heic|heif)$/i.test(f.name||'');}
let heicLib=null;
function loadHeicLib(){if(window.heic2any)return Promise.resolve();if(!heicLib)heicLib=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js';sc.onload=()=>window.heic2any?res():rej(new Error('HEIC converter did not load'));sc.onerror=()=>rej(new Error('HEIC converter could not load — check connection, or save the photo as JPG first'));document.head.appendChild(sc);});return heicLib;}
async function decodeImg(blob){
if(window.createImageBitmap){try{return await createImageBitmap(blob,{imageOrientation:'from-image'});}catch(e){try{return await createImageBitmap(blob);}catch(e2){}}}
return new Promise((res,rej)=>{const img=new Image();const url=URL.createObjectURL(blob);
img.onload=()=>{URL.revokeObjectURL(url);if(!img.naturalWidth)img.width=1600;if(!img.naturalHeight)img.height=1067;res(img);};
img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('could not read that image'));};img.src=url;});}
function canvasHasAlpha(c){try{const x=c.getContext('2d');const d=x.getImageData(0,0,c.width,c.height).data;
for(let i=3;i<d.length;i+=64)if(d[i]<250)return true;return false;}catch(e){return false;}}
async function shrink(file,keepLogo){
let src=file,img;
try{img=await decodeImg(src);}
catch(e){if(!isHeic(file))throw new Error('That format could not be read here. Use PNG, JPG, WebP, GIF, HEIC, AVIF, BMP or SVG.');
await loadHeicLib();let out=await window.heic2any({blob:file,toType:'image/jpeg',quality:.9});
if(Array.isArray(out))out=out[0];src=out;img=await decodeImg(src);}
const iw=img.width||img.naturalWidth,ih=img.height||img.naturalHeight;
if(!iw||!ih)throw new Error('That image has no readable size.');
const maybeAlpha=/png|webp|gif|svg|avif|bmp/i.test(file.type||'')||/\.(png|webp|gif|svg|avif|bmp)$/i.test(file.name||'');
/* Logo: keep true transparency as PNG and trim empty transparent edges,
   so a transparent PNG logo places cleanly with no box/background. */
let crop={x:0,y:0,w:iw,h:ih};
if(keepLogo){
const probe=document.createElement('canvas');const ps=Math.min(1,800/Math.max(iw,ih));
probe.width=Math.max(1,Math.round(iw*ps));probe.height=Math.max(1,Math.round(ih*ps));
const px=probe.getContext('2d');px.drawImage(img,0,0,probe.width,probe.height);
try{const d=px.getImageData(0,0,probe.width,probe.height).data;let minX=probe.width,minY=probe.height,maxX=-1,maxY=-1;
for(let yy=0;yy<probe.height;yy++)for(let xx=0;xx<probe.width;xx++){if(d[(yy*probe.width+xx)*4+3]>8){if(xx<minX)minX=xx;if(xx>maxX)maxX=xx;if(yy<minY)minY=yy;if(yy>maxY)maxY=yy;}}
if(maxX>=minX&&maxY>=minY){const pad=4;minX=Math.max(0,minX-pad);minY=Math.max(0,minY-pad);maxX=Math.min(probe.width-1,maxX+pad);maxY=Math.min(probe.height-1,maxY+pad);
crop={x:minX/ps,y:minY/ps,w:(maxX-minX+1)/ps,h:(maxY-minY+1)/ps};}}catch(e){}}
for(const extra of [1,.85,.7,.55,.42,.32]){
const maxDim=keepLogo?1400:1600;
const sc=Math.min(1,maxDim/Math.max(crop.w,crop.h))*extra;
const c=document.createElement('canvas');c.width=Math.max(1,Math.round(crop.w*sc));c.height=Math.max(1,Math.round(crop.h*sc));
const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
x.drawImage(img,crop.x,crop.y,crop.w,crop.h,0,0,c.width,c.height);
const alpha=maybeAlpha&&canvasHasAlpha(c);
let dataUrl,ext;
if(keepLogo){dataUrl=c.toDataURL('image/png');ext='png';}
else if(alpha){dataUrl=c.toDataURL('image/png');ext='png';}
else{const x2=c.getContext('2d');x2.globalCompositeOperation='destination-over';x2.fillStyle='#ffffff';x2.fillRect(0,0,c.width,c.height);
dataUrl=c.toDataURL('image/jpeg',.85);ext='jpg';}
if(dataUrl.length<=3800000||extra===.32)return{dataUrl,ext};}
throw new Error('That image is too large even after shrinking.');}
async function uploadImg(el){const f=el.files&&el.files[0];if(!f)return;pushTopUndo();const btn=el.closest('.upBtn');btn.firstChild.textContent='Converting & uploading… ';
try{const out=await shrink(f,el.dataset.img==='logoImage');
const name=(f.name||'photo').replace(/\.[^.]*$/,'')+'.'+out.ext;
const r=await fetch('/api/upload',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pin,dataUrl:out.dataUrl,name})});
const d=await r.json();if(!r.ok)throw new Error(d.error||'upload failed');
S[el.dataset.img]=d.url;apply();buildPanel();alert((el.dataset.img==='logoImage'?'Logo added — drag it on the page to move it, then tap Save below to keep it.':'Photo added — tap Save below to keep it.'));}
catch(e){alert('Upload failed: '+e.message);buildPanel();}}

async function uploadExtra(el,slot){const files=[...(el.files||[])];if(!files.length)return;pushTopUndo();
const btn=el.closest('.upBtn');if(btn&&btn.firstChild)btn.firstChild.textContent='Converting & uploading '+files.length+' pic'+(files.length>1?'s':'')+'… ';
try{const urls=[];
for(const f of files){const out=await shrink(f,false);
const name=(f.name||'extra-pic').replace(/\.[^.]*$/,'')+'.'+out.ext;
const r=await fetch('/api/upload',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pin,dataUrl:out.dataUrl,name})});
const d=await r.json();if(!r.ok)throw new Error(d.error||'upload failed');urls.push(d.url);}
const list=extraPics();let at=slot;
urls.forEach(u=>{if(at>=0&&list[at]&&!list[at].url){list[at].url=u;list[at].show=true;at=-1;}
else if(at>=0&&list[at]){list[at].url=u;list[at].show=true;at=-1;}
else list.push({id:'x'+Date.now()+Math.floor(Math.random()*9999),url:u,show:true,fit:'contain',zoom:100,x:0,y:0,boxW:100,boxH:260,opacity:100,free:!!el.dataset.float,fx:20,fy:Math.max(0,Math.round(window.scrollY+140)),fw:60});});
clearEditSelection(false);focusCtl=null;apply();buildPanel();alert(urls.length+' extra pic'+(urls.length>1?'s':'')+' loaded — drag it anywhere, then tap Save to keep '+(urls.length>1?'them':'it')+'.');}
catch(e){alert('Upload failed: '+e.message);buildPanel();}}
(function(){const b=document.getElementById('floatUpload'),inp=document.getElementById('floatUploadInput');if(!b||!inp)return;b.onclick=()=>inp.click();inp.addEventListener('change',()=>{inp.dataset.float='1';uploadExtra(inp,-1);inp.value='';});})();
/* Drag to position / pinch to zoom each picture separately (owner edit only).
   Fluid touch: finger delta maps 1:1 to the picture, pinch zooms around the
   moving centroid, rendering is direct (no full apply / panel rebuild mid-drag). */
function renderFleetImg(key){const box=document.querySelector('[data-fleet="'+key+'"]');if(!box)return;
const img=box.querySelector('img');if(!img)return;const c=cfg(key);
img.style.objectFit=c.fit;img.style.opacity=c.opacity/100;img.style.transform='translate('+c.x+'%,'+c.y+'%) scale('+(c.zoom/100)+')';}
function syncCfgInputs(key){const c=cfg(key);
document.querySelectorAll('[data-cfg^="'+key+':"]').forEach(o=>{const prop=o.dataset.cfg.split(':')[1];
if(c[prop]!=null&&prop!=='fit')o.value=Math.round(c[prop]);});}
function dragImg(el,key,boxEl){if(!el)return;const pts=new Map();let start=null,raf=0,tapCand=null;
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
const centroid=()=>{const v=[...pts.values()];return{x:v.reduce((s,p)=>s+p.x,0)/v.length,y:v.reduce((s,p)=>s+p.y,0)/v.length};};
const spread=()=>{const v=[...pts.values()];return v.length===2?Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y):0;};
const snapStart=()=>{const c=cfg(key),r=(boxEl||el).getBoundingClientRect(),cen=centroid();
start={cx:c.x,cy:c.y,zoom:c.zoom,w:Math.max(1,r.width),h:Math.max(1,r.height),px:cen.x,py:cen.y,d:spread()};};
el.addEventListener('pointerdown',e=>{if(!document.body.classList.contains('adminOn')||document.body.classList.contains('previewOn'))return;
if(key==='hero'&&!S.heroImage)return;if(key!=='hero'&&!S[key+'Image'])return;setActiveEdit('fleet',key);
e.preventDefault();e.stopPropagation();
try{el.setPointerCapture(e.pointerId);}catch(err){}
pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
tapCand=pts.size===1?{id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now()}:null;snapStart();});
el.addEventListener('pointermove',e=>{if(tapCand&&!start&&Math.hypot(e.clientX-tapCand.x,e.clientY-tapCand.y)>10)clearTimeout(el._holdT);if(!start||!pts.has(e.pointerId))return;e.preventDefault();
pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(raf)return;raf=requestAnimationFrame(()=>{raf=0;if(!start)return;const c=cfg(key),cen=centroid();
let _dx=cen.x-start.px,_dy=cen.y-start.py;const _dist=Math.hypot(_dx,_dy);
if(pts.size===1&&_dist<4)return;
if(pts.size===2&&start.d>0&&Math.abs(spread()-start.d)>=12)c.zoom=clamp(Math.round(start.zoom*spread()/start.d),40,300);
c.x=clamp(start.cx+_dx/start.w*100,-120,120);
c.y=clamp(start.cy+_dy/start.h*100,-120,120);
renderFleetImg(key);});});
const end=e=>{
/* Tap = focus its sliders. Done on pointerup, not click: pointerdown is
   cancelled for dragging, so iOS may never deliver the click. */
const wasTap=e.type==='pointerup'&&tapCand&&tapCand.id===e.pointerId&&tapMoved<=18&&
Math.hypot(e.clientX-tapCand.x,e.clientY-tapCand.y)<=18&&Date.now()-tapCand.t<=1200;
if(!pts.has(e.pointerId)){tapCand=null;if(wasTap)queueFocus({type:'fleet',k:key});return;}
pts.delete(e.pointerId);
if(pts.size)snapStart();
else{start=null;tapCand=null;syncCfgInputs(key);if(wasTap)queueFocus({type:'fleet',k:key});}};
el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);}
['fleet1','fleet2','fleet3'].forEach(k=>dragImg(document.querySelector('[data-fleet="'+k+'"]'),k,document.querySelector('[data-fleet="'+k+'"]')));
/* Extra pics anywhere (Master 2026-12-27): finger-drag a shown extra pic
   to ANY position on the page, pinch to resize. Dragging a gallery pic
   pulls it out of the gallery into free placement; position is saved in
   settings.extraPics (fx % across, fy px down, fw % wide) and renders
   identically in Edit, Preview and visitor. Tap still opens its controls.
   touch-action:none on the pic means the page never scrolls mid-drag;
   holding near the screen edge auto-scrolls so he can reach anywhere. */
(function(){const pts=new Map();let drag=null,raf=0;
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
const centroid=()=>{const v=[...pts.values()];return{x:v.reduce((s,p)=>s+p.x,0)/v.length,y:v.reduce((s,p)=>s+p.y,0)/v.length};};
const spread=()=>{const v=[...pts.values()];return v.length===2?Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y):0;};
function paint(){if(!drag)return;const e=extraPics()[drag.i];if(!e)return;
const box=document.querySelector('.extraFreeBox[data-extra-idx="'+drag.i+'"]');
if(box){box.style.left=e.fx+'%';box.style.top=e.fy+'px';box.style.width=e.fw+'%';}}
function update(){if(!drag||!pts.size)return;let e=extraPics()[drag.i];if(!e)return;
const cen=centroid(),docW=Math.max(1,document.documentElement.clientWidth);
const dx=cen.x-drag.px,dy=(cen.y+window.scrollY)-drag.pyDoc;
if(!drag.moved&&pts.size===1&&Math.hypot(dx,dy)<7)return;
if(!drag.moved){drag.moved=true;pushTopUndo();
if(!e.free){e.free=true;e.fw=clamp(drag.rectW/docW*100,2,300);
e.fx=clamp(drag.rectL/docW*100,-290,98);e.fy=Math.max(-2000,Math.round(drag.rectT+drag.startScroll));
drag.fx=e.fx;drag.fy=e.fy;drag.fw=e.fw;apply();markExtraSel();
e=extraPics()[drag.i];/* apply() re-normalizes settings into fresh objects */}}
e.fx=clamp(drag.fx+dx/docW*100,-290,98);
e.fy=clamp(Math.round(drag.fy+dy),-2000,60000);
if(pts.size===2&&drag.d0>0)e.fw=clamp(drag.fw*spread()/drag.d0,2,300);
paint();}
function autoScroll(){raf=0;if(!drag||!pts.size)return;
const cen=centroid(),edge=Math.min(260,window.innerHeight*.38);let target=0;
if(cen.y<edge){const t=(edge-cen.y)/edge;target=-Math.round(4+38*t*t);}
else if(cen.y>window.innerHeight-edge){const t=(cen.y-(window.innerHeight-edge))/edge;target=Math.round(4+38*t*t);}
drag.vel=(drag.vel||0)+(target-(drag.vel||0))*.35;
if(Math.abs(drag.vel)>.4){if(!drag.moved&&Math.abs(target)>0){/* holding at edge starts the carry */}
window.scrollBy(0,drag.vel);if(drag.moved)update();}
raf=requestAnimationFrame(autoScroll);}
document.addEventListener('pointerdown',ev=>{
if(!document.body.classList.contains('adminOn')||document.body.classList.contains('previewOn'))return;
if(ev.target.closest&&ev.target.closest('#adminPanel,#adminBar,#arrangeBar,#topHandles,#topDelBtn,#delToast,#pinGate,#previewBar,#agentPanel,#agentBtn,#admShow,#floatUpload'))return;
if(drag){/* second finger = pinch, wherever it lands */
ev.preventDefault();ev.stopPropagation();lastExtraPointerAt=Date.now();
pts.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
const cen=centroid();drag.px=cen.x;drag.pyDoc=cen.y+window.scrollY;drag.d0=spread();
const cur=extraPics()[drag.i];drag.fx=cur.fx;drag.fy=cur.fy;drag.fw=cur.fw;return;}
/* Only the pic's actual (non-transparent) pixels capture the touch.
   Transparent areas and the layer itself never block: the tap/scroll
   reaches whatever is under/around the pic. */
const box=extraBoxAtPoint(ev.clientX,ev.clientY);if(!box)return;
const i=Number(box.dataset.extraIdx),e=extraPics()[i];if(!e||!e.url||!e.show)return;
ev.preventDefault();ev.stopPropagation();lastExtraPointerAt=Date.now();
pts.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
const r=box.getBoundingClientRect(),cen=centroid();
drag={i,moved:false,t:Date.now(),px:cen.x,pyDoc:cen.y+window.scrollY,d0:spread(),
fx:e.free?e.fx:0,fy:e.free?e.fy:0,fw:e.free?e.fw:60,
rectL:r.left,rectT:r.top,rectW:r.width,startScroll:window.scrollY};
selectedExtra=i;setActiveEdit('extra',i);markExtraSel();
if(!raf)raf=requestAnimationFrame(autoScroll);},true);
document.addEventListener('touchmove',ev=>{if(drag)ev.preventDefault();},{passive:false});
document.addEventListener('pointermove',ev=>{if(!drag||!pts.has(ev.pointerId))return;
ev.preventDefault();pts.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});update();},{passive:false});
const end=ev=>{if(!drag||!pts.has(ev.pointerId))return;
pts.delete(ev.pointerId);
if(pts.size){const cen=centroid(),cur=extraPics()[drag.i];
drag.px=cen.x;drag.pyDoc=cen.y+window.scrollY;drag.d0=spread();
drag.fx=cur.fx;drag.fy=cur.fy;drag.fw=cur.fw;return;}
lastExtraPointerAt=Date.now();lastExtraEndEvent=ev;const wasTap=!drag.moved&&ev.type==='pointerup'&&Date.now()-drag.t<=1200;
const i=drag.i,moved=drag.moved;drag=null;
if(raf){cancelAnimationFrame(raf);raf=0;}
if(moved){apply();markExtraSel();if(panelIsOpen())buildPanel();}
else if(wasTap){selectedExtra=i;markExtraSel();queueFocus({type:'extra',k:i});}};
document.addEventListener('pointerup',end,true);
document.addEventListener('pointercancel',end,true);})();
function startInlineEdit(k){const el=document.querySelector('[data-top="'+k+'"]');if(!el||!TOPEDIT[k])return;pushTopUndo();
setPanel(false);el.scrollIntoView({behavior:'auto',block:'center'});
el.contentEditable='true';el.focus();
try{const r=document.createRange();r.selectNodeContents(el);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);}catch(e){}
const done=()=>{el.removeEventListener('blur',done);el.contentEditable='false';
S.texts[TOPEDIT[k]]=el.innerText.replace(/\n{3,}/g,'\n\n').replace(/\s+$/,'');apply();setPanel(false);};
el.addEventListener('blur',done);
el.onkeydown=e=>{if(e.key==='Escape')el.blur();};}
/* ---------- Canvas top editor: free drag, snap guides, layers, handles ---------- */
function topLabel(k){return PART_LABELS[k]||k;}
function snapshotTop(){return JSON.stringify(S);}
function updateUndoBtns(){const n=topUndo.length;['admUndo','previewUndo'].forEach(id=>{const b=$(id);if(!b)return;b.disabled=!n;b.textContent=n?'↩ Undo ('+n+')':'↩ Undo';b.title=n?'Undo last change':'Nothing to undo yet';});
const ab=document.querySelector('[data-ab="undo"]');if(ab){ab.disabled=!n;ab.style.opacity=n?'':'0.45';}}
function pushTopUndo(){const snap=snapshotTop();if(topUndo[topUndo.length-1]===snap)return;topUndo.push(snap);if(topUndo.length>50)topUndo.shift();updateUndoBtns();}
function undoTop(){const snap=topUndo.pop();if(!snap){updateUndoBtns();return;}S=JSON.parse(snap);clearEditSelection(false);focusCtl=null;apply();markTopSel();
if(panelIsOpen())buildPanel();updateArrangeBar();updateUndoBtns();positionHandles();}
/* Undo covers Settings too: one snapshot per control edit (not per slider
   tick / keystroke), taken before the change. Main-bar Undo stays visible. */
let undoArmEl=null;
function armUndo(el){if(!el||undoArmEl===el)return;undoArmEl=el;pushTopUndo();}
document.addEventListener('focusin',e=>{const el=e.target.closest&&e.target.closest('#adminPanel input,#adminPanel select,#adminPanel textarea');if(el)armUndo(el);});
document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('#adminPanel input,#adminPanel select,#adminPanel textarea');if(el)armUndo(el);},true);
document.addEventListener('pointerup',()=>{if(undoArmEl&&/range|color|checkbox|file/.test(undoArmEl.type||''))setTimeout(()=>{undoArmEl=null;},0);});
document.addEventListener('change',e=>{if(undoArmEl===e.target&&e.target.tagName==='SELECT')undoArmEl=null;});
document.addEventListener('focusout',e=>{if(undoArmEl===e.target)undoArmEl=null;});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#adminPanel button');if(!b)return;
if(b.matches('[data-preview],[data-arrange],[data-movehero],[data-topsel],[data-panelhide],[data-paneltall],[data-topundo]'))return;pushTopUndo();},true);
function premiumLayout(){pushTopUndo();
const keepParts={};Object.entries(S.topCfg||{}).forEach(([k,v])=>{if(!ORIGINAL_TOP.has(k))keepParts[k]=v;});
S.topCfg={...keepParts,heroImage:{show:true,opacity:42,z:1},logoHeader:{show:true,z:8},brand:{show:true,z:8},brandEm:{show:true,z:8},
brandSub:{show:true,z:8},nav:{show:true,z:8},call:{show:true,z:8},logoHero:{show:true,z:6},eyebrow:{show:true,z:6},
heroTitle1:{show:true,z:6},heroTitle2:{show:true,z:6},heroSub:{show:true,z:6},heroBtns:{show:true,z:6},heroMeta:{show:true,z:6}};
S.logoCfg={showHeader:true,showHero:true,headerSize:64,headerX:0,headerY:0,heroSize:190,heroX:0,heroY:0};
Object.assign(S,{brandSize:25,brandSubSize:10,brandSpacing:2,brandSubSpacing:34,brandLH:105,brandGap:12,brandLayout:'row',
brandTextShow:true,callSize:12,heroTitleSize:88,heroTitleLH:100,eyebrowSize:11,eyebrowSpacing:42,
headerPadY:12,headerPadX:4,headerOpacity:94,headerGap:18,headerJustify:'space-between',heroPadTop:150});
const hc=cfg('hero');Object.assign(hc,{fit:'cover',zoom:100,x:0,y:0,boxW:100,boxH:100});
apply();window.scrollTo({top:0,behavior:'auto'});
if($('adminPanel').style.display!=='none')buildPanel();updateArrangeBar();}
function moveLayer(dir){pushTopUndo();const zs=[...document.querySelectorAll('[data-top]')].map(el=>topCfg(el.dataset.top).z),c=topCfg(selectedTop);
c.z=dir>0?Math.min(99,Math.max(...zs)+1):Math.max(0,Math.min(...zs)-1);apply();
if($('adminPanel').style.display!=='none')buildPanel();updateArrangeBar();}
let delToast=null,delToastTimer=0;
function showDelToast(k,gone){if(!delToast){delToast=document.createElement('div');delToast.id='delToast';document.body.appendChild(delToast);}
delToast.innerHTML='<span>'+(gone?'🗑 Deleted ':'↩ Brought back ')+topLabel(k)+' — tap Save to keep it</span><button type="button">↩ Undo</button>';
delToast.style.display='flex';
delToast.querySelector('button').onclick=()=>{delToast.style.display='none';undoTop();};
clearTimeout(delToastTimer);delToastTimer=setTimeout(()=>{if(delToast)delToast.style.display='none';},9000);}
function toggleDeleteTop(k){pushTopUndo();const c=topCfg(k);c.show=!c.show;
if(k==='logoHeader')logoCfg().showHeader=c.show;if(k==='logoHero')logoCfg().showHero=c.show;
selectedTop=k;apply();markTopSel();updateArrangeBar();
if($('adminPanel').style.display!=='none')buildPanel();
showDelToast(k,!c.show);positionHandles();}
let arrangeBar=null;
function ensureArrangeBar(){if(arrangeBar)return arrangeBar;
arrangeBar=document.createElement('div');arrangeBar.id='arrangeBar';
arrangeBar.innerHTML='<b id="arrangeName"></b><button type="button" data-ab="fwd" title="Bring forward">⬆ Layer</button>'+
'<button type="button" data-ab="back" title="Send backward">⬇</button><button type="button" data-ab="del" class="delB">🗑 Delete</button><button type="button" data-ab="undo">↩ Undo</button>'+
'<button type="button" data-ab="settings">Settings</button><button type="button" data-ab="preview">👁 Preview</button><button type="button" data-ab="done" class="done">Done</button>';
document.body.appendChild(arrangeBar);
arrangeBar.querySelector('[data-ab="fwd"]').onclick=()=>{if(activeEdit&&activeEdit.type==='top')moveLayer(1);};
arrangeBar.querySelector('[data-ab="back"]').onclick=()=>{if(activeEdit&&activeEdit.type==='top')moveLayer(-1);};
arrangeBar.querySelector('[data-ab="del"]').onclick=()=>{if(activeEdit&&activeEdit.type==='top')toggleDeleteTop(selectedTop);};
arrangeBar.querySelector('[data-ab="undo"]').onclick=()=>undoTop();
arrangeBar.querySelector('[data-ab="settings"]').onclick=()=>{focusCtl=null;setPanel(true);$('adminPanel').scrollTop=0;};
arrangeBar.querySelector('[data-ab="done"]').onclick=()=>setArrange(false);
arrangeBar.querySelector('[data-ab="preview"]').onclick=()=>setPreview(true);
return arrangeBar;}
function updateArrangeBar(){ensureArrangeBar();const n=$('arrangeName');
if(n)n.textContent=(activeEdit&&activeEdit.type==='top')?'✦ '+topLabel(selectedTop)+(topCfg(selectedTop).show?' · drag it':' · DELETED'):'✦ Tap a part to edit it';
const db=arrangeBar.querySelector('[data-ab="del"]');if(db)db.textContent=topCfg(selectedTop).show?'🗑 Delete':'↩ Bring back';updateUndoBtns();}
function setArrange(on){ensureArrangeBar();if(on)document.body.classList.remove('previewOn');document.body.classList.toggle('arrangeOn',!!on);
if(on){setPanel(false);updateArrangeBar();}
markTopSel();positionHandles();}
let guideV=null,guideH=null;
function ensureGuides(){if(!guideV){guideV=document.createElement('div');guideV.id='snapV';guideV.className='snapGuide';document.body.appendChild(guideV);}
if(!guideH){guideH=document.createElement('div');guideH.id='snapH';guideH.className='snapGuide';document.body.appendChild(guideH);}}
function hideGuides(){if(guideV)guideV.style.display='none';if(guideH)guideH.style.display='none';}
function snapDelta(el,startRect,dx,dy){ensureGuides();hideGuides();if(!snapOn)return[dx,dy];
const TH=9,xLines=[0,innerWidth/2,innerWidth],yLines=[innerHeight/2];
document.querySelectorAll('header,.hero').forEach(n=>{const r=n.getBoundingClientRect();
xLines.push(r.left,r.left+r.width/2,r.right);yLines.push(r.top,r.top+r.height/2,r.bottom);});
document.querySelectorAll('[data-top]').forEach(n=>{if(n===el)return;const r=n.getBoundingClientRect();
if(!r.width||!r.height||r.bottom<0||r.top>innerHeight)return;
xLines.push(r.left,r.left+r.width/2,r.right);yLines.push(r.top,r.top+r.height/2,r.bottom);});
let bestX=null,bestY=null;
[startRect.left,startRect.left+startRect.width/2,startRect.right].forEach(a=>xLines.forEach(L=>{
const adj=L-(a+dx);if(Math.abs(adj)<=TH&&(!bestX||Math.abs(adj)<Math.abs(bestX.adj)))bestX={adj,line:L};}));
[startRect.top,startRect.top+startRect.height/2,startRect.bottom].forEach(a=>yLines.forEach(L=>{
const adj=L-(a+dy);if(Math.abs(adj)<=TH&&(!bestY||Math.abs(adj)<Math.abs(bestY.adj)))bestY={adj,line:L};}));
if(bestX){dx+=bestX.adj;guideV.style.display='block';guideV.style.left=bestX.line+'px';}
if(bestY){dy+=bestY.adj;guideH.style.display='block';guideH.style.top=bestY.line+'px';}
return[dx,dy];}
function renderTopEl(el,k){const c=topCfg(k);
if(k==='logoHeader'||k==='logoHero'){const lc=logoCfg(),pre=k==='logoHeader'?'header':'hero';
el.style.width=lc[pre+'Size']+'px';el.style.transform='translate('+lc[pre+'X']+'px,'+lc[pre+'Y']+'px)';}
else if(k==='heroImage'){const hc=cfg('hero');
el.style.objectFit=hc.fit;el.style.width=hc.boxW+'%';el.style.height=hc.boxH+'%';el.style.opacity=c.opacity/100;
el.style.transform='translate(calc(-50% + '+hc.x+'%),calc(-50% + '+hc.y+'%)) scale('+(hc.zoom/100)+')';}
else{el.style.transform=['headerBox','heroBox','footerBox'].includes(k)?'none':'translate('+c.x+'px,'+c.y+'px) scale('+(c.scale/100)+')';
el.style.transformOrigin=c.align==='left'?'left center':c.align==='right'?'right center':'center center';
if(c.boxW)el.style.width='min('+c.boxW+'px,94vw)';if(c.boxH)el.style.minHeight=c.boxH+'px';}
el.style.zIndex=c.z;positionHandles();}
function syncTopInputs(){const c=topCfg(selectedTop),lc=logoCfg(),hc=cfg('hero');
document.querySelectorAll('[data-topprop]').forEach(o=>{if(c[o.dataset.topprop]!=null)o.value=Math.round(c[o.dataset.topprop]);});
document.querySelectorAll('[data-logo]').forEach(o=>{if(lc[o.dataset.logo]!=null)o.value=Math.round(lc[o.dataset.logo]);});
document.querySelectorAll('[data-cfg^="hero:"]').forEach(o=>{const prop=o.dataset.cfg.split(':')[1];if(hc[prop]!=null&&prop!=='fit')o.value=Math.round(hc[prop]);});}
let handlesEl=null,delBtn=null;
function ensureHandles(){if(handlesEl)return;
handlesEl=document.createElement('div');handlesEl.id='topHandles';
handlesEl.innerHTML=['nw','n','ne','e','se','s','sw','w'].map(h=>'<button type="button" class="th" data-h="'+h+'" aria-label="Resize '+h+'">'+({nw:'⤡',ne:'⤢',se:'⤡',sw:'⤢',n:'↕',s:'↕',e:'↔',w:'↔'}[h])+'</button>').join('');
document.body.appendChild(handlesEl);
delBtn=document.createElement('button');delBtn.type='button';delBtn.id='topDelBtn';delBtn.textContent='✕';delBtn.title='Delete this part';delBtn.setAttribute('aria-label','Delete this part');
document.body.appendChild(delBtn);
delBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();});
delBtn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();toggleDeleteTop(selectedTop);});
handlesEl.querySelectorAll('.th').forEach(btn=>initHandle(btn));}
function positionHandles(){ensureHandles();
const el=document.querySelector('[data-top="'+selectedTop+'"]');
const panelOpen=$('adminPanel')&&$('adminPanel').style.display!=='none';
const on=document.body.classList.contains('adminOn')&&!document.body.classList.contains('previewOn')&&el&&activeEdit&&activeEdit.type==='top'&&activeEdit.k===selectedTop;
if(!on){handlesEl.style.display='none';if(delBtn)delBtn.style.display='none';return;}
const r=el.getBoundingClientRect();
if(!r.width||!r.height||r.bottom<8||r.top>innerHeight){handlesEl.style.display='none';if(delBtn)delBtn.style.display='none';return;}
handlesEl.style.display='block';
const pos={nw:[r.left,r.top],n:[r.left+r.width/2,r.top],ne:[r.right,r.top],e:[r.right,r.top+r.height/2],
se:[r.right,r.bottom],s:[r.left+r.width/2,r.bottom],sw:[r.left,r.bottom],w:[r.left,r.top+r.height/2]};
handlesEl.querySelectorAll('.th').forEach(b=>{const[x,y]=pos[b.dataset.h];b.style.left=Math.max(17,Math.min(innerWidth-17,x))+'px';b.style.top=Math.max(17,Math.min(innerHeight-17,y))+'px';});
if(delBtn){delBtn.style.display='flex';
delBtn.style.left=Math.max(26,Math.min(innerWidth-26,r.right+10))+'px';
delBtn.style.top=Math.max(25,Math.min(innerHeight-25,r.top-10))+'px';}}
function initHandle(btn){let start=null;const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
btn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pushTopUndo();
const el=document.querySelector('[data-top="'+selectedTop+'"]');if(!el)return;
const r=el.getBoundingClientRect(),c=topCfg(selectedTop),lc=logoCfg(),hc=cfg('hero'),pre=selectedTop==='logoHeader'?'header':'hero';
start={px:e.clientX,py:e.clientY,rect:r,cx:r.left+r.width/2,cy:r.top+r.height/2,
d0:Math.max(20,Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2))),
scale:c.scale,boxW:c.boxW||Math.round(r.width),boxH:c.boxH||Math.round(r.height),
logoSize:lc[pre+'Size'],zoom:hc.zoom,hBoxW:hc.boxW,hBoxH:hc.boxH,heroRect:document.querySelector('.hero').getBoundingClientRect()};
try{btn.setPointerCapture(e.pointerId);}catch(err){}});
btn.addEventListener('pointermove',e=>{if(!start)return;e.preventDefault();
const h=btn.dataset.h,dx=e.clientX-start.px,dy=e.clientY-start.py,c=topCfg(selectedTop),lc=logoCfg(),hc=cfg('hero');
const el=document.querySelector('[data-top="'+selectedTop+'"]');if(!el)return;
const corner=h.length===2;
if(selectedTop==='logoHeader'||selectedTop==='logoHero'){const pre=selectedTop==='logoHeader'?'header':'hero';
const ratio=corner?Math.hypot(e.clientX-start.cx,e.clientY-start.cy)/start.d0:1+(h==='e'||h==='w'?dx*(h==='e'?1:-1):dy*(h==='s'?1:-1))/Math.max(40,start.rect.width);
lc[pre+'Size']=clamp(Math.round(start.logoSize*ratio),8,4000);}
else if(selectedTop==='heroImage'){
if(corner)hc.zoom=clamp(Math.round(start.zoom*Math.hypot(e.clientX-start.cx,e.clientY-start.cy)/start.d0),40,300);
else if(h==='e'||h==='w')hc.boxW=clamp(Math.round(start.hBoxW+dx*(h==='e'?2:-2)/start.heroRect.width*100),40,100);
else hc.boxH=clamp(Math.round(start.hBoxH+dy*(h==='s'?2:-2)/start.heroRect.height*100),30,100);}
else if(corner){c.scale=clamp(Math.round(start.scale*Math.hypot(e.clientX-start.cx,e.clientY-start.cy)/start.d0),20,400);}
else if(h==='e'||h==='w'){let w=start.boxW+dx*(h==='e'?1:-1);
if(snapOn){const edge=(h==='e'?start.rect.right+dx:start.rect.left+dx);
[0,innerWidth/2,innerWidth].forEach(L=>{if(Math.abs(L-edge)<=9)w+= (L-edge)*(h==='e'?1:-1);});}
c.boxW=clamp(Math.round(w),60,1400);}
else{c.boxH=clamp(Math.round(start.boxH+dy*(h==='s'?1:-1)),0,700);}
renderTopEl(el,selectedTop);syncTopInputs();});
const end=()=>{if(!start)return;start=null;hideGuides();apply();syncTopInputs();};
btn.addEventListener('pointerup',end);btn.addEventListener('pointercancel',end);}
addEventListener('scroll',()=>positionHandles(),{passive:true});
addEventListener('resize',()=>positionHandles());
function markTopSel(){const on=activeEdit&&activeEdit.type==='top';document.querySelectorAll('[data-top]').forEach(el=>el.classList.toggle('topSel',!!on&&el.dataset.top===selectedTop));
document.body.classList.toggle('heroImgSel',!!on&&selectedTop==='heroImage');updateArrangeBar();positionHandles();}
function selectTop(k,rebuild){const changed=selectedTop!==k;selectedTop=k;setActiveEdit('top',k);markTopSel();
if(rebuild&&changed&&$('adminPanel').style.display!=='none')buildPanel();}
function dragTop(el){const k=el.dataset.top;const pts=new Map();let start=null,raf=0,tapCand=null;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
el.addEventListener('pointerdown',e=>{if(!document.body.classList.contains('adminOn')||document.body.classList.contains('previewOn')||el.isContentEditable)return;
if(k==='heroImage'&&!S.heroImage)return;if((k==='logoHeader'||k==='logoHero')&&!S.logoImage)return;
selectTop(k,false);
if(el.querySelector('[data-top]')){tapCand={id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now()};return;}
/* Direct drag (Jones 2026-12-27: parts cannot move): a leaf part drags
   immediately in edit mode — no Arrange first, no press-and-hold. Tap
   (<=6px) still opens its Settings; whole boxes containing parts never
   drag (handled above), so the page still scrolls from boxes/gaps. */
beginDrag(e);});
function beginDrag(e){
e.preventDefault();e.stopPropagation();
try{el.setPointerCapture(e.pointerId);}catch(err){}
pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
tapCand=pts.size===1?{id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now()}:null;
const c=topCfg(k),lc=logoCfg(),hc=cfg('hero'),pre=k==='logoHeader'?'header':'hero';
start={x:c.x,y:c.y,scale:c.scale,px:e.clientX,py:e.clientY,rect:el.getBoundingClientRect(),
logoX:lc[pre+'X'],logoY:lc[pre+'Y'],logoSize:lc[pre+'Size'],hx:hc.x,hy:hc.y,zoom:hc.zoom,
heroRect:document.querySelector('.hero').getBoundingClientRect(),elW:Math.max(1,el.getBoundingClientRect().width),elH:Math.max(1,el.getBoundingClientRect().height),
d:pts.size===2?Math.hypot([...pts.values()][0].x-[...pts.values()][1].x,[...pts.values()][0].y-[...pts.values()][1].y):0};}
el.addEventListener('pointermove',e=>{if(tapCand&&!start&&Math.hypot(e.clientX-tapCand.x,e.clientY-tapCand.y)>10)clearTimeout(el._holdT);if(!start||!pts.has(e.pointerId))return;e.preventDefault();
pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(raf)return;raf=requestAnimationFrame(()=>{raf=0;if(!start)return;
const c=topCfg(k),lc=logoCfg(),hc=cfg('hero'),pre=k==='logoHeader'?'header':'hero',v=[...pts.values()];
if(v.length===2&&start.d>0){const d=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y);if(Math.abs(d-start.d)<12)return;const ratio=d/start.d;
if(!start.undoPushed){pushTopUndo();start.undoPushed=true;document.body.classList.add('draggingPart');}
if(k==='logoHeader'||k==='logoHero')lc[pre+'Size']=clamp(Math.round(start.logoSize*ratio),8,4000);
else if(k==='heroImage')hc.zoom=clamp(Math.round(start.zoom*ratio),40,300);
else c.scale=clamp(Math.round(start.scale*ratio),20,400);}
else if(v.length===1){let dx=v[0].x-start.px,dy=v[0].y-start.py;
const _dist=Math.hypot(dx,dy);if(_dist<4)return;
if(!start.undoPushed){pushTopUndo();start.undoPushed=true;document.body.classList.add('draggingPart');}
[dx,dy]=snapDelta(el,start.rect,dx,dy);
if(k==='logoHeader'||k==='logoHero'){lc[pre+'X']=clamp(Math.round(start.logoX+dx),-900,900);lc[pre+'Y']=clamp(Math.round(start.logoY+dy),-600,700);}
else if(k==='heroImage'){hc.x=clamp(start.hx+dx/start.elW*100,-120,120);hc.y=clamp(start.hy+dy/start.elH*100,-120,120);}
else{c.x=clamp(Math.round(start.x+dx),-1400,1400);c.y=clamp(Math.round(start.y+dy),-900,900);}}
renderTopEl(el,k);syncTopInputs();});});
const end=e=>{clearTimeout(el._holdT);/* Tap = focus its sliders, on pointerup not click: pointerdown
   is cancelled for dragging, so iOS may never deliver the click, and a
   real finger jitters more than the old 10px tap limit. */
const wasTap=e.type==='pointerup'&&tapCand&&tapCand.id===e.pointerId&&tapMoved<=6&&
Math.hypot(e.clientX-tapCand.x,e.clientY-tapCand.y)<=6&&Date.now()-tapCand.t<=1200&&
document.body.classList.contains('adminOn')&&!document.body.classList.contains('previewOn')&&!el.isContentEditable;
pts.delete(e.pointerId);hideGuides();
if(!pts.size){tapCand=null;document.body.classList.remove('draggingPart');
if(start&&start.undoPushed)el._draggedAt=Date.now();
if(start){start=null;apply();syncTopInputs();}
if(wasTap)queueFocus({type:'top',k});}
else if(start){const c=topCfg(k),lc=logoCfg(),hc=cfg('hero'),pre=k==='logoHeader'?'header':'hero',v=[...pts.values()][0];
start={...start,x:c.x,y:c.y,scale:c.scale,px:v.x,py:v.y,rect:el.getBoundingClientRect(),
logoX:lc[pre+'X'],logoY:lc[pre+'Y'],logoSize:lc[pre+'Size'],hx:hc.x,hy:hc.y,zoom:hc.zoom,d:0};}};
el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
el.addEventListener('click',e=>{if(document.body.classList.contains('adminOn')&&!document.body.classList.contains('previewOn')&&!el.isContentEditable){
e.preventDefault();e.stopPropagation();selectTop(k,false);
if(tapMoved<=6&&Date.now()-(el._draggedAt||0)>400)queueFocus({type:'top',k});}});
el.addEventListener('dblclick',e=>{clearTimeout(focusTimer);if(document.body.classList.contains('adminOn')&&TOPEDIT[k]){
e.preventDefault();setArrange(false);startInlineEdit(k);}});}
document.querySelectorAll('[data-top]').forEach(dragTop);
/* Tap tracking so dragging a part never pops Settings open — only a tap does. */
document.addEventListener('pointerdown',e=>{tapStart={x:e.clientX,y:e.clientY,t:Date.now()};tapMoved=0;clearTimeout(focusTimer);},true);
document.addEventListener('pointermove',e=>{if(tapStart)tapMoved=Math.max(tapMoved,Math.hypot(e.clientX-tapStart.x,e.clientY-tapStart.y));},true);
/* Tap any other editable box/part -> its sliders at the front of Settings.
   Fired on pointerup (click kept as fallback, deduped in openFocus) because
   a cancelled pointerdown can swallow the click on iOS. */
function focusForTarget(t){
if(!t.closest)return null;
if(t.closest('#adminPanel,#adminBar,#arrangeBar,#topHandles,#topDelBtn,#delToast,#pinGate,#previewBar,#agentPanel,#agentBtn,#admShow,#floatUpload'))return null;
if(t.isContentEditable)return null;
const fleet=t.closest('[data-fleet]'),edit=t.closest('[data-edit]'),price=t.closest('[data-price]');
if(fleet)return{type:'fleet',k:fleet.dataset.fleet};
if(edit&&!edit.dataset.top)return{type:'text',k:edit.dataset.edit};
if(price)return{type:'price',k:price.dataset.price};
if(t.closest('.brandWrap'))return{type:'top',k:'brand'};
if(t.closest('#book')){if(t.closest('input,select,textarea,button,label'))return null;return{type:'contact'};}
return null;}
document.addEventListener('pointerup',e=>{
if(!document.body.classList.contains('adminOn')||document.body.classList.contains('previewOn'))return;
if(e===lastExtraEndEvent)return;
if(!tapStart||tapMoved>18||Date.now()-tapStart.t>1200)return;
const t=e.target;if(!t.closest)return;
if(t.closest('#adminPanel,#adminBar,#arrangeBar,#topHandles,#topDelBtn,#delToast,#pinGate,#previewBar,#agentPanel,#agentBtn,#admShow,#floatUpload'))return;
/* Top parts / fleet photos with an image handle their own tap in dragTop /
   dragImg; only fall through here when they have no image to drag. */
const topEl=t.closest('[data-top]');
if(topEl&&!((topEl.dataset.top==='logoHeader'||topEl.dataset.top==='logoHero')&&!S.logoImage)&&
!(topEl.dataset.top==='heroImage'&&!S.heroImage))return;
const fleetEl=t.closest('[data-fleet]');
if(fleetEl&&S[fleetEl.dataset.fleet+'Image'])return;
const fc=focusForTarget(t);if(!fc){clearEditSelection(true);return;}
openFocus(fc);});
document.addEventListener('click',e=>{
if(!document.body.classList.contains('adminOn')||document.body.classList.contains('previewOn'))return;
if(Date.now()-lastExtraPointerAt<700&&!(e.target.closest&&e.target.closest('#adminPanel,#adminBar,#arrangeBar,#topHandles,#topDelBtn,#previewBar,#floatUpload'))){e.preventDefault();e.stopPropagation();return;}
if(tapMoved>18)return;
const fc=focusForTarget(e.target);if(!fc)return;
e.preventDefault();e.stopPropagation();openFocus(fc);},true);
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('adminOn'))return;
if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||document.activeElement.isContentEditable)return;
if(e.key==='Delete'||e.key==='Backspace'){if(!(activeEdit&&activeEdit.type==='top'))return;e.preventDefault();toggleDeleteTop(selectedTop);return;}
const step=e.shiftKey?10:1;let dx=0,dy=0;
if(e.key==='ArrowLeft')dx=-step;else if(e.key==='ArrowRight')dx=step;
else if(e.key==='ArrowUp')dy=-step;else if(e.key==='ArrowDown')dy=step;else return;if(!(activeEdit&&activeEdit.type==='top'))return;
e.preventDefault();if(!e.repeat)pushTopUndo();const k=selectedTop,c=topCfg(k),lc=logoCfg(),hc=cfg('hero'),pre=k==='logoHeader'?'header':'hero';
if(k==='logoHeader'||k==='logoHero'){lc[pre+'X']+=dx;lc[pre+'Y']+=dy;}
else if(k==='heroImage'){hc.x+=dx/5;hc.y+=dy/5;}else{c.x+=dx;c.y+=dy;}
const el=document.querySelector('[data-top="'+k+'"]');if(el)renderTopEl(el,k);syncTopInputs();});
function openAdmin(){$('pinGate').style.display='none';document.body.classList.add('adminOn');
document.body.classList.remove('barMin','previewOn');
$('adminBar').style.display='flex';
if(!fontsLoaded){loadFonts(FONTS);fontsLoaded=true;}
setArrange(false);clearEditSelection(false);focusCtl=null;apply();window.scrollTo(0,0);markTopSel();}
async function tryPin(p){
const r=await fetch('/api/site',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'verify',pin:p})});
const d=await r.json().catch(()=>({}));
if(!r.ok)throw new Error(d.error||'Wrong PIN');
pin=p;sessionStorage.setItem('ftc-pin',p);openAdmin();}
$('pinGo').onclick=async()=>{const p=$('pinInput').value.trim();
if(p.length<4){$('pinErr').textContent='PIN must be 4+ characters.';return;}
try{await tryPin(p);}catch(e){$('pinErr').textContent=e.message;}};
$('pinInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('pinGo').click();});
$('admUndo').onclick=()=>undoTop();
$('previewUndo').onclick=()=>undoTop();
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('adminOn'))return;if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();undoTop();}});
updateUndoBtns();
$('admArrange').onclick=()=>setArrange(!document.body.classList.contains('arrangeOn'));
$('admSettings').onclick=()=>{document.body.classList.remove('previewOn');if(!panelIsOpen()){focusCtl=null;clearEditSelection(false);}setPanel(!panelIsOpen());if(panelIsOpen())$('adminPanel').scrollTop=0;};
$('admMin').onclick=()=>{setPanel(false);document.body.classList.add('barMin');};
$('admShow').onclick=()=>document.body.classList.remove('barMin');
function setPreview(on){document.body.classList.toggle('previewOn',!!on);
if(on){clearEditSelection(false);focusCtl=null;setArrange(false);setPanel(false);hideGuides();if(delToast)delToast.style.display='none';if(delBtn)delBtn.style.display='none';window.scrollTo(0,0);}
else{setArrange(false);}
apply();positionHandles();}
$('admPreview').onclick=()=>setPreview(true);
$('previewBack').onclick=()=>setPreview(false);
$('previewSave').onclick=()=>$('admSave').click();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('previewOn'))setPreview(false);});
/* iOS Safari: stop pinch zooming the whole page while editing — pinching a
   part/logo/photo still resizes it through pointer events. */
['gesturestart','gesturechange'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
/* iOS: stop native image drag / long-press callout stealing edit drags */
document.addEventListener('dragstart',e=>{if(document.body.classList.contains('adminOn')&&!document.body.classList.contains('previewOn')&&(e.target.closest('[data-top]')||e.target.closest('[data-fleet]')))e.preventDefault();});
document.addEventListener('contextmenu',e=>{if(document.body.classList.contains('adminOn')&&!document.body.classList.contains('previewOn')&&(e.target.closest('[data-top]')||e.target.closest('[data-fleet]')))e.preventDefault();});
$('admExit').onclick=()=>{sessionStorage.removeItem('ftc-pin');location.href='/';};
$('admSave').onclick=async()=>{const bs=[$('admSave'),$('previewSave')].filter(Boolean);
bs.forEach(b=>b.textContent='Saving…');
try{const r=await fetch('/api/site',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pin,settings:S})});
const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Save failed');
pinSet=true;bs.forEach(b=>b.textContent=d.verified===false?'Saved — tap Save again':'Saved ✓');setTimeout(()=>bs.forEach(b=>b.textContent='Save'),d.verified===false?4000:2200);}
catch(e){bs.forEach(b=>b.textContent='Save');alert('Save failed: '+e.message);}};
(async()=>{await loadSite();
$('pinMsg').textContent=pinSet?'Enter your PIN to edit the site.':'First time: choose a PIN (4+ characters). It is set when you tap Save.';
const saved=sessionStorage.getItem('ftc-pin');
if(saved){try{await tryPin(saved);return;}catch(e){sessionStorage.removeItem('ftc-pin');}}
$('pinGate').style.display='flex';setTimeout(()=>$('pinInput').focus(),100);})();
})();

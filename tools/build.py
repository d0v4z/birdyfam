"""Builds the Birdy-fam pages. python3 tools/build.py"""
import json,os,html
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
V=1; URL='https://birdyfamlb.vercel.app/'
q=lambda s:html.escape(s,quote=True)
T=lambda en,ar:f'data-en="{q(en)}" data-ar="{q(ar)}">{en}'
S=lambda d,w=2:f'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" d="{d}"/></svg>'
WA=S('M4 20l1.300-4A8 8 0 1 1 8.300 18.800zM9 8.500c0 3.500 3 6.500 6.500 6.500l.7-1.800-2.200-1-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-1-2.200z',1.9)
BAG=S('M4.500 9h15l-1.700 11.500H6.200zM8 9l3-5.500M16 9l-3-5.500'); IG=S('M8.500 3h7A5.500 5.500 0 0 1 21 8.500v7a5.500 5.500 0 0 1-5.500 5.500h-7A5.500 5.500 0 0 1 3 15.500v-7A5.500 5.500 0 0 1 8.500 3zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM17.300 6.700h.01')
LG=lambda r='':f'<img src="img/logo{r}.webp" width="900" height="269" alt="Birdy-fam">'
LINKS=[('index.html','Home','الرئيسية'),('menu.html','Menu','المنيو'),('index.html#strips','Strips','ستربس'),('order.html','Your order','طلبك'),('index.html#visit','Branches','الفروع')]
B=lambda en,ar,h='menu.html',c='':f'<a class="btn {c}" href="{h}"><span {T(en,ar)}</span></a>'
def page(name,title,desc,main,cls='',table=False,index=True,ld='',pre=''):
    nav=''.join(f'<a href="{h}"{" aria-current=page" if h==name else ""} {T(e,a)}</a>' for h,e,a in LINKS if h not in('order.html','index.html'))
    mob=''.join(f'<a href="{h}" style="--i:{i}" {T(e,a)}</a>' for i,(h,e,a) in enumerate(LINKS))
    lang='<button class="lang" id="lang" type="button" aria-label="Switch language">عربي</button>'
    hd=f'<header class="hd tb" id="hd"><a class="logo" href="index.html">{LG("-red")}</a>{lang}</header>' if table else f'<header class="hd" id="hd"><button class="brg" id="brg" type="button" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button><nav>{nav}</nav><a class="logo" href="index.html">{LG("-red")}</a><div class="rt">{lang}<a class="cart" id="cart" href="order.html" aria-label="Your order">{BAG}<b id="cn">0</b></a></div></header>'
    dock='' if table else f'''<div class="dock" id="dock"><button class="wa" data-wa type="button" aria-label="WhatsApp">{WA}</button><a class="btn" id="bar" href="menu.html"></a></div>
<div class="mob" id="mob" hidden><nav>{mob}</nav><p class="st" data-st><i></i><span></span></p></div>
<dialog class="sheet" id="sheet" aria-labelledby="shn"></dialog>'''
    foot='' if table else f'''<footer><div class="chk" aria-hidden="true"></div><div class="wrap"><a class="flogo" href="index.html">{LG()}</a><nav><a href="menu.html" {T("Full menu","المنيو كامل")}</a><a href="order.html" {T("Your order","طلبك")}</a><a href="inhousemenu.html" {T("Table menu","منيو الطاولة")}</a><a data-ig href="https://www.instagram.com/birdyfam.lb/" target="_blank" rel="noopener">Instagram</a></nav><a class="by" href="https://yalawebsite.com" target="_blank" rel="noopener" {T("Website by Yalla Website","الموقع من Yalla Website")}</a></div></footer>'''
    u=URL+('' if name=='index.html' else name)
    open(name,'w').write(f'''<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
{'' if index else '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="{u}">
<meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{u}"><meta property="og:image" content="{URL}img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/icon.png" type="image/png"><link rel="apple-touch-icon" href="img/icon.png">
<link rel="preload" href="fonts/paytone.woff2" as="font" type="font/woff2" crossorigin>{pre}
<link rel="stylesheet" href="css/site.css?v={V}">
<script>(function(h){{h.classList.add('js');try{{if(localStorage.getItem('bf-lang')==='ar'){{h.lang='ar';h.dir='rtl'}}if(sessionStorage.getItem('bf-pg'))h.classList.add('pg')}}catch(e){{}}}})(document.documentElement)</script>
<script>window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}};</script><script defer src="/_vercel/insights/script.js"></script>
{ld}
</head>
<body class="{cls}">
<a class="skip" href="#main" {T("Skip to content","روح عالمحتوى")}</a>
{hd}
<div class="annc" data-lv-annc hidden></div><div class="shut" data-lv-closed hidden></div>
<main id="main">{main}</main>
{foot}{dock}
<div class="shell" id="shell" aria-hidden="true"><i class="t">{LG("-red")}</i><i class="b"></i></div>
<div class="sr" id="say" role="status" aria-live="polite"></div>
<script src="js/data.js?v={V}"></script>
<script src="js/live.js?v={V}" data-site="birdyfam"></script>
<script src="js/app.js?v={V}"></script>
</body></html>''')
hrs={"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"12:00","closes":"00:00"}
LD='<script type="application/ld+json">'+json.dumps([{"@context":"https://schema.org","@type":"FastFoodRestaurant","name":"Birdy-fam "+n,"servesCuisine":["Fried chicken","Burgers"],"address":{"@type":"PostalAddress","addressLocality":n,"addressCountry":"LB"},"telephone":t,"url":URL,"image":URL+"img/og.jpg","menu":URL+"menu.html","priceRange":"$","openingHoursSpecification":hrs,"sameAs":["https://www.instagram.com/birdyfam.lb/"]} for n,t in(("Achrafieh","+96176508617"),("Jal el Dib","+96179055135"))])+'</script>'
step=lambda i,id:f'<div class="step" data-s="{i}" data-item="{id}"><h2 class="nm"></h2><p class="ds"></p><div class="ctas"><button class="btn" type="button" data-add="{id}"><span {T("Add to order","زيد عالطلب")}</span></button><b class="pr"></b></div></div>'
page('index.html','Birdy-fam | Crispy chicken strips in Achrafieh and Jal el Dib','Big chicken strips in a crust of crushed chips, burgers, wraps and loaded fries. Achrafieh and Jal el Dib, noon to midnight. Order on WhatsApp.',f'''
<section class="hero" id="hero"><div class="stage" id="stage" data-n="0">
<div class="scene" aria-hidden="true"><div class="floor"></div><div class="egg" id="egg"><img class="e-in" src="img/egg-in.webp" alt=""><img class="e-d on" src="img/h-strips.webp" alt="" fetchpriority="high"><img class="e-d" src="img/h-crunch.webp" alt=""><img class="e-d" src="img/h-mozz.webp" alt=""><img class="e-t" src="img/egg-top.webp" alt=""><img class="e-b" src="img/egg-bot.webp" alt=""></div></div>
<div class="say"><div class="step copy" data-s="0"><h1 {T("Big chicken strips in a crust of crushed chips","ستربس دجاج كبار بقشرة شيبس مقرمشة")}</h1><p {T("With brioche buns and a dipping sauce. In Achrafieh and Jal el Dib.","مع خبز بريوش وصوص. بالأشرفية وجل الديب.")}</p><div class="ctas">{B("Start your order","ابدأ طلبك")}<span class="st" data-st><i></i><span></span></span></div></div>
{step(1,"crunch")}{step(2,"mozz")}{step(3,"mystery")}</div>
</div></section>
<section class="sec" id="strips"><div class="wrap" data-strips></div></section>
<section class="brg4" id="burgers"><div class="wrap hrow"><h2 class="rv" {T("Four chicken burgers, 180g each","أربع برغر دجاج، 180غ الواحد")}</h2></div><div class="pano" id="pano"></div></section>
<section class="sec wrap" data-lv-offers hidden><h2 class="rv" {T("Offers right now","عروض هلّق")}</h2><div class="ofl" data-lv-list></div></section>
<section class="sec" id="sides"><div class="wrap"><h2 class="rv" {T("Good next to your strips","بيلبقوا مع الستربس")}</h2><div class="grid" id="picks"></div><div class="end">{B("See the full menu","شوف المنيو كامل")}</div></div></section>
<section class="chico"><div class="cph"><img src="img/sea.webp" width="1100" height="1244" loading="lazy" alt="Someone in a Birdy-fam chicken head lying in a pile of Chico plush toys"></div><div class="ctx"><h2 class="rv" {T("Every kids meal comes with a Chico","كل وجبة أولاد معها تشيكو")}</h2><p class="rv" data-desc="kids"></p><div class="ctas rv"><button class="btn wh" type="button" data-add="kids"><span {T("Add a kids meal","زيد وجبة أولاد")}</span></button><b class="pr" data-price="kids"></b></div><button class="lnk rv" type="button" data-add="plush"><span {T("Just the Chico plush","بس لعبة تشيكو")}</span> <b data-price="plush"></b></button></div></section>
<section class="sec" id="visit"><div class="wrap"><h2 class="rv" {T("Where to find us","وين بتلاقونا")}</h2><div class="vis"><div class="vph rv"><img src="img/read.webp" width="1100" height="1463" loading="lazy" alt="Someone in the Birdy-fam chicken head reading the menu in the shop"></div><div class="vrt"><div class="brs" id="brs"></div>
<p class="prs rv"><span {T("Beirut.com put the strips on its list of 7 things every foodie should try in Beirut.","Beirut.com حطّ الستربس بلائحة 7 إشيا لازم كل محبّي الأكل يجرّبوها ببيروت.")}</span> <a href="https://www.beirut.com/en/?p=764761" target="_blank" rel="noopener" {T("Read it","اقراها")}</a></p><a class="igl rv" data-ig href="https://www.instagram.com/birdyfam.lb/" target="_blank" rel="noopener">{IG}<span dir="ltr">@birdyfam.lb</span></a></div></div></div></section>
''','p-home',ld=LD,pre='<link rel="preload" href="img/h-strips.webp" as="image">')
page('menu.html','Menu and prices | Birdy-fam','The full Birdy-fam menu with prices: chicken strips, burgers, wraps, combos, loaded fries and sauces.',f'''
<div class="mt"><div class="wrap"><h1 {T("Menu","المنيو")}</h1><label class="find">{S("M16 16l5 5M18 10.500a7.500 7.500 0 1 1-15 0 7.500 7.500 0 0 1 15 0z")}<input id="q" type="search" autocomplete="off" data-ph-en="Search the menu" data-ph-ar="فتّش بالمنيو" aria-label="Search the menu"></label></div></div>
<div class="tabs" id="tabs"><div></div></div><div class="list" id="list"></div><p class="none wrap" id="none" hidden {T("Nothing found. Try another word.","ما لقينا شي. جرّب كلمة تانية.")}</p>''','p-menu')
page('order.html','Your order | Birdy-fam','Check your Birdy-fam order and send it on WhatsApp to Achrafieh or Jal el Dib.',f'''
<div class="empty wrap" id="empty" hidden><h1 {T("Your order is empty","طلبك فاضي")}</h1>{B("Pick something from the menu","نقّي شي من المنيو")}</div>
<form class="ord wrap" id="oform" novalidate><div class="tk"><h1 {T("Your order","طلبك")}</h1><div id="lines"></div><div class="up" id="more"></div><div class="tot"><span {T("Total","المجموع")}</span><b class="pr" id="total"></b></div></div>
<div class="fm"><h2 {T("Which branch?","من أي فرع؟")}</h2><div class="bpk" id="bpk"></div>
<div class="seg"><label><input type="radio" name="t" value="pickup" checked><span {T("Pickup","استلام")}</span></label><label><input type="radio" name="t" value="delivery"><span {T("Delivery","توصيل")}</span></label></div>
<p class="sm" id="dn" hidden {T("The branch confirms your area and the delivery fee on WhatsApp.","الفرع بيأكّدلك المنطقة وكلفة التوصيل عالواتساب.")}</p><p class="sm" data-lv-delivery hidden></p>
<label class="fd"><span {T("Your name","اسمك")}</span><input name="n" autocomplete="name"></label>
<label class="fd" id="af" hidden><span {T("Address","العنوان")}</span><input name="a" autocomplete="street-address" data-ph-en="Area, street, building, floor" data-ph-ar="المنطقة، الشارع، البناية، الطابق"></label>
<label class="fd"><span {T("Notes (optional)","ملاحظات (إذا بدّك)")}</span><textarea name="o" rows="3" data-ph-en="Which sauce with the strips, no pickles..." data-ph-ar="أي صوص مع الستربس، بلا كبيس..."></textarea></label>
<p class="err" id="err" role="alert"></p><button class="btn send" type="submit">{WA}<span {T("Send order on WhatsApp","ابعت الطلب عالواتساب")}</span></button>
<p class="sm" {T("WhatsApp opens with your order written. Just tap send.","الواتساب بيفتح والطلب مكتوب. بس كبّس إرسال.")}</p><p class="sm clo" id="clo"></p></div></form>''','p-order',index=False)
page('inhousemenu.html','Table menu | Birdy-fam','Birdy-fam table menu.',f'<h1 class="sr" {T("Table menu","منيو الطاولة")}</h1><div class="tbl wrap" id="tbl"></div>','p-table',table=True,index=False)
print('built')

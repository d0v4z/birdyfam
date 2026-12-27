"""Writes js/data.js, the starting menu. The live copy is edited in /admin."""
import json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
L=lambda e,a:{'en':e,'ar':a}
M=[]
def m(id,cat,en,ar,price,den='',dar='',img=True,**k):
    d=dict(id=id,cat=cat,name=L(en,ar),desc=L(den,dar),price=price,opts=None,img=img if isinstance(img,str) else f'img/m/{id}.webp' if img else '',badge='',best=False,hidden=False,soldout=False); d.update(k); M.append(d)
SOFT=[L('Pepsi','بيبسي'),L('7UP','سفن أب'),L('Mirinda','ميرندا')]
m('strips','strips','Chicken Strips','ستربس دجاج',None,'Big, juicy strips crusted in crushed chips. They come with brioche buns and a dipping sauce.','ستربس كبار وطريين بقشرة شيبس مقرمشة. بيجوا مع خبز بريوش وصوص.',opts=[dict(L('2 strips','2 ستربس'),price=8.5),dict(L('3 strips','3 ستربس'),price=12),dict(L('5 strips','5 ستربس'),price=19)],img='img/tray3.webp')
m('holiday','combos','Holiday Combo For Two','كومبو الأعياد لشخصين',33,'5 chicken strips, 3 mozzarella sticks, fries, coleslaw and two drinks.','5 ستربس دجاج، 3 أصابع موزاريلا، بطاطا، كول سلو ومشروبين.',pick={'n':2,'q':L('Pick your two drinks','نقّي المشروبين'),'of':SOFT})
m('kids','combos','Kids Meal','وجبة الأولاد',12,'One chicken strip, fries, a brioche bun, Chico sauce and a Chico plush.','ستربس دجاج، بطاطا، خبز بريوش، صوص تشيكو ولعبة تشيكو.')
m('mystery','combos','Mystery Egg','بيضة المفاجأة',30,'A surprise meal inside a big egg. You find out what you got when you open it.','وجبة مفاجأة جوّا بيضة كبيرة. بتعرف شو طلعلك بس تفتحها.')
m('crunch','burgers','Cheddar Crunch','شيدر كرانش',8,'180g chicken fillet in BBQ sauce, a crispy cheddar patty and fresh lettuce.','فيليه دجاج 180غ بصوص باربكيو، قرص شيدر مقرمش وخس.')
m('mozzb','burgers','Mozzarella Chicken Burger','برغر دجاج وموزاريلا',8,'180g crispy fillet, a mozzarella stick, garlic sauce and tangy coleslaw.','فيليه مقرمش 180غ، إصبع موزاريلا، توم وكول سلو.')
m('flamed','burgers','Flamed Chick','فليمد تشيك',7,'180g chicken fillet under torched cheddar, with pickles.','فيليه دجاج 180غ مع شيدر محروق عالنار وكبيس.')
m('filet','burgers','Chicken Filet Burger','برغر فيليه دجاج',6,'180g crispy fillet, garlic sauce, tangy coleslaw and pickles.','فيليه مقرمش 180غ، توم، كول سلو وكبيس.')
m('sliders','wraps','BBQ Chicken Sliders','ميني برغر باربكيو',9,'Three small brioche buns with BBQ chicken.','3 خبزات بريوش صغار مع دجاج باربكيو.')
m('wrapm','wraps','Honey Mustard Chicken Wrap','راب دجاج هوني ماستارد',7,'Crispy chicken breast strips dipped in honey mustard.','ستربس صدر دجاج مقرمشة مغطّسة بهوني ماستارد.')
m('wrapb','wraps','BBQ Chicken Wrap','راب دجاج باربكيو',7,'Crispy chicken breast strips dipped in BBQ sauce.','ستربس صدر دجاج مقرمشة مغطّسة بصوص باربكيو.')
m('roadkill','sides','Roadkill Fries','رود كيل فرايز',8,'Fries piled with 180g of crispy chicken, cut into bites.','بطاطا وفوقها 180غ دجاج مقرمش مقطّع.')
m('mozz','sides','Mozzarella Sticks','أصابع موزاريلا',6,'Three thick, crispy sticks of melted mozzarella.','3 أصابع سميكة ومقرمشة، جوّاتها موزاريلا دايبة.')
m('curly','sides','Curly Fries','بطاطا كيرلي',6,'250g','250غ')
m('corn','sides','Corn Ribs','ضلوع الذرة',5,'Sweet corn cut like ribs, seasoned and roasted until crispy.','ذرة حلوة مقصوصة متل الضلوع، متبّلة ومحمّصة.')
m('wedges','sides','Wedges','بطاطا ودجز',5,'300g','300غ')
m('fries','sides','Fries','بطاطا مقلية',4.5,'300g','300غ')
for id,e,a,p in(('chico','Chico Sauce','صوص تشيكو',1),('honey','Sweet Honey Mustard','هوني ماستارد',1),('garlic','Garlic Sauce','توم',1),('ranch','Ranch','رانش',1),('bang','Bang Bang','بانغ بانغ',1),('buffalo','Buffalo','بافالو',1),('bbq','BBQ','باربكيو',1),('cheddar','Cheddar Cheese','صوص شيدر',1),('ketchup','Ketchup','كاتشب',.5),('slaw','Coleslaw','كول سلو',1)): m(id,'sauces',e,a,p)
m('brookie','sweet','Brookie','بروكي',None,'Half brownie, half cookie.','نصّو براوني ونصّو كوكي.')
m('plush','sweet','Chico Plush','لعبة تشيكو',7,'Chico, to take home with you.','تشيكو، بتاخدو معك عالبيت.')
m('soft','drinks','Soft Drink','مشروب غازي',1.5,'330 ml','330 مل',img=False,pick={'n':1,'q':L('Which one?','أيّا واحد؟'),'of':SOFT})
m('lipton','drinks','Lipton Ice Tea','ليبتون آيس تي',1.5,'320 ml','320 مل',img=False)
m('pellegrino','drinks','San Pellegrino','سان بيليغرينو',2,'Sparkling water, 330 ml','مياه غازية، 330 مل',img=False)
m('sohat','drinks','Sohat Water','مياه صحة',1,'500 ml','500 مل',img=False)
for x in M: x['best']=x['id'] in('roadkill','mozz','curly','corn','wrapm','fries')
C=[('strips','Strips','ستربس'),('burgers','Burgers','برغر'),('wraps','Sliders and wraps','ميني برغر وراب'),('combos','Combos','كومبو'),('sides','Fries and bites','بطاطا ومقبّلات'),('sauces','Sauces and slaw','صوصات وكول سلو'),('sweet','Brookie and Chico','بروكي وتشيكو'),('drinks','Drinks','مشروبات')]
B=[dict(id='ach',name=L('Achrafieh','الأشرفية'),phone='76 508 617',open=12,close=24,map='Birdy Fam Achrafieh Beirut'),dict(id='jal',name=L('Jal el Dib','جل الديب'),phone='79 055 135',open=12,close=24,map='Birdy Fam Jal el Dib')]
D=dict(cats=[dict(id=a,en=b,ar=c) for a,b,c in C],menu=M,offers=[],info=dict(insta='birdyfam.lb',branches=B,announce=dict(on=False,en='',ar=''),closed=dict(on=False,en='',ar=''),delivery=L('','')))
open('js/data.js','w').write('/* Birdy-fam: starting menu, prices in US dollars. The live copy is edited in /admin. */\nwindow.BIRDY='+json.dumps(D,ensure_ascii=False,indent=0)+';\n'); print(len(M))

import base64, json, pathlib
from PIL import Image, ImageDraw
R=pathlib.Path(__file__).parent; S=R/'src'; D=R/'dist'; D.mkdir(exist_ok=True)  # copy dist/ to the top of the repo to update the site
f=''
for fam,pk,w in [('Barlow','barlow',500),('Barlow','barlow',600),('Barlow','barlow',700),('Barlow Condensed','barlow-condensed',700),('Barlow Condensed','barlow-condensed',800)]:
    b=base64.b64encode((R/f'node_modules/@fontsource/{pk}/files/{pk}-latin-{w}-normal.woff2').read_bytes()).decode()
    f+=f"@font-face{{font-family:'{fam}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b}) format('woff2')}}\n"
js='(() => {\n"use strict";\n'+(S/'songs.js').read_text().replace("if (typeof module !== 'undefined') module.exports = { LIBRARY, SHAPES };\n",'')+(S/'app.js').read_text()+'})();'
assert '</script' not in js
h=(S/'template.html').read_text().replace('/*FONTS*/',f).replace('/*CSS*/',(S/'style.css').read_text()).replace('/*JS*/',js)
(D/'index.html').write_text(h.replace('"use strict";','"use strict";\nconst PREVIEW = false;',1))
V=R/'preview'; V.mkdir(exist_ok=True)
import re
v=re.sub(r'<link rel="(apple-touch-icon|icon|manifest)"[^>]*>\n','',h)
(V/'index.html').write_text(v.replace('"use strict";','"use strict";\nconst PREVIEW = true;',1))
# icon: an orange pedal with a chord grid and a green light
n=1024; im=Image.new('RGB',(n,n),'#F59A3D'); d=ImageDraw.Draw(im); ink='#17212B'
d.rectangle([0,940,n,n],fill='#D27F27')
d.ellipse([452,92,572,212],fill='#19E36B',outline=ink,width=26)
x=[262+100*i for i in range(6)]
for a in x: d.line([a,310,a,850],fill=ink,width=16)
for k in range(5): d.line([254,310+135*k,770,310+135*k],fill=ink,width=40 if k==0 else 16)
for a,b in [(x[1],512),(x[2],377),(x[4],647)]: d.ellipse([a-54,b-54,a+54,b+54],fill=ink)
for z in (180,512): im.resize((z,z),Image.LANCZOS).save(D/f'icon-{z}.png')
(D/'manifest.webmanifest').write_text(json.dumps({'name':'The Paidel Songbook','short_name':'Songbook','start_url':'./','scope':'./','display':'standalone','background_color':'#E4EAEE','theme_color':'#E4EAEE','icons':[{'src':'icon-180.png','sizes':'180x180','type':'image/png'},{'src':'icon-512.png','sizes':'512x512','type':'image/png'}]},indent=1))
(D/'.nojekyll').write_text('')
print(len(h)//1024,'KB')

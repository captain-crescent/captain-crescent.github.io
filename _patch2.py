s = open("style.css", encoding="utf-8").read()
s += """
/* v17: headings, aligned prices, footer under the sticky bar, terms and 404 */
h1.sec{font-size:18px;margin:6px 0 12px}
@media(min-width:760px){h1.sec{font-size:22px}}
.card .pr{margin-top:auto;margin-bottom:10px}
.card .btn{margin-top:0}
html.sbaron footer{padding-bottom:calc(40px + 86px)}
footer #ftterms{display:inline-block;margin-top:6px;color:var(--g);font-weight:700;text-decoration:underline;text-underline-offset:3px}
.terms p{margin:0 0 12px;color:#424245;line-height:1.75}
.terms p b{color:var(--t)}
.nfline{margin:0 0 14px;color:#424245}
"""
open("style.css", "w", encoding="utf-8").write(s)
print("style.css patched")

h = open("index.html", encoding="utf-8").read()
old = '<meta name="theme-color" content="#ffffff">'
assert h.count(old) == 1
new = ('<meta name="theme-color" content="#ffffff">'
       '<link rel="icon" href="favicon.svg" type="image/svg+xml">'
       '<meta name="description" content="كتب كابتن هلال وكتب أخرى، نسخ رقمية PDF بتوصلك على واتساب بعد تأكيد التحويل.">'
       '<meta property="og:type" content="website">'
       '<meta property="og:site_name" content="متجر هلال">'
       '<meta property="og:title" content="متجر هلال">'
       '<meta property="og:description" content="كتب كابتن هلال وكتب أخرى، نسخ رقمية PDF بتوصلك على واتساب بعد تأكيد التحويل.">'
       '<meta property="og:image" content="https://captain-crescent.github.io/images/captain-crescent-set.jpg">'
       '<meta property="og:url" content="https://captain-crescent.github.io/">'
       '<meta property="og:locale" content="ar_EG">'
       '<meta name="twitter:card" content="summary_large_image">'
       '<meta name="twitter:title" content="متجر هلال">'
       '<meta name="twitter:description" content="كتب كابتن هلال وكتب أخرى، نسخ رقمية PDF بتوصلك على واتساب بعد تأكيد التحويل.">'
       '<meta name="twitter:image" content="https://captain-crescent.github.io/images/captain-crescent-set.jpg">'
       '<link rel="canonical" href="https://captain-crescent.github.io/">')
h = h.replace(old, new)

oldf = '<footer><div id="ftname"></div><div id="ftnote"></div></footer>'
assert h.count(oldf) == 1
h = h.replace(oldf, '<footer><div id="ftname"></div><div id="ftnote"></div><a id="ftterms" href="#/terms"></a></footer>')

assert h.count("?v=16") == 4
h = h.replace("?v=16", "?v=17")
open("index.html", "w", encoding="utf-8").write(h)
print("index.html patched")

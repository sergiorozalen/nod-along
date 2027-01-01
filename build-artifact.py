# Builds artifact/index.html: the same page as a single file, for a private preview.
import base64,re,pathlib
r=pathlib.Path(__file__).parent;h=(r/'index.html').read_text()
css=re.sub(r'url\((fonts/[^)]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode((r/m[1]).read_bytes()).decode()+')',(r/'ink.css').read_text())
h=h.replace('<link rel="stylesheet" href="ink.css">','<style>'+css+'</style>')
for f in('words.js','ink.js'):h=h.replace(f'<script src="{f}"></script>','<script>'+(r/f).read_text()+'</script>')
h=re.sub(r'<script async src=.*?</script>\n','',h).replace('<div id="juegos"></div>','<div id="juegos" style="display:none"></div>')
h=h.replace('</title>','</title>\n<meta name="claude:search" content="Impostor party game for a group and one phone, in English and Spanish: pass the phone, everyone sees the secret word except the impostor, give clues, vote. Blue and pink print look.">',1)
(r/'artifact').mkdir(exist_ok=True);(r/'artifact/index.html').write_text(h)

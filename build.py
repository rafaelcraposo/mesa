import pathlib
s=pathlib.Path(__file__).parent/'src'
head=(s/'head.html').read_text()
js='\n'.join((s/f).read_text() for f in ['engine.js','catalog.js','teams.js','app1.js','app2.js','results.js','app3.js','demo.js'])
import time
js=js.replace("const BUILD='__BUILD__'","const BUILD='%d'"%int(time.time()))
out=head+'<script type="module">\n'+js+'\n</script>\n</body></html>\n'
(pathlib.Path(__file__).parent/'index.html').write_text(out)
(pathlib.Path('/tmp/painel.mjs')).write_text(js)
print(len(out))

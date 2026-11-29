from pathlib import Path
import re,html
for p in Path('.cache/research-6311').glob('*.html'):
 s=p.read_text();s=re.sub(r'<(script|style|header|footer|nav)\b[^>]*>[\s\S]*?</\1>','',s,flags=re.I)
 s=html.unescape(re.sub('<[^>]+>',' ',s));s=re.sub(r'\s+',' ',s)
 Path(str(p).replace('.html','.txt')).write_text(s)
 print(p.stem, s[:150])

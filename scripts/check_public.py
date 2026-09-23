"""Check this public package; run from any directory. Standard library only."""
from pathlib import Path
import json, re, sys
from urllib.parse import unquote
ROOT = Path(__file__).resolve().parents[1]
errors = []
def problem(path, message):
    errors.append(f'{path.relative_to(ROOT)}: {message}')
for path in ROOT.rglob('*'):
    if not path.is_file() or '.git' in path.parts:
        continue
    if path.suffix not in {'.md', '.html', '.js', '.json', '.css', '.yaml', '.yml', '.svg'}:
        continue
    text = path.read_text()
    if re.search(r'/Users/|/home/|(?:\.\./){3,}|02_juli|sk-[A-Za-z0-9]{20,}|gh[pousr]_[A-Za-z0-9]{20,}', text):
        problem(path, 'private path or credential-like content')
    if path.suffix == '.md':
        refs = re.findall(r'\]\(([^)]+)\)', text) + re.findall(r'''(?:src|href)=["']([^"']+)["']''', text)
    elif path.suffix in {'.html', '.svg'}:
        refs = re.findall(r'(?:src|href)=[\'"]([^\'"]+)', text)
    else:
        refs = []
    for ref in refs:
        if ref.startswith(('http:', 'https:', '#', 'data:', 'mailto:')):
            continue
        target = (path.parent / unquote(ref.split('#')[0].split('?')[0])).resolve()
        if not target.is_relative_to(ROOT) or not target.exists():
            problem(path, f'missing/outside resource: {ref}')
# The installed instruction package must not depend on the repository's siblings.
for path in (ROOT/'skill').rglob('*.md'):
    for ref in re.findall(r'\]\(([^)]+)\)', path.read_text()):
        if ref.startswith(('http:', 'https:', '#')): continue
        target = (path.parent/ref.split('#')[0]).resolve()
        if not target.is_relative_to(ROOT/'skill') or not target.exists():
            problem(path, 'instruction package is not self-contained')
a=json.loads((ROOT/'web/design.json').read_text())
b=json.loads((ROOT/'web/default-design.js').read_text().split('=',1)[1].strip().removesuffix(';'))
c=json.loads((ROOT/'examples/starter.json').read_text())
if a != b or a != c: errors.append('HTTP, file and example defaults differ')
for e in a['elements']:
    if e.get('src') and not e['src'].startswith('data:image/'): errors.append('Starter needs an external image')
if errors:
    print('\n'.join(errors)); sys.exit(1)
print('PASS: package links, resources, self-contained skill, default data and privacy patterns')

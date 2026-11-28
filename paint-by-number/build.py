#!/usr/bin/env python3
"""Bundle the workbook into single self-contained HTML files in dist/."""
import base64, pathlib
root = pathlib.Path(__file__).parent
src = root / 'src'
order = ['geom', 'bgs', 'motifs_nature', 'motifs_holiday', 'motifs_animals', 'compose', 'months_a', 'months_b', 'months_c', 'render', 'app']
js = '\n'.join((src / f'{n}.js').read_text() for n in order).replace('</script', '<\\/script')
css = (src / 'style.css').read_text()
head = '''<title>A Year of Color</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Caveat:wght@600&display=swap">
<style>''' + css + '</style>\n'
body = '<div id="app"></div>\n<script>\n' + js + '\n</script>\n'
icon = 'data:image/png;base64,' + base64.b64encode((root / 'icon' / 'icon-180.png').read_bytes()).decode()
icon192 = 'data:image/png;base64,' + base64.b64encode((root / 'icon' / 'icon-192.png').read_bytes()).decode()
home_icon = f'''<link rel="apple-touch-icon" href="{icon}">
<link rel="icon" type="image/png" href="{icon192}">
<meta name="apple-mobile-web-app-title" content="A Year of Color">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#f6f3fa">
'''
out = root / 'dist'; out.mkdir(exist_ok=True)
(out / 'workbook.html').write_text(head + body)
(out / 'A-Year-of-Color.html').write_text('<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' + home_icon + head + '</head><body>\n' + body + '</body></html>\n')
print('built', len(head + body) // 1024, 'KB')

from pathlib import Path

root = Path(".")
html_path = root / "index.html"
app_path = root / "app.js"
sw_path = root / "sw.js"

for path in (html_path, app_path, sw_path, root / "spiritual.js", root / "spiritual.css"):
    if not path.exists():
        raise SystemExit(f"Missing required file: {path}")

html = html_path.read_text(encoding="utf-8")
app = app_path.read_text(encoding="utf-8")
sw = sw_path.read_text(encoding="utf-8")

# Guarded edits: stop rather than guessing if the app structure has changed.
if 'href="./spiritual.css"' not in html:
    marker = '<link rel="stylesheet" href="./style.css">'
    if html.count(marker) != 1:
        raise SystemExit("Could not uniquely locate the style.css link in index.html.")
    html = html.replace(marker, marker + '\n<link rel="stylesheet" href="./spiritual.css">', 1)

if 'src="./spiritual.js"' not in html:
    marker = '<script src="./app.js"></script>'
    if html.count(marker) != 1:
        raise SystemExit("Could not uniquely locate the app.js script tag in index.html.")
    html = html.replace(marker, '<script src="./spiritual.js"></script>\n' + marker, 1)

start = app.find('function spiritual(){')
end = app.find('\nfunction habits()', start)
if start < 0 or end < 0:
    raise SystemExit("Could not uniquely locate the existing spiritual() function boundaries.")
app = app[:start] + 'function spiritual(){return window.renderSpiritualSection();}' + app[end:]

old_nav = "nav.filter(x=>['home','discipline','water','growth','settings'].includes(x[0]))"
new_nav = "nav.filter(x=>['home','discipline','water','growth','spiritual','settings'].includes(x[0]))"
if old_nav in app:
    app = app.replace(old_nav, new_nav, 1)
elif new_nav not in app:
    raise SystemExit("Could not locate the expected mobile bottom-navigation filter.")

if "const CACHE='me20-v1';" in sw:
    sw = sw.replace("const CACHE='me20-v1';", "const CACHE='me20-v2-spiritual';", 1)
elif "const CACHE='me20-v2-spiritual';" not in sw:
    raise SystemExit("Could not locate the expected service-worker cache declaration.")

if "'./spiritual.js'" not in sw:
    old_assets = "'./style.css','./app.js'"
    if old_assets not in sw:
        raise SystemExit("Could not locate the expected service-worker asset list.")
    sw = sw.replace(old_assets, "'./style.css','./spiritual.css','./spiritual.js','./app.js'", 1)

html_path.write_text(html, encoding="utf-8")
app_path.write_text(app, encoding="utf-8")
sw_path.write_text(sw, encoding="utf-8")
print("Integration complete. Review git diff before committing.")

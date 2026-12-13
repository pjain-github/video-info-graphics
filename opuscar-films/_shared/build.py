"""Assemble opuscar-films/actN-projection/main.js from _shared/*.js and _src/actN.js ({{HEAD}}, {{GEOM}}, {{C2D}}, {{RG}} markers).
A non-numeric name builds _src/<name>.js into opuscar-films/<name>/main.js (samples, new episodes)."""
import sys, re
from pathlib import Path
R = Path(__file__).resolve().parent.parent
# the page every film runs in: a WebGL stage plus a fixed 1920x1080 2D overlay canvas (served by the Opuscar renderer)
INDEX = """<!doctype html>
<html><head><meta charset="utf-8"><title>{{TITLE}}</title>
<style>html,body{margin:0;background:#050607;overflow:hidden}#stage,#ov{position:absolute;left:0;top:0}canvas{display:block}</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script>
</head><body><div id="stage"></div><canvas id="ov" width="1920" height="1080"></canvas>
<script type="module" src="main.js"></script></body></html>
"""
n = sys.argv[1]
src = f"act{n}.js" if n.isdigit() else f"{n}.js"
s = (R / "_src" / src).read_text()
for k, f in (("HEAD", "head.js"), ("GEOM", "geom.js"), ("GUTIL", "gutil.js"), ("TWHITE", "twhite.js"), ("C2D", "common2d.js"), ("RG", "redglass.js"), ("CN", "capnews.js"), ("BB", "briefing.js"), ("BLD", "bld.js")):
    if "{{%s}}" % k in s: s = s.replace("{{%s}}" % k, (R / "_shared" / f).read_text())
out = R / (f"act{n}-projection" if n.isdigit() else n); out.mkdir(exist_ok=True)
(out / "main.js").write_text(s)
title = f"Act {n}" if n.isdigit() else n
(out / "index.html").write_text(INDEX.replace("{{TITLE}}", title))
if "fetch('us.json')" in s and not (out / "us.json").exists():          # the US map outline, for films that draw it
    (out / "us.json").write_text((R / "_shared" / "us.json").read_text())
print("built", out / "main.js", len(s))

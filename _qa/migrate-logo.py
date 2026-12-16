# -*- coding: utf-8 -*-
"""Thay logo cũ bằng bộ logo mới: icon, ảnh chia sẻ, manifest, service worker.

Chạy từ thư mục gốc repo:
    python _qa/migrate-logo.py --dry     # chỉ đếm, không ghi
    python _qa/migrate-logo.py           # ghi thật

Nguyên tắc:
  · chỉ sửa phần <head> liên quan logo và hai tệp manifest/sw.js
  · không đụng chữ trong bài viết, không đụng màu theme-color
  · giữ đúng kiểu đường dẫn tương đối của từng trang ('' · '../' · '/')
"""
import glob
import os
import re
import shutil
import sys

DRY = "--dry" in sys.argv
SRC = os.path.join("..", "xem-truoc", "logo")

# tên trong bộ xuất -> tên dùng trên trang thật
ASSETS = {
    "logo-mark.svg": "logo.svg",
    "favicon-32.png": "favicon-32.png",
    "favicon-16.png": "favicon-16.png",
    "favicon.ico": "favicon.ico",
    "apple-touch-icon-180.png": "apple-touch-icon.png",
    "icon-192.png": "icon-192.png",
    "icon-512.png": "icon-512.png",
    "icon-maskable-512.png": "icon-maskable-512.png",
    "og-1200x630.png": "og-1200x630.png",
}

ALT = "Logo Đồng Hành Tâm Linh"
OG = "https://lll.vn/og-1200x630.png"
OG_ICON = "https://lll.vn/icon-512.png"

RE_ICON = re.compile(r'<link rel="(?:icon|shortcut icon|apple-touch-icon)[^"]*"[^>]*>', re.I)
RE_OGIMG = re.compile(r'<meta property="og:image" content="([^"]*)"\s*/?>')
RE_OGTYPE = re.compile(r'<meta property="og:image:type" content="[^"]*"\s*/?>')
RE_OGALT = re.compile(r'<meta property="og:image:alt" content="[^"]*"\s*/?>')
RE_TWIMG = re.compile(r'<meta name="twitter:image" content="[^"]*"\s*/?>')
RE_TWALT = re.compile(r'<meta name="twitter:image:alt" content="[^"]*"\s*/?>')
RE_LOGOD = re.compile(r'("logo":\s*\{"@type":\s*"ImageObject",\s*"url":\s*")[^"]*(")')
RE_PRIMARY = re.compile(r'("primaryImageOfPage":\s*\{"@type":\s*"ImageObject",\s*"url":\s*")[^"]*(")')


def prefix_of(href):
    if href.startswith("../"):
        return "../"
    if href.startswith("/"):
        return "/"
    return ""


def icon_block(p):
    return ('<link rel="icon" type="image/svg+xml" href="%slogo.svg">'
            '<link rel="icon" href="%sfavicon-32.png" sizes="32x32" type="image/png">'
            '<link rel="apple-touch-icon" href="%sapple-touch-icon.png">' % (p, p, p))


def fix_html(path):
    s = open(path, encoding="utf-8", errors="surrogateescape").read()
    orig = s
    notes = []

    m = RE_ICON.search(s)
    if m:
        p = prefix_of(re.search(r'href="([^"]*)"', m.group(0)).group(1))
        new = icon_block(p)
        if "apple-touch-icon" in m.group(0):
            notes.append("da co apple-touch")
        s = s[:m.start()] + new + s[m.end():]
    else:
        notes.append("KHONG THAY link icon")

    m = RE_OGIMG.search(s)
    if m:
        old = m.group(0)
        s = s.replace(old, '<meta property="og:image" content="%s">' % OG, 1)
        extra = ""
        if not RE_OGTYPE.search(s):
            extra += '<meta property="og:image:type" content="image/png">'
        if not re.search(r'og:image:width', s):
            extra += '<meta property="og:image:width" content="1200">'
        if not re.search(r'og:image:height', s):
            extra += '<meta property="og:image:height" content="630">'
        if extra:
            i = s.find('<meta property="og:image" content="%s">' % OG) + len(
                '<meta property="og:image" content="%s">' % OG)
            s = s[:i] + extra + s[i:]
    else:
        notes.append("KHONG THAY og:image")

    s, n = RE_OGTYPE.subn('<meta property="og:image:type" content="image/png">', s)
    s, n2 = RE_OGALT.subn('<meta property="og:image:alt" content="%s">' % ALT, s)
    if n2 == 0 and 'og:image:alt' not in s:
        i = s.find('<meta property="og:image:type" content="image/png">')
        if i >= 0:
            i += len('<meta property="og:image:type" content="image/png">')
            s = s[:i] + '<meta property="og:image:alt" content="%s">' % ALT + s[i:]

    s = RE_TWIMG.sub('<meta name="twitter:image" content="%s">' % OG, s)
    s, n3 = RE_TWALT.subn('<meta name="twitter:image:alt" content="%s">' % ALT, s)
    if n3 == 0 and 'twitter:image:alt' not in s and 'twitter:image' in s:
        i = s.find('<meta name="twitter:image" content="%s">' % OG)
        if i >= 0:
            i += len('<meta name="twitter:image" content="%s">' % OG)
            s = s[:i] + '<meta name="twitter:image:alt" content="%s">' % ALT + s[i:]

    s = RE_LOGOD.sub(lambda mm: mm.group(1) + OG_ICON + mm.group(2), s)
    s = RE_PRIMARY.sub(lambda mm: mm.group(1) + OG + mm.group(2), s)
    # còn sót logo.svg trong thẻ meta/json thì đổi nốt
    s = s.replace('content="https://lll.vn/logo.svg"', 'content="%s"' % OG)

    if not DRY and s != orig:
        open(path, "w", encoding="utf-8", errors="surrogateescape").write(s)
    return s != orig, notes


def fix_manifest():
    p = "manifest.webmanifest"
    s = open(p, encoding="utf-8").read()
    icons = '''"icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icon-maskable-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    },
    {
      "src": "/logo.svg",
      "sizes": "any",
      "type": "image/svg+xml",
      "purpose": "any"
    }
  ],'''
    new = re.sub(r'"icons":\s*\[.*?\],', icons, s, count=1, flags=re.S)
    # icon trong shortcuts
    new = new.replace('"src": "https://api.lll.vn/icon-192.png"', '"src": "/icon-192.png"')
    if not DRY:
        open(p, "w", encoding="utf-8").write(new)
    return new != s


def fix_sw():
    p = "sw.js"
    s = open(p, encoding="utf-8").read()
    new = s.replace("dong-hanh-v33", "dong-hanh-v34")
    new = new.replace("'https://api.lll.vn/icon-192.png'", "'/icon-192.png'")
    if not DRY:
        open(p, "w", encoding="utf-8").write(new)
    return new != s


def copy_assets():
    n = 0
    for src_name, dst_name in ASSETS.items():
        src = os.path.join(SRC, src_name)
        if not os.path.exists(src):
            print("  THIEU", src)
            continue
        if not DRY:
            shutil.copyfile(src, dst_name)
        n += 1
    return n


if __name__ == "__main__":
    print("che do:", "CHI DEM" if DRY else "GHI THAT")
    print("tep sao chep:", copy_assets(), "/", len(ASSETS))

    files = sorted(glob.glob("**/*.html", recursive=True))
    changed, problems = 0, []
    for f in files:
        did, notes = fix_html(f)
        if did:
            changed += 1
        if notes:
            problems.append((f, notes))

    print("trang da sua:", changed, "/", len(files))
    print("manifest:", fix_manifest())
    print("sw.js:", fix_sw())
    for f, n in problems[:10]:
        print("  !", f, n)

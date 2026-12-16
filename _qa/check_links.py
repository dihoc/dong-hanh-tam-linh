"""Kiểm link nội bộ toàn site Đồng Hành Tâm Linh.

Dùng:  python _qa/check_links.py [thư mục gốc]

Quét mọi tệp .html, lấy href/src, đối chiếu với đĩa.
In ra: số tệp, số link đã kiểm, danh sách link gãy, tên miền ngoài.
Không sửa gì, chỉ đọc.
"""
import os
import re
import sys
from collections import Counter, defaultdict
from urllib.parse import urlparse, unquote

ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(ROOT)

SKIP_DIRS = {'.git', '_qa', 'node_modules'}

html_files = []
for dirpath, dirnames, filenames in os.walk('.'):
    dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
    for fn in filenames:
        if fn.lower().endswith(('.html', '.htm')):
            html_files.append(os.path.normpath(os.path.join(dirpath, fn)))

attr_re = re.compile(r'(?:href|src)\s*=\s*["\']([^"\']+)["\']', re.I)

broken = defaultdict(list)
checked = 0
external = Counter()
anchors_only = 0


def exists_local(target_path):
    p = unquote(target_path)
    if os.path.isdir(p):
        p = os.path.join(p, 'index.html')
    return os.path.isfile(p)


for hf in html_files:
    base_dir = os.path.dirname(hf)
    try:
        with open(hf, encoding='utf-8', errors='ignore') as fh:
            txt = fh.read()
    except Exception as exc:
        broken[hf].append(('READ_ERROR', str(exc)))
        continue

    for m in attr_re.finditer(txt):
        raw = m.group(1).strip()
        if not raw or raw.startswith('#'):
            anchors_only += 1
            continue

        low = raw.lower()
        if low.startswith(('mailto:', 'tel:', 'javascript:', 'data:', 'sms:', 'whatsapp:')):
            continue

        if low.startswith(('http://', 'https://', '//')):
            url = raw if not raw.startswith('//') else 'https:' + raw
            external[urlparse(url).netloc] += 1
            continue

        path = raw.split('#')[0].split('?')[0]
        if not path:
            anchors_only += 1
            continue

        cand = os.path.normpath('.' + path) if path.startswith('/') else os.path.normpath(os.path.join(base_dir, path))
        checked += 1
        if not exists_local(cand):
            broken[hf].append((raw, cand))

print(f"HTML files: {len(html_files)}")
print(f"Local links checked: {checked}")
print(f"Anchor-only links: {anchors_only}")
print(f"External hosts: {len(external)}")
print()

total_broken = sum(len(v) for v in broken.values())
print(f"=== BROKEN LOCAL LINKS: {total_broken} in {len(broken)} files ===")
for f in sorted(broken, key=lambda k: -len(broken[k])):
    print(f"\n{f}  ({len(broken[f])})")
    for raw, cand in broken[f][:8]:
        print(f"   - {raw}   -> missing {cand}")

print("\n=== TOP EXTERNAL HOSTS ===")
for host, n in external.most_common(12):
    print(f"{n:5d}  {host}")

sys.exit(0)

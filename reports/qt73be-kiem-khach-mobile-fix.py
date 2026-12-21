#!/usr/bin/env python3
# QT73be ban 3 Kiem Khach mobile: va ky-mon-don-giap.html (trang moi local chua live)
# 1) menu day nav.day vung bam ~33px -> min-height 52px nhu dh-bottomnav trang khac
# 2) nut lap ban thieu nhan gia -> ghi Mien phi (the hub xem-que da ghi "Lap ban - Mien phi")
# 3) thieu khoi chia se -> slot data-dh-share + share.js ban hien hanh (du 4 nut 56px)
# Idempotent: neo assert dung 1, chay lai khong doi file.
import pathlib, sys
p = pathlib.Path(__file__).resolve().parent.parent / "ky-mon-don-giap.html"
s = p.read_text(encoding="utf-8")
MARK = "qt73beKiemKhachMobile"
if MARK in s:
    assert s.count(MARK) == 1, "marker nhan doi"
    print("da va truoc, khong doi"); sys.exit(0)

def rep(old, new):
    global s
    assert s.count(old) == 1, f"neo khong dung 1: {old[:70]!r} count={s.count(old)}"
    s = s.replace(old, new)

rep("nav.day a{color:#f3dfae;text-decoration:none;font-size:13px;text-align:center;padding:6px 4px}",
    "nav.day a{color:#f3dfae;text-decoration:none;font-size:13px;text-align:center;padding:6px 4px;min-height:52px;display:flex;align-items:center;justify-content:center;flex:1}/*" + MARK + "*/")
rep('<button class="btn" id="lap">Lập bàn và luận</button>',
    '<button class="btn" id="lap">Lập bàn và luận · Miễn phí</button>')
rep('<div id="ket"></div>',
    '<div id="ket"></div>\n<div data-dh-share="Đồng Hành Tâm Linh — lập bàn Kỳ Môn Độn Giáp miễn phí, con xem thử nhé:" style="max-width:640px;margin:18px auto 0"></div>')
rep('<script src="ky-mon.js?v=20261220kyMon2125"></script>',
    '<script src="share.js?v=20261220mattPocock1955"></script>\n<script src="ky-mon.js?v=20261220kyMon2125"></script>')
p.write_text(s, encoding="utf-8")
print("da va ky-mon-don-giap.html")

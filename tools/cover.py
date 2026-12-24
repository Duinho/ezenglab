"""강좌 표지(썸네일) 만들기: python3 tools/cover.py [폴더 ...]

- 1200x630 (블로거가 썸네일로 자르는 비율과 같음), 페이퍼로지 폰트
- 결과: <폴더>/cover.png  → blogger.py가 본문 맨 위 첫 그림으로 넣음(=썸네일)
- 새 강좌는 아래 COVERS에 한 줄 문구와 그림(motif)을 추가
"""
import os, re, sys, subprocess, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT = os.path.join(ROOT, "tools", "fonts")

FIELD = {  # 분야: (강조색, 배경색)
    "인공지능": ("#2f6fde", "#f4f8ff"),
    "전자공학": ("#e0701b", "#fff7f0"),
    "전자 부품": ("#14936a", "#f1faf6"),
    "생활 기기": ("#00798c", "#eef8fa"),
    "통신": ("#7b4fb5", "#f6f1fc"),
}

# 그림(440x440 SVG 안쪽). {c}=강조색
M = {}
def _fruit(x, y, star=True, check=True):
    o = (f'<circle cx="{x}" cy="{y}" r="34" fill="#f39a3d"/>'
         f'<path d="M{x-16} {y-16} q16 32 0 34 M{x} {y-26} q13 46 0 58 M{x+16} {y-16} q-16 32 0 34" stroke="#d9741c" stroke-width="4" fill="none"/>')
    if star:
        o += f'<polygon points="{x},{y-52} {x+6},{y-40} {x+19},{y-40} {x+9},{y-32} {x+13},{y-20} {x},{y-28} {x-13},{y-20} {x-9},{y-32} {x-19},{y-40} {x-6},{y-40}" fill="#56a64b"/>'
    if check:
        o += (f'<rect x="{x+22}" y="{y+16}" width="30" height="30" rx="8" fill="#14936a"/>'
              f'<path d="M{x+29} {y+31} l6 6 l11 -12" stroke="#fff" stroke-width="4" fill="none"/>')
    return o


M["fruit"] = (  # 위: 정답 붙은 열매 3개 → 아래: 처음 보는 열매(가운데 정렬)
    _fruit(110, 110) + _fruit(220, 110) + _fruit(330, 110) +
    '<line x1="220" y1="182" x2="220" y2="222" stroke="#9aa6bb" stroke-width="5"/>'
    '<polygon points="220,240 208,218 232,218" fill="#9aa6bb"/>'
    '<circle cx="220" cy="320" r="72" fill="{c}" fill-opacity=".07" stroke="{c}" stroke-width="4" stroke-dasharray="12 9"/>'
    + _fruit(220, 326, star=False, check=False).replace('r="34"', 'r="44"') +
    '<ellipse cx="220" cy="280" rx="26" ry="12" fill="#56a64b"/>'
    '<text x="315" y="345" font-family="P" font-weight="800" font-size="44" fill="{c}">?</text>')

M["knn"] = """
<circle cx="220" cy="225" r="105" fill="{c}" fill-opacity=".07" stroke="{c}" stroke-width="4" stroke-dasharray="12 9"/>
<g stroke="#9db3d9" stroke-width="3"><line x1="220" y1="225" x2="160" y2="170"/><line x1="220" y1="225" x2="290" y2="195"/><line x1="220" y1="225" x2="200" y2="305"/></g>
<g fill="#f08a24"><circle cx="160" cy="170" r="20"/><circle cx="290" cy="195" r="20"/><circle cx="80" cy="95" r="20"/><circle cx="120" cy="300" r="20"/><circle cx="95" cy="200" r="20"/></g>
<g fill="#22a06b"><circle cx="200" cy="305" r="20"/><circle cx="360" cy="330" r="20"/><circle cx="350" cy="90" r="20"/><circle cx="300" cy="380" r="20"/><circle cx="380" cy="215" r="20"/></g>
<circle cx="220" cy="225" r="24" fill="#fff" stroke="#14213d" stroke-width="5"/>
<text x="220" y="236" text-anchor="middle" font-family="P" font-weight="800" font-size="30" fill="#14213d">?</text>"""

M["line"] = """
<g stroke="#c9d3e3" stroke-width="3"><line x1="60" y1="380" x2="400" y2="380"/><line x1="60" y1="380" x2="60" y2="50"/></g>
<line x1="70" y1="350" x2="400" y2="90" stroke="{c}" stroke-width="7" stroke-linecap="round"/>
<g fill="#f08a24"><circle cx="100" cy="300" r="14"/><circle cx="140" cy="310" r="14"/><circle cx="170" cy="250" r="14"/><circle cx="215" cy="262" r="14"/><circle cx="245" cy="205" r="14"/><circle cx="280" cy="215" r="14"/></g>
<g stroke="#f08a24" stroke-width="3" stroke-dasharray="5 5"><line x1="140" y1="310" x2="140" y2="296"/><line x1="215" y1="262" x2="215" y2="236"/><line x1="245" y1="205" x2="245" y2="213"/></g>
<line x1="350" y1="380" x2="350" y2="130" stroke="#14213d" stroke-width="3" stroke-dasharray="8 7"/>
<circle cx="350" cy="130" r="22" fill="#fff" stroke="#14213d" stroke-width="5"/>
<text x="350" y="141" text-anchor="middle" font-family="P" font-weight="800" font-size="28" fill="#14213d">?</text>"""

M["circuit"] = """
<rect x="90" y="110" width="260" height="230" rx="8" fill="none" stroke="#14213d" stroke-width="6"/>
<rect x="160" y="96" width="120" height="28" fill="#fff"/>
<path d="M160 110 l12 -18 l20 36 l20 -36 l20 36 l20 -36 l20 36 l8 -18" stroke="{c}" stroke-width="7" fill="none" stroke-linejoin="round"/>
<rect x="76" y="190" width="28" height="70" fill="#fff"/>
<line x1="64" y1="205" x2="116" y2="205" stroke="#14213d" stroke-width="7"/><line x1="76" y1="245" x2="104" y2="245" stroke="#14213d" stroke-width="7"/>
<polygon points="250,340 222,326 222,354" fill="{c}"/>
<g font-family="P" font-weight="800" font-size="42">
<text x="40" y="160" fill="#14213d">V</text><text x="205" y="70" fill="{c}">R</text><text x="208" y="405" fill="{c}">I</text></g>
"""

M["ohm"] = """
<polygon points="220,60 400,370 40,370" fill="{c}" fill-opacity=".08" stroke="{c}" stroke-width="7" stroke-linejoin="round"/>
<line x1="125" y1="225" x2="315" y2="225" stroke="{c}" stroke-width="6"/>
<line x1="220" y1="225" x2="220" y2="370" stroke="{c}" stroke-width="6"/>
<g font-family="P" font-weight="800" fill="#14213d" text-anchor="middle">
<text x="220" y="190" font-size="80">V</text><text x="148" y="330" font-size="72">I</text><text x="292" y="330" font-size="72">R</text></g>"""

M["junction"] = """
<g stroke="#14213d" stroke-width="8" stroke-linecap="round" fill="none"><path d="M50 220 L200 220"/><path d="M200 220 L380 110"/><path d="M200 220 L380 330"/></g>
<circle cx="200" cy="220" r="16" fill="#14213d"/>
<g fill="{c}"><polygon points="140,220 112,206 112,234"/><polygon points="300,159 268,162 282,186" /><polygon points="300,281 282,254 268,278"/></g>
<g font-family="P" font-weight="800" font-size="36" fill="{c}"><text x="95" y="190">I₁</text><text x="300" y="120">I₂</text><text x="300" y="350">I₃</text></g>
<rect x="95" y="372" width="250" height="52" rx="26" fill="{c}"/>
<text x="220" y="408" text-anchor="middle" font-family="P" font-weight="800" font-size="30" fill="#fff">I₁ = I₂ + I₃</text>"""

M["divider"] = """
<g stroke="#14213d" stroke-width="6" fill="none" stroke-linejoin="round">
<path d="M150 40 L150 90"/><path d="M150 90 l-20 12 l40 18 l-40 18 l40 18 l-40 18 l20 12"/>
<path d="M150 186 L150 236"/><path d="M150 236 l-20 12 l40 18 l-40 18 l40 18 l-40 18 l20 12"/><path d="M150 332 L150 380"/>
<path d="M120 380 L180 380 M132 394 L168 394 M144 408 L156 408"/></g>
<g font-family="P" font-weight="800" font-size="30" fill="#14213d"><text x="60" y="148">R₁</text><text x="60" y="294">R₂</text></g>
<g stroke="{c}" stroke-width="5" fill="none"><path d="M215 90 q12 0 12 12 v72 q0 12 -12 12"/><path d="M215 236 q12 0 12 12 v72 q0 12 -12 12"/></g>
<g font-family="P" font-weight="800" font-size="40" fill="{c}"><text x="245" y="152">V₁</text><text x="245" y="298">V₂</text></g>
<text x="190" y="40" font-family="P" font-weight="800" font-size="32" fill="#14213d">V</text>"""

M["power"] = """
<rect x="70" y="60" width="270" height="140" rx="22" fill="#fff" stroke="#14213d" stroke-width="7"/>
<rect x="340" y="104" width="22" height="52" rx="6" fill="#14213d"/>
<rect x="86" y="76" width="170" height="108" rx="12" fill="{c}" fill-opacity=".18"/>
<text x="205" y="150" text-anchor="middle" font-family="P" font-weight="800" font-size="48" fill="#14213d">mAh</text>
<text x="220" y="262" text-anchor="middle" font-family="P" font-weight="800" font-size="40" fill="#14213d">× V</text>
<line x1="220" y1="282" x2="220" y2="318" stroke="#9aa6bb" stroke-width="5"/><polygon points="220,336 208,314 232,314" fill="#9aa6bb"/>
<rect x="100" y="345" width="240" height="78" rx="18" fill="{c}"/>
<text x="220" y="398" text-anchor="middle" font-family="P" font-weight="800" font-size="44" fill="#fff">Wh</text>"""

M["blocks"] = """
<defs><marker id="ar2" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#9aa6bb"/></marker></defs>
<g font-family="P" font-weight="800" font-size="30" text-anchor="middle">
<rect x="40" y="45" width="230" height="78" rx="18" fill="{c}" fill-opacity=".12" stroke="{c}" stroke-width="4"/><text x="155" y="95" fill="{c}">센서</text>
<rect x="105" y="180" width="230" height="78" rx="18" fill="{c}"/><text x="220" y="230" fill="#fff">제어 장치</text>
<rect x="170" y="315" width="230" height="78" rx="18" fill="{c}" fill-opacity=".12" stroke="{c}" stroke-width="4"/><text x="285" y="365" fill="{c}">액추에이터</text></g>
<g stroke="#9aa6bb" stroke-width="5" fill="none" marker-end="url(#ar2)"><path d="M155 130 q0 30 -0 45"/><path d="M285 265 q0 25 0 42"/></g>"""

M["resistor"] = """
<line x1="20" y1="220" x2="420" y2="220" stroke="#9aa6bb" stroke-width="9" stroke-linecap="round"/>
<rect x="110" y="165" width="220" height="110" rx="50" fill="#e9d3a8" stroke="#c9ad78" stroke-width="4"/>
<g><rect x="148" y="167" width="20" height="106" fill="#d22f2f"/><rect x="183" y="167" width="20" height="106" fill="#d22f2f"/><rect x="218" y="167" width="20" height="106" fill="#7a4a21"/><rect x="278" y="167" width="20" height="106" fill="#c9a227"/></g>
<text x="220" y="370" text-anchor="middle" font-family="P" font-weight="800" font-size="44" fill="{c}">220Ω</text>"""

M["sigmoid"] = """
<g stroke="#e3e9f3" stroke-width="2"><line x1="50" y1="370" x2="400" y2="370"/><line x1="50" y1="70" x2="400" y2="70" stroke-dasharray="8 8"/><line x1="50" y1="220" x2="400" y2="220" stroke-dasharray="8 8"/></g>
<path d="M50 336 C 160 336, 190 330, 215 220 S 270 104, 400 104" fill="none" stroke="{c}" stroke-width="8" stroke-linecap="round"/>
<g fill="#3b6fb6"><circle cx="80" cy="370" r="15"/><circle cx="125" cy="370" r="15"/><circle cx="165" cy="370" r="15"/><circle cx="215" cy="370" r="15"/></g>
<g fill="#e07a1f"><circle cx="230" cy="70" r="15"/><circle cx="285" cy="70" r="15"/><circle cx="330" cy="70" r="15"/><circle cx="375" cy="70" r="15"/></g>
<circle cx="215" cy="220" r="16" fill="#fff" stroke="#14213d" stroke-width="5"/>
<text x="240" y="232" font-family="P" font-weight="800" font-size="32" fill="#14213d">0.5</text>"""

M["pot"] = """
<line x1="20" y1="250" x2="420" y2="250" stroke="#9aa6bb" stroke-width="9" stroke-linecap="round"/>
<rect x="90" y="210" width="260" height="80" rx="24" fill="#e9d3a8" stroke="#c9ad78" stroke-width="4"/>
<line x1="270" y1="120" x2="270" y2="192" stroke="#e07a1f" stroke-width="9" stroke-linecap="round"/>
<path d="M252 186 L288 186 L270 212 Z" fill="#e07a1f"/>
<g stroke="#9aa6bb" stroke-width="6" stroke-linecap="round" fill="none"><path d="M150 120 H230 M150 120 l14 -12 M150 120 l14 12"/><path d="M310 120 H390 M390 120 l-14 -12 M390 120 l-14 12"/></g>
<text x="220" y="370" text-anchor="middle" font-family="P" font-weight="800" font-size="44" fill="{c}">10kΩ</text>"""

M["diode"] = """
<line x1="20" y1="200" x2="420" y2="200" stroke="#9aa6bb" stroke-width="9" stroke-linecap="round"/>
<rect x="110" y="160" width="220" height="80" rx="20" fill="#2b2b2b"/>
<rect x="282" y="160" width="24" height="80" fill="#d9d9d9"/>
<line x1="120" y1="320" x2="290" y2="320" stroke="{c}" stroke-width="10" stroke-linecap="round"/>
<path d="M330 320 L292 296 L292 344 Z" fill="{c}"/>
<line x1="150" y1="90" x2="250" y2="90" stroke="#d1495b" stroke-width="9" stroke-linecap="round"/>
<path d="M110 90 L148 66 L148 114 Z" fill="#d1495b"/>
<g stroke="#d1495b" stroke-width="9" stroke-linecap="round"><line x1="285" y1="70" x2="325" y2="110"/><line x1="325" y1="70" x2="285" y2="110"/></g>
<text x="220" y="400" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">정방향만 통과</text>"""

M["led"] = """
<defs><radialGradient id="ledglow"><stop offset="0" stop-color="#ff5a5a" stop-opacity="0.45"/><stop offset="1" stop-color="#ff5a5a" stop-opacity="0"/></radialGradient></defs>
<circle cx="220" cy="140" r="120" fill="url(#ledglow)"/>
<path d="M180 210 L180 120 A40 40 0 0 1 260 120 L260 210 Z" fill="#e23b3b" opacity="0.9"/>
<rect x="168" y="204" width="96" height="18" rx="4" fill="#e23b3b" opacity="0.9"/>
<line x1="200" y1="222" x2="200" y2="330" stroke="#9aa6bb" stroke-width="9" stroke-linecap="round"/>
<line x1="240" y1="222" x2="240" y2="300" stroke="#9aa6bb" stroke-width="9" stroke-linecap="round"/>
<g stroke="#e07a1f" stroke-width="7" stroke-linecap="round"><line x1="90" y1="100" x2="130" y2="115"/><line x1="350" y1="100" x2="310" y2="115"/><line x1="220" y1="20" x2="220" y2="48"/><line x1="120" y1="40" x2="148" y2="68"/><line x1="320" y1="40" x2="292" y2="68"/></g>
<text x="220" y="400" text-anchor="middle" font-family="P" font-weight="800" font-size="40" fill="{c}">전기 → 빛</text>"""

M["appliances"] = """
<rect x="60" y="90" width="130" height="250" rx="16" fill="#f4f6f9" stroke="#7d8798" stroke-width="6"/>
<line x1="60" y1="185" x2="190" y2="185" stroke="#7d8798" stroke-width="5"/>
<line x1="170" y1="120" x2="170" y2="165" stroke="#7d8798" stroke-width="7" stroke-linecap="round"/><line x1="170" y1="205" x2="170" y2="250" stroke="#7d8798" stroke-width="7" stroke-linecap="round"/>
<rect x="225" y="100" width="170" height="70" rx="20" fill="#f8f9fb" stroke="#7d8798" stroke-width="6"/>
<line x1="245" y1="150" x2="375" y2="150" stroke="#9aa6bb" stroke-width="5"/>
<rect x="235" y="230" width="150" height="110" rx="14" fill="#f8f9fb" stroke="#7d8798" stroke-width="6"/>
<circle cx="310" cy="290" r="36" fill="#dce9f7" stroke="#7d8798" stroke-width="5"/>
<g fill="{c}"><circle cx="125" cy="140" r="14"/><circle cx="352" cy="125" r="10"/></g>
<text x="220" y="405" text-anchor="middle" font-family="P" font-weight="800" font-size="40" fill="{c}">알아채기 → 움직이기</text>"""

M["heatmove"] = """
<rect x="50" y="80" width="150" height="270" rx="16" fill="#e6f0fb" stroke="#7d8798" stroke-width="6"/>
<line x1="50" y1="190" x2="200" y2="190" stroke="#7d8798" stroke-width="5"/>
<text x="125" y="290" text-anchor="middle" font-family="P" font-weight="800" font-size="40" fill="#3b6fb6">차갑게</text>
<line x1="215" y1="215" x2="320" y2="215" stroke="#d1495b" stroke-width="12" stroke-linecap="round"/>
<path d="M310 190 L355 215 L310 240 Z" fill="#d1495b"/>
<g fill="none" stroke="#d1495b" stroke-width="7" stroke-linecap="round"><path d="M365 260 q12 -20 0 -40 q-12 -20 0 -40"/><path d="M395 260 q12 -20 0 -40 q-12 -20 0 -40"/></g>
<text x="268" y="185" text-anchor="middle" font-family="P" font-weight="800" font-size="40" fill="#d1495b">열</text>
<text x="220" y="410" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">안의 열을 밖으로</text>"""

M["induction"] = """
<rect x="70" y="250" width="300" height="60" rx="12" fill="#d9dee2"/>
<rect x="60" y="226" width="320" height="24" rx="6" fill="#eef3f6" stroke="#9aa3ab" stroke-width="3"/>
<g fill="#e3a66f" stroke="#c27a3e" stroke-width="3"><circle cx="120" cy="280" r="11"/><circle cx="160" cy="280" r="11"/><circle cx="280" cy="280" r="11"/><circle cx="320" cy="280" r="11"/></g>
<path d="M110 120 L110 212 Q110 226 124 226 L316 226 Q330 226 330 212 L330 120 Z" fill="#e6f0fb" stroke="#7d8798" stroke-width="6"/>
<rect x="112" y="208" width="216" height="16" rx="6" fill="#d1495b"/>
<g fill="none" stroke="#7b4fb5" stroke-width="4" stroke-dasharray="10 8"><path d="M140 282 C140 190 300 190 300 282"/></g>
<g fill="none" stroke="#d1495b" stroke-width="7" stroke-linecap="round"><path d="M180 190 q10 -16 0 -32 q-10 -16 0 -32"/><path d="M220 190 q10 -16 0 -32 q-10 -16 0 -32"/><path d="M260 190 q10 -16 0 -32 q-10 -16 0 -32"/></g>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">냄비가 스스로 뜨겁게</text>"""

M["microwave"] = """
<rect x="50" y="100" width="340" height="220" rx="18" fill="#e4e8eb" stroke="#333" stroke-width="5"/>
<rect x="70" y="120" width="220" height="180" rx="10" fill="#4a5259"/>
<ellipse cx="180" cy="280" rx="80" ry="10" fill="#c9ced2"/>
<path d="M130 230 Q134 272 160 272 L200 272 Q226 272 230 230 Z" fill="#fff" stroke="#333" stroke-width="4"/>
<ellipse cx="180" cy="230" rx="50" ry="10" fill="#f3d9a4" stroke="#333" stroke-width="3"/>
<polyline points="86,160 101,150 116,160 131,170 146,160 161,150 176,160 191,170 206,160 221,150 236,160 251,170 266,160 274,154" fill="none" stroke="#3fd0de" stroke-width="5" stroke-linejoin="round"/>
<g fill="none" stroke="#d1495b" stroke-width="6" stroke-linecap="round"><path d="M160 214 q8 -10 0 -20 q-8 -10 0 -20"/><path d="M180 214 q8 -10 0 -20 q-8 -10 0 -20"/><path d="M200 214 q8 -10 0 -20 q-8 -10 0 -20"/></g>
<line x1="306" y1="116" x2="306" y2="304" stroke="#b8bfc5" stroke-width="3"/>
<rect x="320" y="128" width="54" height="30" rx="6" fill="#25292e"/>
<g fill="#fff" stroke="#b8bfc5" stroke-width="3"><rect x="322" y="180" width="50" height="22" rx="6"/><rect x="322" y="214" width="50" height="22" rx="6"/><rect x="322" y="248" width="50" height="22" rx="6"/></g>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">1초에 24억 5천만 번</text>"""

M["capacitor"] = """
<g stroke="#9a9a9a" stroke-width="7"><line x1="128" y1="240" x2="128" y2="330"/><line x1="152" y1="240" x2="152" y2="310"/><line x1="285" y1="250" x2="285" y2="320"/><line x1="315" y1="250" x2="315" y2="320"/></g>
<rect x="100" y="80" width="80" height="165" rx="12" fill="#2f5f9e"/>
<rect x="156" y="80" width="20" height="165" fill="#c9d6e6"/>
<ellipse cx="140" cy="84" rx="36" ry="6" fill="#9fb4cc"/>
<ellipse cx="300" cy="200" rx="58" ry="54" fill="#e0a33c" stroke="#b9781f" stroke-width="5"/>
<text x="300" y="212" text-anchor="middle" font-family="P" font-weight="800" font-size="32" fill="#5a3a0a">104</text>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">담았다가 한꺼번에</text>"""

M["comm"] = """<rect x="40" y="120" width="120" height="90" rx="12" fill="#1f8a9a" stroke="#126470" stroke-width="5"/>
<rect x="72" y="150" width="56" height="28" rx="4" fill="#1d1f22"/>
<rect x="290" y="125" width="100" height="80" rx="8" fill="#2b2e32"/>
<g stroke="#9aa3ab" stroke-width="5"><line x1="278" y1="140" x2="290" y2="140"/><line x1="278" y1="165" x2="290" y2="165"/><line x1="278" y1="190" x2="290" y2="190"/><line x1="390" y1="140" x2="402" y2="140"/><line x1="390" y1="165" x2="402" y2="165"/><line x1="390" y1="190" x2="402" y2="190"/></g>
<line x1="160" y1="165" x2="278" y2="165" stroke="#7d8798" stroke-width="6"/>
<path d="M60 310 L100 310 L100 260 L140 260 L140 310 L340 310 L340 260 L380 260" fill="none" stroke="#3a6db5" stroke-width="8" stroke-linejoin="round"/>
<g font-family="P" font-weight="800" font-size="30" fill="#3a6db5" text-anchor="middle"><text x="80" y="246">0</text><text x="120" y="246">1</text><text x="160" y="246">0</text><text x="200" y="246">0</text><text x="240" y="246">0</text><text x="280" y="246">0</text><text x="320" y="246">0</text><text x="360" y="246">1</text></g>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">0과 1로 주고받기</text>"""

M["uart"] = """<rect x="30" y="90" width="120" height="130" rx="12" fill="#1f8a9a" stroke="#126470" stroke-width="5"/>
<rect x="290" y="90" width="120" height="130" rx="12" fill="#1f8a9a" stroke="#126470" stroke-width="5"/>
<g font-family="P" font-weight="800" font-size="22" fill="#fff"><text x="138" y="128" text-anchor="end">TX</text><text x="138" y="178" text-anchor="end">RX</text><text x="302" y="128">TX</text><text x="302" y="178">RX</text></g>
<line x1="150" y1="120" x2="290" y2="170" stroke="#3a6db5" stroke-width="7"/><line x1="150" y1="170" x2="290" y2="120" stroke="#e07b1f" stroke-width="7"/>
<rect x="95" y="262" width="34" height="66" fill="#e3f4ec"/><rect x="323" y="262" width="34" height="66" fill="#e3f4ec"/>
<path d="M50 272 L95 272 L95 318 L129 318 L129 272 L163 272 L163 318 L289 318 L289 272 L323 272 L323 272 L390 272" fill="none" stroke="#3a6db5" stroke-width="7" stroke-linejoin="round"/>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="36" fill="{c}">시작 · 데이터 · 정지</text>"""

M["i2c"] = """<rect x="30" y="40" width="110" height="120" rx="12" fill="#1f8a9a" stroke="#126470" stroke-width="5"/>
<line x1="140" y1="80" x2="410" y2="80" stroke="#3a6db5" stroke-width="7"/><line x1="140" y1="125" x2="410" y2="125" stroke="#7b4fb5" stroke-width="7"/>
<g font-family="P" font-weight="800" font-size="22" fill="#fff"><text x="128" y="88" text-anchor="end">SDA</text><text x="128" y="133" text-anchor="end">SCL</text></g>
<g stroke-width="5"><line x1="190" y1="80" x2="190" y2="210" stroke="#3a6db5"/><line x1="220" y1="125" x2="220" y2="210" stroke="#7b4fb5"/><line x1="270" y1="80" x2="270" y2="210" stroke="#3a6db5"/><line x1="300" y1="125" x2="300" y2="210" stroke="#7b4fb5"/><line x1="350" y1="80" x2="350" y2="210" stroke="#3a6db5"/><line x1="380" y1="125" x2="380" y2="210" stroke="#7b4fb5"/></g>
<g fill="#2b2e32"><rect x="170" y="210" width="70" height="60" rx="6"/><rect x="250" y="210" width="70" height="60" rx="6"/><rect x="330" y="210" width="70" height="60" rx="6"/></g>
<g font-family="P" font-weight="800" font-size="24" fill="#3a6db5" text-anchor="middle"><text x="205" y="306">0x3C</text><text x="285" y="306">0x68</text><text x="365" y="306">0x77</text></g>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="36" fill="{c}">두 선 · 여럿 · 주소</text>"""

M["shortcut"] = """
<clipPath id="scut"><rect x="60" y="60" width="320" height="260" rx="16"/></clipPath>
<g clip-path="url(#scut)"><rect x="60" y="60" width="320" height="260" fill="#dbe9f5"/>
<ellipse cx="140" cy="330" rx="170" ry="100" fill="#eef5fb"/><ellipse cx="330" cy="330" rx="140" ry="90" fill="#ffffff"/>
<rect x="60" y="230" width="320" height="90" fill="#ffd24d" opacity="0.55"/></g>
<rect x="60" y="60" width="320" height="260" rx="16" fill="none" stroke="#333" stroke-width="5"/>
<polygon points="168,150 176,96 206,134" fill="#9aa3ab" stroke="#59616a" stroke-width="4"/><polygon points="272,150 264,96 234,134" fill="#9aa3ab" stroke="#59616a" stroke-width="4"/>
<polygon points="164,146 276,146 268,210 220,250 172,210" fill="#9aa3ab" stroke="#59616a" stroke-width="4" stroke-linejoin="round"/>
<polygon points="186,174 210,150 220,166 230,150 254,174 244,214 220,236 196,214" fill="#fff"/>
<circle cx="200" cy="180" r="6" fill="#222"/><circle cx="240" cy="180" r="6" fill="#222"/><ellipse cx="220" cy="214" rx="10" ry="7" fill="#222"/>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">늑대일까, 눈일까</text>"""

M["adc"] = """
<line x1="40" y1="190" x2="400" y2="190" stroke="#ddd" stroke-width="3"/>
<polyline points="40.0,177.3 43.6,164.3 47.2,153.1 50.8,144.3 54.4,138.1 58.0,134.4 61.6,133.1 65.2,133.9 68.8,136.2 72.4,139.3 76.0,142.8 79.6,145.9 83.2,148.3 86.8,149.6 90.4,149.7 94.0,148.7 97.6,146.7 101.2,144.4 104.8,142.1 108.4,140.5 112.0,140.3 115.6,141.8 119.2,145.6 122.8,151.8 126.4,160.5 130.0,171.4 133.6,184.2 137.2,198.1 140.8,212.6 144.4,226.7 148.0,239.7 151.6,250.9 155.2,259.7 158.8,265.7 162.4,268.6 166.0,268.5 169.6,265.6 173.2,260.4 176.8,253.5 180.4,245.5 184.0,237.2 187.6,229.2 191.2,222.0 194.8,216.1 198.4,211.5 202.0,208.5 205.6,206.6 209.2,205.6 212.8,205.0 216.4,204.2 220.0,202.7 223.6,199.9 227.2,195.5 230.8,189.3 234.4,181.2 238.0,171.5 241.6,160.6 245.2,149.0 248.8,137.4 252.4,126.7 256.0,117.4 259.6,110.3 263.2,105.9 266.8,104.6 270.4,106.5 274.0,111.5 277.6,119.3 281.2,129.3 284.8,140.8 288.4,153.2 292.0,165.7 295.6,177.5 299.2,188.0 302.8,196.8 306.4,203.7 310.0,208.6 313.6,211.6 317.2,213.2 320.8,213.8 324.4,214.0 328.0,214.3 331.6,215.3 335.2,217.3 338.8,220.7 342.4,225.4 346.0,231.3 349.6,238.1 353.2,245.3 356.8,252.2 360.4,258.2 364.0,262.6 367.6,264.8 371.2,264.4 374.8,261.0 378.4,254.7 382.0,245.6 385.6,234.1 389.2,220.7 392.8,206.3 396.4,191.6 400.0,177.3" fill="none" stroke="#3a6db5" stroke-width="6" stroke-linejoin="round"/>
<circle cx="40.0" cy="177.3" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="70.0" cy="137.2" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="100.0" cy="145.2" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="130.0" cy="171.4" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="160.0" cy="267.0" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="190.0" cy="224.3" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="220.0" cy="202.7" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="250.0" cy="133.7" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="280.0" cy="125.7" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="310.0" cy="208.6" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="340.0" cy="222.1" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="370.0" cy="264.8" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/><circle cx="400.0" cy="177.3" r="9" fill="#00798c" stroke="#fff" stroke-width="3"/>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">1초에 44,100번</text>"""

M["breadboard"] = """
<rect x="40" y="40" width="360" height="290" rx="14" fill="#f4f4f2" stroke="#c9c9c4" stroke-width="4"/>
<line x1="52" y1="60" x2="388" y2="60" stroke="#d1495b" stroke-width="3"/><line x1="52" y1="118" x2="388" y2="118" stroke="#3a6db5" stroke-width="3"/>
<rect x="190.5" y="140" width="28" height="124" rx="6" fill="#00798c" opacity="0.3"/><rect x="246.5" y="140" width="28" height="124" rx="6" fill="#00798c" opacity="0.3"/>
<rect x="60" y="70" width="9" height="9" fill="#55595e"/><rect x="60" y="96" width="9" height="9" fill="#55595e"/><rect x="60" y="150" width="9" height="9" fill="#55595e"/><rect x="60" y="176" width="9" height="9" fill="#55595e"/><rect x="60" y="202" width="9" height="9" fill="#55595e"/><rect x="60" y="228" width="9" height="9" fill="#55595e"/><rect x="60" y="254" width="9" height="9" fill="#55595e"/><rect x="88" y="70" width="9" height="9" fill="#55595e"/><rect x="88" y="96" width="9" height="9" fill="#55595e"/><rect x="88" y="150" width="9" height="9" fill="#55595e"/><rect x="88" y="176" width="9" height="9" fill="#55595e"/><rect x="88" y="202" width="9" height="9" fill="#55595e"/><rect x="88" y="228" width="9" height="9" fill="#55595e"/><rect x="88" y="254" width="9" height="9" fill="#55595e"/><rect x="116" y="70" width="9" height="9" fill="#55595e"/><rect x="116" y="96" width="9" height="9" fill="#55595e"/><rect x="116" y="150" width="9" height="9" fill="#55595e"/><rect x="116" y="176" width="9" height="9" fill="#55595e"/><rect x="116" y="202" width="9" height="9" fill="#55595e"/><rect x="116" y="228" width="9" height="9" fill="#55595e"/><rect x="116" y="254" width="9" height="9" fill="#55595e"/><rect x="144" y="70" width="9" height="9" fill="#55595e"/><rect x="144" y="96" width="9" height="9" fill="#55595e"/><rect x="144" y="150" width="9" height="9" fill="#55595e"/><rect x="144" y="176" width="9" height="9" fill="#55595e"/><rect x="144" y="202" width="9" height="9" fill="#55595e"/><rect x="144" y="228" width="9" height="9" fill="#55595e"/><rect x="144" y="254" width="9" height="9" fill="#55595e"/><rect x="172" y="70" width="9" height="9" fill="#55595e"/><rect x="172" y="96" width="9" height="9" fill="#55595e"/><rect x="172" y="150" width="9" height="9" fill="#55595e"/><rect x="172" y="176" width="9" height="9" fill="#55595e"/><rect x="172" y="202" width="9" height="9" fill="#55595e"/><rect x="172" y="228" width="9" height="9" fill="#55595e"/><rect x="172" y="254" width="9" height="9" fill="#55595e"/><rect x="200" y="70" width="9" height="9" fill="#55595e"/><rect x="200" y="96" width="9" height="9" fill="#55595e"/><rect x="200" y="150" width="9" height="9" fill="#55595e"/><rect x="200" y="176" width="9" height="9" fill="#55595e"/><rect x="200" y="202" width="9" height="9" fill="#55595e"/><rect x="200" y="228" width="9" height="9" fill="#55595e"/><rect x="200" y="254" width="9" height="9" fill="#55595e"/><rect x="228" y="70" width="9" height="9" fill="#55595e"/><rect x="228" y="96" width="9" height="9" fill="#55595e"/><rect x="228" y="150" width="9" height="9" fill="#55595e"/><rect x="228" y="176" width="9" height="9" fill="#55595e"/><rect x="228" y="202" width="9" height="9" fill="#55595e"/><rect x="228" y="228" width="9" height="9" fill="#55595e"/><rect x="228" y="254" width="9" height="9" fill="#55595e"/><rect x="256" y="70" width="9" height="9" fill="#55595e"/><rect x="256" y="96" width="9" height="9" fill="#55595e"/><rect x="256" y="150" width="9" height="9" fill="#55595e"/><rect x="256" y="176" width="9" height="9" fill="#55595e"/><rect x="256" y="202" width="9" height="9" fill="#55595e"/><rect x="256" y="228" width="9" height="9" fill="#55595e"/><rect x="256" y="254" width="9" height="9" fill="#55595e"/><rect x="284" y="70" width="9" height="9" fill="#55595e"/><rect x="284" y="96" width="9" height="9" fill="#55595e"/><rect x="284" y="150" width="9" height="9" fill="#55595e"/><rect x="284" y="176" width="9" height="9" fill="#55595e"/><rect x="284" y="202" width="9" height="9" fill="#55595e"/><rect x="284" y="228" width="9" height="9" fill="#55595e"/><rect x="284" y="254" width="9" height="9" fill="#55595e"/><rect x="312" y="70" width="9" height="9" fill="#55595e"/><rect x="312" y="96" width="9" height="9" fill="#55595e"/><rect x="312" y="150" width="9" height="9" fill="#55595e"/><rect x="312" y="176" width="9" height="9" fill="#55595e"/><rect x="312" y="202" width="9" height="9" fill="#55595e"/><rect x="312" y="228" width="9" height="9" fill="#55595e"/><rect x="312" y="254" width="9" height="9" fill="#55595e"/><rect x="340" y="70" width="9" height="9" fill="#55595e"/><rect x="340" y="96" width="9" height="9" fill="#55595e"/><rect x="340" y="150" width="9" height="9" fill="#55595e"/><rect x="340" y="176" width="9" height="9" fill="#55595e"/><rect x="340" y="202" width="9" height="9" fill="#55595e"/><rect x="340" y="228" width="9" height="9" fill="#55595e"/><rect x="340" y="254" width="9" height="9" fill="#55595e"/><rect x="368" y="70" width="9" height="9" fill="#55595e"/><rect x="368" y="96" width="9" height="9" fill="#55595e"/><rect x="368" y="150" width="9" height="9" fill="#55595e"/><rect x="368" y="176" width="9" height="9" fill="#55595e"/><rect x="368" y="202" width="9" height="9" fill="#55595e"/><rect x="368" y="228" width="9" height="9" fill="#55595e"/><rect x="368" y="254" width="9" height="9" fill="#55595e"/>
<rect x="48" y="274" width="344" height="18" rx="4" fill="#dcdcd6"/>
<circle cx='232.5' cy='124.5' r='56.0' fill='#ffd24d' opacity='0.5'/><polyline points='219.9,152.5 219.9,171.4 204.5,191.4 204.5,206.5' fill='none' stroke='#fff' stroke-width='9.9' stroke-linecap='round' stroke-linejoin='round'/><circle cx='204.5' cy='206.5' r='9.9' fill='#fff'/><polyline points='219.9,152.5 219.9,171.4 204.5,191.4 204.5,206.5' fill='none' stroke='#4a5056' stroke-width='5.9' stroke-linecap='round' stroke-linejoin='round'/><circle cx='204.5' cy='206.5' r='7.9' fill='#4a5056'/><polyline points='245.1,152.5 245.1,171.4 260.5,191.4 260.5,206.5' fill='none' stroke='#fff' stroke-width='9.9' stroke-linecap='round' stroke-linejoin='round'/><circle cx='260.5' cy='206.5' r='9.9' fill='#fff'/><polyline points='245.1,152.5 245.1,171.4 260.5,191.4 260.5,206.5' fill='none' stroke='#4a5056' stroke-width='5.9' stroke-linecap='round' stroke-linejoin='round'/><circle cx='260.5' cy='206.5' r='7.9' fill='#4a5056'/><path d='M210.1 146.9 L210.1 118.9 A22.4 22.4 0 0 1 254.9 118.9 L254.9 146.9 Z' fill='#e23b3b' stroke='#8a2020' stroke-width='2.5'/><rect x='204.5' y='144.1' width='56.0' height='9.8' rx='2' fill='#e23b3b' stroke='#8a2020' stroke-width='2.5'/>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">다섯 구멍이 한 묶음</text>"""

M["anc"] = """
<polyline points="50.0,90.0 53.0,85.5 55.9,81.0 58.9,76.7 61.8,72.7 64.8,68.8 67.7,65.4 70.7,62.3 73.7,59.6 76.6,57.4 79.6,55.8 82.5,54.6 85.5,54.1 88.5,54.1 91.4,54.6 94.4,55.8 97.3,57.4 100.3,59.6 103.2,62.3 106.2,65.4 109.2,68.8 112.1,72.7 115.1,76.7 118.0,81.0 121.0,85.5 124.0,90.0 126.9,94.5 129.9,99.0 132.8,103.3 135.8,107.3 138.7,111.2 141.7,114.6 144.7,117.7 147.6,120.4 150.6,122.6 153.5,124.2 156.5,125.4 159.4,125.9 162.4,125.9 165.4,125.4 168.3,124.2 171.3,122.6 174.2,120.4 177.2,117.7 180.2,114.6 183.1,111.2 186.1,107.3 189.0,103.3 192.0,99.0 194.9,94.5 197.9,90.0 200.9,85.5 203.8,81.0 206.8,76.7 209.7,72.7 212.7,68.8 215.6,65.4 218.6,62.3 221.6,59.6 224.5,57.4 227.5,55.8 230.4,54.6 233.4,54.1 236.4,54.1 239.3,54.6 242.3,55.8 245.2,57.4 248.2,59.6 251.1,62.3 254.1,65.4 257.1,68.8 260.0,72.7 263.0,76.7 265.9,81.0 268.9,85.5 271.9,90.0 274.8,94.5 277.8,99.0 280.7,103.3 283.7,107.3 286.6,111.2 289.6,114.6 292.6,117.7 295.5,120.4 298.5,122.6 301.4,124.2 304.4,125.4 307.3,125.9 310.3,125.9 313.3,125.4 316.2,124.2 319.2,122.6 322.1,120.4 325.1,117.7 328.1,114.6 331.0,111.2 334.0,107.3 336.9,103.3 339.9,99.0 342.8,94.5 345.8,90.0" fill="none" stroke="#d1495b" stroke-width="6" stroke-linejoin="round"/>
<text x="400" y="100" text-anchor="end" font-family="P" font-weight="800" font-size="34" fill="#333">+</text>
<polyline points="50.0,190.0 53.0,194.5 55.9,199.0 58.9,203.3 61.8,207.3 64.8,211.2 67.7,214.6 70.7,217.7 73.7,220.4 76.6,222.6 79.6,224.2 82.5,225.4 85.5,225.9 88.5,225.9 91.4,225.4 94.4,224.2 97.3,222.6 100.3,220.4 103.2,217.7 106.2,214.6 109.2,211.2 112.1,207.3 115.1,203.3 118.0,199.0 121.0,194.5 124.0,190.0 126.9,185.5 129.9,181.0 132.8,176.7 135.8,172.7 138.7,168.8 141.7,165.4 144.7,162.3 147.6,159.6 150.6,157.4 153.5,155.8 156.5,154.6 159.4,154.1 162.4,154.1 165.4,154.6 168.3,155.8 171.3,157.4 174.2,159.6 177.2,162.3 180.2,165.4 183.1,168.8 186.1,172.7 189.0,176.7 192.0,181.0 194.9,185.5 197.9,190.0 200.9,194.5 203.8,199.0 206.8,203.3 209.7,207.3 212.7,211.2 215.6,214.6 218.6,217.7 221.6,220.4 224.5,222.6 227.5,224.2 230.4,225.4 233.4,225.9 236.4,225.9 239.3,225.4 242.3,224.2 245.2,222.6 248.2,220.4 251.1,217.7 254.1,214.6 257.1,211.2 260.0,207.3 263.0,203.3 265.9,199.0 268.9,194.5 271.9,190.0 274.8,185.5 277.8,181.0 280.7,176.7 283.7,172.7 286.6,168.8 289.6,165.4 292.6,162.3 295.5,159.6 298.5,157.4 301.4,155.8 304.4,154.6 307.3,154.1 310.3,154.1 313.3,154.6 316.2,155.8 319.2,157.4 322.1,159.6 325.1,162.3 328.1,165.4 331.0,168.8 334.0,172.7 336.9,176.7 339.9,181.0 342.8,185.5 345.8,190.0" fill="none" stroke="#3a6db5" stroke-width="6" stroke-linejoin="round"/>
<text x="400" y="200" text-anchor="end" font-family="P" font-weight="800" font-size="34" fill="#333">=</text>
<line x1="50" y1="280" x2="346" y2="280" stroke="#14936a" stroke-width="8" stroke-linecap="round"/>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">소리 + 반대 소리 = 0</text>"""

M["gps"] = """
<circle cx="145" cy="130" r="100" fill="none" stroke="#00798c" stroke-width="5"/><circle cx="305" cy="130" r="100" fill="none" stroke="#7b4fb5" stroke-width="5"/><circle cx="225" cy="264" r="74" fill="none" stroke="#e07b1f" stroke-width="5"/>
<rect x="115" y="123" width="18" height="14" fill="#3a6db5"/><rect x="157" y="123" width="18" height="14" fill="#3a6db5"/><rect x="136" y="119" width="18" height="22" rx="3" fill="#9aa3ab"/><rect x="275" y="123" width="18" height="14" fill="#3a6db5"/><rect x="317" y="123" width="18" height="14" fill="#3a6db5"/><rect x="296" y="119" width="18" height="22" rx="3" fill="#9aa3ab"/><rect x="195" y="257" width="18" height="14" fill="#3a6db5"/><rect x="237" y="257" width="18" height="14" fill="#3a6db5"/><rect x="216" y="253" width="18" height="22" rx="3" fill="#9aa3ab"/>
<circle cx="225" cy="190" r="13" fill="#d1495b" stroke="#fff" stroke-width="4"/>
<text x="220" y="390" text-anchor="middle" font-family="P" font-weight="800" font-size="38" fill="{c}">거리 셋이 만나는 곳</text>"""

COVERS = {
    "통신 170 GPS": ("gps", "신호가 걸린 시간으로 거리를 재고\n위성 넷으로 위치를 찾아요"),
    "생활 기기 150 노이즈 캔슬링": ("anc", "소음을 듣고 거꾸로 된 소리를\n더해서 지워요"),
    "전자 부품 280 브레드보드": ("breadboard", "구멍 속 금속 띠가\n정해진 구멍끼리 이어 줘요"),
    "전자공학 170 아날로그와 디지털": ("adc", "일정한 간격으로 재서\n정해진 칸의 숫자로 적어요"),
    "인공지능 280 지름길 학습": ("shortcut", "정답률만 보지 말고\n무엇을 보고 맞혔는지 확인해요"),
    "통신 120 I2C": ("i2c", "두 가닥에 여럿을 매달고\n주소로 한 부품씩 불러요"),
    "통신 110 UART": ("uart", "TX는 상대 RX로,\n빠르기만 약속해요"),
    "통신 100 통신 첫걸음": ("comm", "0과 1을 약속한 규칙대로\n주고받는 일이에요"),
    "전자 부품 150 LED": ("led", "다이오드처럼 한쪽으로만 흐르고\n저항과 함께 달아서 써요"),
    "전자 부품 140 다이오드": ("diode", "띠 쪽으로만 전류를 내보내고\n반대쪽은 거의 막아요"),
    "전자 부품 130 가변저항": ("pot", "손잡이로 나누는 자리를 옮겨서\n출력 전압을 바꿔요"),  # 폴더: (그림, 한 줄 문구 — 강좌 본문 문장에서 가져옴, \n=줄바꿈)
    "인공지능 110 인공지능 첫걸음": ("fruit", "데이터에서 규칙을 배워\n처음 보는 상황에서도 판단해요"),
    "인공지능 120 kNN 알고리즘": ("knn", "나와 비슷한 이웃을 보면\n내가 누군지 알 수 있다"),
    "인공지능 140 로지스틱 회귀 개념편": ("sigmoid", "확률부터 계산하고\n기준을 넘으면 '예'로 판단해요"),
    "인공지능 135 선형 회귀 계산편": ("line", "평균점과 표 하나로\n기울기와 절편을 직접 구해요"),
    "인공지능 145 로지스틱 회귀 계산편": ("sigmoid", "점수를 식에 넣어\n확률을 직접 계산해요"),
    "인공지능 130 선형 회귀 개념편": ("line", "가장 잘 지나는 직선으로\n새 값의 숫자를 예측해요"),
    "전자공학 110 전압·전류·저항": ("circuit", "미는 힘, 흐르는 양,\n그 흐름을 막는 정도"),
    "전자공학 120 옴의 법칙": ("ohm", "전압·전류·저항을\n하나의 식으로 묶었어요"),
    "전자공학 130 키르히호프의 법칙": ("junction", "들어온 전류와 나간 전류는 같고\n한 바퀴 돌면 전압도 같아요"),
    "전자공학 150 전력과 전력량": ("power", "세기에 시간을 곱하면 총량,\n에너지는 Wh로 비교해요"),
    "전자공학 140 전압 분배": ("divider", "저항을 한 줄로 이으면\n저항 크기의 비율대로 나눠요"),
    "전자 부품 110 전자 부품 지도": ("blocks", "앞으로 배울 부품들이\n어느 칸에 들어가는지 보는 지도"),
    "전자 부품 120 저항": ("resistor", "전류가 지나가기 어렵게 만들어\n흐름을 원하는 만큼 줄여요"),
    "전자 부품 160 캐패시터": ("capacitor", "금속판 두 장 사이에\n전기를 모아 두는 부품이에요"),
    "생활 기기 100 생활 기기 들여다보기": ("appliances", "알아채고 판단하고 움직이는\n원리를 하나씩 들여다봐요"),
    "생활 기기 110 냉장고와 에어컨": ("heatmove", "안쪽의 열을\n바깥으로 옮기는 기계예요"),
    "생활 기기 120 인덕션": ("induction", "자기장으로 냄비 바닥에\n전류를 흘려서 데워요"),
    "생활 기기 130 전자레인지": ("microwave", "금속 상자에 가둔 전자파로\n음식이 스스로 뜨거워져요"),
}

SUB_LINES = {  # 오른쪽 부제의 줄바꿈을 직접 정할 때(짝을 이루는 말이 갈라지지 않게)
    "전자공학 150 전력과 전력량": ("mA와 mAh, W와 Wh는", "무엇이 다를까"),
}

TITLE_LINES = {  # 왼쪽 정사각형에 크게 넣을 제목 줄(없으면 띄어쓰기 기준으로 나눔)
    "인공지능 280 지름길 학습": ["지름길", "학습"],
    "전자공학 170 아날로그와 디지털": ["아날로그와", "디지털"],
    "전자 부품 280 브레드보드": ["브레드", "보드"],
    "생활 기기 150 노이즈 캔슬링": ["노이즈", "캔슬링"],
    "통신 170 GPS": ["GPS"],
    "통신 120 I2C": ["I2C"],
    "통신 110 UART": ["UART"],
    "통신 100 통신 첫걸음": ["통신", "첫걸음"],
    "생활 기기 100 생활 기기 들여다보기": ["생활 기기", "들여다보기"],
    "생활 기기 110 냉장고와 에어컨": ["냉장고와", "에어컨"],
    "생활 기기 130 전자레인지": ["전자", "레인지"],
    "전자공학 110 전압·전류·저항": ["전압", "전류", "저항"],
    "전자 부품 110 전자 부품 지도": ["전자 부품", "지도"],
    "전자 부품 130 가변저항": ["가변", "저항"],
    "전자 부품 140 다이오드": ["다이", "오드"],
    "인공지능 140 로지스틱 회귀 개념편": ["로지스틱", "회귀", "개념편"],
    "인공지능 145 로지스틱 회귀 계산편": ["로지스틱", "회귀", "계산편"],
    "인공지능 130 선형 회귀 개념편": ["선형 회귀", "개념편"],
    "인공지능 135 선형 회귀 계산편": ["선형 회귀", "계산편"],
}

# 왼쪽 630x630 = 블로그 목록 정사각형 썸네일 영역(분야 + 큰 제목만), 오른쪽 = 공유 미리보기에서만 보이는 보조 정보
PAGE = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:P;src:url(file://{font}/Paperlogy-4Regular.ttf);font-weight:400}}
@font-face{{font-family:P;src:url(file://{font}/Paperlogy-6SemiBold.ttf);font-weight:600}}
@font-face{{font-family:P;src:url(file://{font}/Paperlogy-8ExtraBold.ttf);font-weight:800}}
*{{margin:0;box-sizing:border-box}}
body{{width:1200px;height:630px;font-family:P;background:{bg};position:relative;overflow:hidden;word-break:keep-all}}
.sq{{position:absolute;left:0;top:0;width:630px;height:630px;background:{c};padding:64px 60px;display:flex;flex-direction:column}}
.chip{{align-self:flex-start;background:#fff;color:{c};font-weight:800;font-size:34px;padding:8px 24px;border-radius:40px}}
.tw{{flex:1;display:flex;align-items:center}}
h1{{font-weight:800;font-size:150px;line-height:1.08;color:#fff;letter-spacing:-2px;white-space:nowrap}}
.edge{{position:absolute;left:1000px;top:0;width:200px;height:630px;background:repeating-linear-gradient(135deg,{c}14 0 14px,transparent 14px 34px)}}
.rt{{position:absolute;left:655px;top:44px;width:320px;height:560px;display:flex;flex-direction:column;text-align:center}}
svg{{align-self:center}}
h2{{margin-top:22px;font-weight:800;font-size:32px;line-height:1.3;color:{c};text-wrap:balance}}
.quote{{margin-top:12px;font-size:23px;line-height:1.5;color:#3d4a63}}
.blog{{margin-top:auto;font-size:18px;color:#7a869c;font-weight:600}}
</style></head><body>
<div class="sq"><span class="chip">{field}</span><div class="tw"><h1>{t1}</h1></div></div>
<div class="edge"></div><div class="rt">
<svg width="270" height="270" viewBox="0 0 440 440">
<defs><marker id="ar" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#9aa6bb"/></marker></defs>
<rect x="0" y="0" width="440" height="440" rx="28" fill="#fff" stroke="#d6e2f5" stroke-width="3"/>{motif}
</svg>
<h2>{t2}</h2><p class="quote">{quote}</p><p class="blog">눈높이가 바닥에 있는 공학 연구소</p></div>
</body></html>"""

FIT_JS = """() => {  // 큰 제목: 정사각형 안(폭 510, 높이 여유)에 들어올 때까지 줄임
  const h1 = document.querySelector('h1'), tw = document.querySelector('.tw'), rt = document.querySelector('.rt');
  let s = 150; const fit = () => h1.scrollWidth <= tw.clientWidth && h1.scrollHeight <= tw.clientHeight;
  while (!fit() && s > 60) { s -= 2; h1.style.fontSize = s + 'px'; }
  const h2 = document.querySelector('h2'); let t = 32;
  while (rt.scrollHeight > rt.clientHeight && t > 24) { t -= 2; h2.style.fontSize = t + 'px'; }
  return {h1: s, h1fit: fit(), h2: t, right_overflow: rt.scrollHeight > rt.clientHeight,
          fonts: [...document.fonts].map(f => f.status)};
}"""


def meta(folder):
    t = open(os.path.join(ROOT, folder, "index.md"), encoding="utf-8").read()
    title = re.search(r'^title:\s*"?(.*?)"?\s*$', t, re.M).group(1)
    field = re.search(r'^field:\s*(.*?)\s*$', t, re.M).group(1)
    return title, field


def build(folders):
    import html
    from playwright.sync_api import sync_playwright
    report = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        p = b.new_page(viewport={"width": 1200, "height": 630})
        for folder in folders:
            motif, quote = COVERS[folder]
            title, field = meta(folder)
            t1, _, t2 = title.partition(":")
            c, bg = FIELD[field]
            lines = TITLE_LINES.get(folder) or t1.strip().rsplit(" ", 1)
            page = PAGE.format(font=FONT, bg=bg, c=c, field=html.escape(field), t1="<br>".join(map(html.escape, lines)),
                               t2=("<br>".join(map(html.escape, SUB_LINES[folder])) if folder in SUB_LINES else html.escape(t2.strip()).replace('/', '\u2060/\u2060')), quote="<br>".join(map(html.escape, quote.split("\n"))),
                               motif=M[motif].replace("{c}", c))
            tmp = os.path.join(ROOT, "build", f"cover_{folder}.html")
            os.makedirs(os.path.dirname(tmp), exist_ok=True)
            open(tmp, "w", encoding="utf-8").write(page)
            p.goto("file://" + tmp)
            p.evaluate("document.fonts.ready")
            p.wait_for_timeout(300)
            report[folder] = p.evaluate(FIT_JS)
            p.screenshot(path=os.path.join(ROOT, folder, "cover.png"))
        b.close()
    return report


if __name__ == "__main__":
    fs = [f.strip("/") for f in sys.argv[1:]] or list(COVERS)
    for k, v in build(fs).items():
        print(k, json.dumps(v, ensure_ascii=False))

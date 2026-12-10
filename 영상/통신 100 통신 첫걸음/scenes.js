// 원고 그림 scripts/블로그그림_통신첫걸음.py의 SVG 부품.
const CM_ART = {
  "board": "<rect x='-85.0' y='-55.0' width='170' height='110' rx='12' fill='#1f8a9a' stroke='#126470' stroke-width='4'/><rect x='-71.0' y='-45.0' width='12' height='10' rx='2' fill='#0d2b30'/><rect x='-47.33333333333333' y='-45.0' width='12' height='10' rx='2' fill='#0d2b30'/><rect x='-23.666666666666664' y='-45.0' width='12' height='10' rx='2' fill='#0d2b30'/><rect x='0.0' y='-45.0' width='12' height='10' rx='2' fill='#0d2b30'/><rect x='23.66666666666667' y='-45.0' width='12' height='10' rx='2' fill='#0d2b30'/><rect x='47.33333333333334' y='-45.0' width='12' height='10' rx='2' fill='#0d2b30'/><rect x='-36' y='-8' width='72' height='32' rx='4' fill='#1d1f22'/><text x='0.0' y='87.0' font-size='22' fill='#333' text-anchor='middle' font-weight='800'></text>",
  "chip": "<rect x='-60.0' y='-45.0' width='120' height='90' rx='8' fill='#2b2e32'/><line x1='-74.0' y1='-31.0' x2='-60.0' y2='-31.0' stroke='#9aa3ab' stroke-width='5' stroke-linecap='round' /><line x1='60.0' y1='-31.0' x2='74.0' y2='-31.0' stroke='#9aa3ab' stroke-width='5' stroke-linecap='round' /><line x1='-74.0' y1='-10.3' x2='-60.0' y2='-10.3' stroke='#9aa3ab' stroke-width='5' stroke-linecap='round' /><line x1='60.0' y1='-10.3' x2='74.0' y2='-10.3' stroke='#9aa3ab' stroke-width='5' stroke-linecap='round' /><line x1='-74.0' y1='10.3' x2='-60.0' y2='10.3' stroke='#9aa3ab' stroke-width='5' stroke-linecap='round' /><line x1='60.0' y1='10.3' x2='74.0' y2='10.3' stroke='#9aa3ab' stroke-width='5' stroke-linecap='round' /><line x1='-74.0' y1='31.0' x2='-60.0' y2='31.0' stroke='#9aa3ab' stroke-width='5' stroke-linecap='round' /><line x1='60.0' y1='31.0' x2='74.0' y2='31.0' stroke='#9aa3ab' stroke-width='5' stroke-linecap='round' /><circle cx='-44.0' cy='-29.0' r='5' fill='#666'/><text x='0.0' y='77.0' font-size='22' fill='#333' text-anchor='middle' font-weight='800'></text>",
  "phone0": "<rect x='-36' y='-70' width='72' height='140' rx='14' fill='#2b2e32'/><rect x='-28' y='-56' width='56' height='108' rx='6' fill='#dfe7ee'/><circle cx='30' cy='-34' r='7' fill='#777' stroke='#555' stroke-width='2'/>",
  "phone1": "<polygon points='38,-44 250,-120 250,40 38,-24' fill='#fff3b0' opacity='.9'/><rect x='-36' y='-70' width='72' height='140' rx='14' fill='#2b2e32'/><rect x='-28' y='-56' width='56' height='108' rx='6' fill='#dfe7ee'/><circle cx='30' cy='-34' r='7' fill='#ffd23f' stroke='#555' stroke-width='2'/>",
  "db25": "<path d='M-120,-46 L120,-46 L100,46 L-100,46 Z' fill='#c9ced3' stroke='#5c636a' stroke-width='4'/><circle cx='-96' cy='-16' r='5' fill='#5c636a'/><circle cx='-80' cy='-16' r='5' fill='#5c636a'/><circle cx='-64' cy='-16' r='5' fill='#5c636a'/><circle cx='-48' cy='-16' r='5' fill='#5c636a'/><circle cx='-32' cy='-16' r='5' fill='#5c636a'/><circle cx='-16' cy='-16' r='5' fill='#5c636a'/><circle cx='0' cy='-16' r='5' fill='#5c636a'/><circle cx='16' cy='-16' r='5' fill='#5c636a'/><circle cx='32' cy='-16' r='5' fill='#5c636a'/><circle cx='48' cy='-16' r='5' fill='#5c636a'/><circle cx='64' cy='-16' r='5' fill='#5c636a'/><circle cx='80' cy='-16' r='5' fill='#5c636a'/><circle cx='96' cy='-16' r='5' fill='#5c636a'/><circle cx='-88' cy='16' r='5' fill='#5c636a'/><circle cx='-72' cy='16' r='5' fill='#5c636a'/><circle cx='-56' cy='16' r='5' fill='#5c636a'/><circle cx='-40' cy='16' r='5' fill='#5c636a'/><circle cx='-24' cy='16' r='5' fill='#5c636a'/><circle cx='-8' cy='16' r='5' fill='#5c636a'/><circle cx='8' cy='16' r='5' fill='#5c636a'/><circle cx='24' cy='16' r='5' fill='#5c636a'/><circle cx='40' cy='16' r='5' fill='#5c636a'/><circle cx='56' cy='16' r='5' fill='#5c636a'/><circle cx='72' cy='16' r='5' fill='#5c636a'/><circle cx='88' cy='16' r='5' fill='#5c636a'/>",
  "usb": "<rect x='-46' y='-24' width='92' height='48' rx='6' fill='#c9ced3' stroke='#5c636a' stroke-width='4'/><rect x='-32' y='-10' width='64' height='14' fill='#5c636a'/><rect x='46' y='-18' width='60' height='36' rx='8' fill='#3d4248'/>",
  "tele": "<rect x='-90' y='20' width='180' height='26' rx='6' fill='#8a6a46' stroke='#5d4630' stroke-width='3'/><line x1='-70.0' y1='14.0' x2='60.0' y2='-6.0' stroke='#555' stroke-width='8' stroke-linecap='round' /><circle cx='-16' cy='14' r='7' fill='#555'/><ellipse cx='66' cy='-12' rx='22' ry='12' fill='#2b2e32'/><rect x='-78' y='8' width='14' height='14' fill='#b08a5a'/>",
  "tape": "<rect x='0' y='0' width='180' height='40' fill='#fbf6e6' stroke='#c9b98a' stroke-width='3'/><circle cx='30' cy='20' r='6' fill='#333'/><rect x='54' y='15' width='40' height='10' rx='5' fill='#333'/>",
  "fire0": "<path d='M-105.0,0 L-100.92,-44.0 L-75.08,-44.0 L-71.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-103.0' y1='-22.0' x2='-73.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-61.0,0 L-56.92,-44.0 L-31.08,-44.0 L-27.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-59.0' y1='-22.0' x2='-29.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-17.0,0 L-12.92,-44.0 L12.92,-44.0 L17.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-15.0' y1='-22.0' x2='15.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M27.0,0 L31.08,-44.0 L56.92,-44.0 L61.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='29.0' y1='-22.0' x2='59.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M71.0,0 L75.08,-44.0 L100.92,-44.0 L105.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='73.0' y1='-22.0' x2='103.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' />",
  "fire1": "<path d='M-105.0,0 L-100.92,-44.0 L-75.08,-44.0 L-71.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-103.0' y1='-22.0' x2='-73.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-88.0,-84.0 C-70.0,-62.0 -72.0,-48.0 -88.0,-44.0 C-104.0,-48.0 -106.0,-62.0 -88.0,-84.0 Z' fill='#f2661f'/><path d='M-88.0,-66.0 C-80.0,-56.0 -81.0,-47.0 -88.0,-44.0 C-95.0,-47.0 -96.0,-56.0 -88.0,-66.0 Z' fill='#ffd23f'/><path d='M-61.0,0 L-56.92,-44.0 L-31.08,-44.0 L-27.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-59.0' y1='-22.0' x2='-29.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-17.0,0 L-12.92,-44.0 L12.92,-44.0 L17.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-15.0' y1='-22.0' x2='15.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M27.0,0 L31.08,-44.0 L56.92,-44.0 L61.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='29.0' y1='-22.0' x2='59.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M71.0,0 L75.08,-44.0 L100.92,-44.0 L105.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='73.0' y1='-22.0' x2='103.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' />",
  "fire2": "<path d='M-105.0,0 L-100.92,-44.0 L-75.08,-44.0 L-71.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-103.0' y1='-22.0' x2='-73.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-88.0,-84.0 C-70.0,-62.0 -72.0,-48.0 -88.0,-44.0 C-104.0,-48.0 -106.0,-62.0 -88.0,-84.0 Z' fill='#f2661f'/><path d='M-88.0,-66.0 C-80.0,-56.0 -81.0,-47.0 -88.0,-44.0 C-95.0,-47.0 -96.0,-56.0 -88.0,-66.0 Z' fill='#ffd23f'/><path d='M-61.0,0 L-56.92,-44.0 L-31.08,-44.0 L-27.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-59.0' y1='-22.0' x2='-29.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-44.0,-84.0 C-26.0,-62.0 -28.0,-48.0 -44.0,-44.0 C-60.0,-48.0 -62.0,-62.0 -44.0,-84.0 Z' fill='#f2661f'/><path d='M-44.0,-66.0 C-36.0,-56.0 -37.0,-47.0 -44.0,-44.0 C-51.0,-47.0 -52.0,-56.0 -44.0,-66.0 Z' fill='#ffd23f'/><path d='M-17.0,0 L-12.92,-44.0 L12.92,-44.0 L17.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-15.0' y1='-22.0' x2='15.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M27.0,0 L31.08,-44.0 L56.92,-44.0 L61.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='29.0' y1='-22.0' x2='59.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M71.0,0 L75.08,-44.0 L100.92,-44.0 L105.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='73.0' y1='-22.0' x2='103.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' />",
  "fire3": "<path d='M-105.0,0 L-100.92,-44.0 L-75.08,-44.0 L-71.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-103.0' y1='-22.0' x2='-73.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-88.0,-84.0 C-70.0,-62.0 -72.0,-48.0 -88.0,-44.0 C-104.0,-48.0 -106.0,-62.0 -88.0,-84.0 Z' fill='#f2661f'/><path d='M-88.0,-66.0 C-80.0,-56.0 -81.0,-47.0 -88.0,-44.0 C-95.0,-47.0 -96.0,-56.0 -88.0,-66.0 Z' fill='#ffd23f'/><path d='M-61.0,0 L-56.92,-44.0 L-31.08,-44.0 L-27.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-59.0' y1='-22.0' x2='-29.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-44.0,-84.0 C-26.0,-62.0 -28.0,-48.0 -44.0,-44.0 C-60.0,-48.0 -62.0,-62.0 -44.0,-84.0 Z' fill='#f2661f'/><path d='M-44.0,-66.0 C-36.0,-56.0 -37.0,-47.0 -44.0,-44.0 C-51.0,-47.0 -52.0,-56.0 -44.0,-66.0 Z' fill='#ffd23f'/><path d='M-17.0,0 L-12.92,-44.0 L12.92,-44.0 L17.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-15.0' y1='-22.0' x2='15.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M0.0,-84.0 C18.0,-62.0 16.0,-48.0 0.0,-44.0 C-16.0,-48.0 -18.0,-62.0 0.0,-84.0 Z' fill='#f2661f'/><path d='M0.0,-66.0 C8.0,-56.0 7.0,-47.0 0.0,-44.0 C-7.0,-47.0 -8.0,-56.0 0.0,-66.0 Z' fill='#ffd23f'/><path d='M27.0,0 L31.08,-44.0 L56.92,-44.0 L61.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='29.0' y1='-22.0' x2='59.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M71.0,0 L75.08,-44.0 L100.92,-44.0 L105.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='73.0' y1='-22.0' x2='103.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' />",
  "fire4": "<path d='M-105.0,0 L-100.92,-44.0 L-75.08,-44.0 L-71.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-103.0' y1='-22.0' x2='-73.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-88.0,-84.0 C-70.0,-62.0 -72.0,-48.0 -88.0,-44.0 C-104.0,-48.0 -106.0,-62.0 -88.0,-84.0 Z' fill='#f2661f'/><path d='M-88.0,-66.0 C-80.0,-56.0 -81.0,-47.0 -88.0,-44.0 C-95.0,-47.0 -96.0,-56.0 -88.0,-66.0 Z' fill='#ffd23f'/><path d='M-61.0,0 L-56.92,-44.0 L-31.08,-44.0 L-27.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-59.0' y1='-22.0' x2='-29.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-44.0,-84.0 C-26.0,-62.0 -28.0,-48.0 -44.0,-44.0 C-60.0,-48.0 -62.0,-62.0 -44.0,-84.0 Z' fill='#f2661f'/><path d='M-44.0,-66.0 C-36.0,-56.0 -37.0,-47.0 -44.0,-44.0 C-51.0,-47.0 -52.0,-56.0 -44.0,-66.0 Z' fill='#ffd23f'/><path d='M-17.0,0 L-12.92,-44.0 L12.92,-44.0 L17.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-15.0' y1='-22.0' x2='15.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M0.0,-84.0 C18.0,-62.0 16.0,-48.0 0.0,-44.0 C-16.0,-48.0 -18.0,-62.0 0.0,-84.0 Z' fill='#f2661f'/><path d='M0.0,-66.0 C8.0,-56.0 7.0,-47.0 0.0,-44.0 C-7.0,-47.0 -8.0,-56.0 0.0,-66.0 Z' fill='#ffd23f'/><path d='M27.0,0 L31.08,-44.0 L56.92,-44.0 L61.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='29.0' y1='-22.0' x2='59.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M44.0,-84.0 C62.0,-62.0 60.0,-48.0 44.0,-44.0 C28.0,-48.0 26.0,-62.0 44.0,-84.0 Z' fill='#f2661f'/><path d='M44.0,-66.0 C52.0,-56.0 51.0,-47.0 44.0,-44.0 C37.0,-47.0 36.0,-56.0 44.0,-66.0 Z' fill='#ffd23f'/><path d='M71.0,0 L75.08,-44.0 L100.92,-44.0 L105.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='73.0' y1='-22.0' x2='103.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' />",
  "fire5": "<path d='M-105.0,0 L-100.92,-44.0 L-75.08,-44.0 L-71.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-103.0' y1='-22.0' x2='-73.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-88.0,-84.0 C-70.0,-62.0 -72.0,-48.0 -88.0,-44.0 C-104.0,-48.0 -106.0,-62.0 -88.0,-84.0 Z' fill='#f2661f'/><path d='M-88.0,-66.0 C-80.0,-56.0 -81.0,-47.0 -88.0,-44.0 C-95.0,-47.0 -96.0,-56.0 -88.0,-66.0 Z' fill='#ffd23f'/><path d='M-61.0,0 L-56.92,-44.0 L-31.08,-44.0 L-27.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-59.0' y1='-22.0' x2='-29.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M-44.0,-84.0 C-26.0,-62.0 -28.0,-48.0 -44.0,-44.0 C-60.0,-48.0 -62.0,-62.0 -44.0,-84.0 Z' fill='#f2661f'/><path d='M-44.0,-66.0 C-36.0,-56.0 -37.0,-47.0 -44.0,-44.0 C-51.0,-47.0 -52.0,-56.0 -44.0,-66.0 Z' fill='#ffd23f'/><path d='M-17.0,0 L-12.92,-44.0 L12.92,-44.0 L17.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='-15.0' y1='-22.0' x2='15.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M0.0,-84.0 C18.0,-62.0 16.0,-48.0 0.0,-44.0 C-16.0,-48.0 -18.0,-62.0 0.0,-84.0 Z' fill='#f2661f'/><path d='M0.0,-66.0 C8.0,-56.0 7.0,-47.0 0.0,-44.0 C-7.0,-47.0 -8.0,-56.0 0.0,-66.0 Z' fill='#ffd23f'/><path d='M27.0,0 L31.08,-44.0 L56.92,-44.0 L61.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='29.0' y1='-22.0' x2='59.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M44.0,-84.0 C62.0,-62.0 60.0,-48.0 44.0,-44.0 C28.0,-48.0 26.0,-62.0 44.0,-84.0 Z' fill='#f2661f'/><path d='M44.0,-66.0 C52.0,-56.0 51.0,-47.0 44.0,-44.0 C37.0,-47.0 36.0,-56.0 44.0,-66.0 Z' fill='#ffd23f'/><path d='M71.0,0 L75.08,-44.0 L100.92,-44.0 L105.0,0 Z' fill='#a9a39a' stroke='#6f6a63' stroke-width='2.5'/><line x1='73.0' y1='-22.0' x2='103.0' y2='-22.0' stroke='#6f6a63' stroke-width='2.0' stroke-linecap='round' /><path d='M88.0,-84.0 C106.0,-62.0 104.0,-48.0 88.0,-44.0 C72.0,-48.0 70.0,-62.0 88.0,-84.0 Z' fill='#f2661f'/><path d='M88.0,-66.0 C96.0,-56.0 95.0,-47.0 88.0,-44.0 C81.0,-47.0 80.0,-56.0 88.0,-66.0 Z' fill='#ffd23f'/>"
};
const SCENES = (() => {
  const scenes = {};
  const DATA = '#3a6db5', CLK = '#7b4fb5', O = '#e07b1f', G = '#14936a', TEAL = '#00798c', R = '#d1495b';
  const INK = '#263440', MUTED = '#546574', SILVER = '#8696a5', EDGE = '#bbd6cb', PAPER = '#f9fcfa';
  const C = [DATA, O, CLK, G];
  const TINT = { [DATA]:'#e2ebf7', [O]:'#fdeedd', [CLK]:'#efe7f8', [G]:'#e3f4ec', [R]:'#fbe4e8', [TEAL]:'#dff1f4' };
  const A = '01000001';
  const GROUP = (p, tx = '') => el('g', tx ? {transform:tx} : {}, p);
  const RCT = (p,x,y,width,height,fill=PAPER,stroke='none',rx=16,sw=3) =>
    el('rect',{x,y,width,height,rx,fill,stroke,'stroke-width':sw},p);
  const line = (p,x1,y1,x2,y2,stroke=SILVER,sw=5,dash='') =>
    el('line',{x1,y1,x2,y2,stroke,'stroke-width':sw,'stroke-linecap':'round',
      ...(dash ? {'stroke-dasharray':dash} : {})},p);
  const path = (p,d,stroke=SILVER,sw=5,fill='none') =>
    el('path',{d,stroke,fill,'stroke-width':sw,'stroke-linejoin':'round','stroke-linecap':'round'},p);
  const dot = (p,cx,cy,r,fill,stroke='none',sw=0) =>
    el('circle',{cx,cy,r,fill,stroke,'stroke-width':sw},p);
  function txt(p,x,y,content,size=40,color=INK,anchor='middle',weight=800){
    return el('text',{x,y,text:content,'font-size':size,'font-weight':weight,fill:color,'text-anchor':anchor},p);
  }
  function words(p,x,y,rows,size,leading,color=INK){
    rows.forEach((s,i)=>txt(p,x,y+i*leading,s,size,color));
  }
  function panel(p,x,y,w,h,color=G,fill=TINT[color],rx=22){
    const g=GROUP(p,'translate('+x+' '+y+')');
    RCT(g,0,0,w,h,fill,color,rx,2.5);
    return g;
  }
  function tag(p,x,y,w,h,label,color=G,size=35,solid=false){
    const mark=panel(p,x,y,w,h,color,solid?color:TINT[color],Math.min(23,h*.4));
    txt(mark,w/2,h/2+size*.33,label,size,solid?'#fff':color);
    return mark;
  }
  function icon(p,key,x,y,s=1){
    const node=GROUP(p,'translate('+x+' '+y+') scale('+s+')');
    node.innerHTML=CM_ART[key];
    node.dataset.part=key;
    return node;
  }
  function setIcon(node,key){
    if(node.dataset.part!==key){node.innerHTML=CM_ART[key];node.dataset.part=key;}
  }
  function colorArrow(p,x,y,x1,y1,color=O,sw=5){
    const node=GROUP(p), a=Math.atan2(y1-y,x1-x);
    const xx=x1-15*Math.cos(a), yy=y1-15*Math.sin(a);
    line(node,x,y,xx,yy,color,sw);
    path(node,'M'+x1+' '+y1+'L'+(xx+8*Math.sin(a))+' '+(yy-8*Math.cos(a))+'L'+(xx-8*Math.sin(a))+' '+(yy+8*Math.cos(a))+'Z','none',0,color);
    return node;
  }
  const clean = value => String(value).replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase();
  function locate(c,key,occurrence=1){
    if(typeof key==='number') return key;
    const query=clean(key);
    for(let i=0;i<c.words.length;i++){
      let span='';
      for(let j=i;j<c.words.length&&span.length<query.length;j++) span+=clean(c.words[j].text);
      if(span.startsWith(query)&&--occurrence===0) return Math.max(0,c.words[i].start-.035);
    }
    console.error(c.id+' 동작 기준어 없음: '+key);
    return 0;
  }
  function scene(title,draw,concept=0){
    return {init(c){
      c.id=this.id;
      const long=c.long,w=long?1520:820,h=long?780:652;
      const p=el('svg',{class:'abs',width:w,height:h,viewBox:'0 0 '+w+' '+h,
        style:{left:long?'200px':'20px',top:long?'72px':'14px'}},c.stage);
      p.dataset.cmScene=c.id;
      const color=C[concept-1]||G;
      RCT(p,6,6,w-12,h-12,PAPER,EDGE,26);
      RCT(p,15,15,w-30,long?77:66,TINT[color],'none',20);
      if(concept) tag(p,36,30,134,49,'개념 '+concept,color,33,true);
      const heading=txt(p,concept? w/2+50:w/2,long?67:61,title,long?49:39);
      const actions=[],visibility=new Map();
      const at=(key,n)=>locate(c,key,n);
      function appear(node,event,length=.26,hide=false){
        const entry=visibility.get(node)||{};
        entry[hide?'leave':'enter']=[at(event),length];
        visibility.set(node,entry);
        return node;
      }
      const animate=f=>actions.push(f);
      const step=(key,f,length=.55)=>{
        const start=at(key);
        animate(t=>f(E.ease(E.prog(t,start,length)),t,start));
      };
      draw({p,w,h,long,c,color,heading,at,step,animate,
        show:(node,event,length)=>appear(node,event,length),
        hide:(node,event,length)=>appear(node,event,length,true)});
      this.frameSteps=[...actions, t=>{
        for(const [node,entry] of visibility){
          const u=entry.enter?E.ease(E.prog(t,...entry.enter)):1;
          const v=entry.leave?1-E.ease(E.prog(t,...entry.leave)):1;
          node.setAttribute('opacity',u*v);
        }
      }];
    },frame(_c,t){this.frameSteps.forEach(f=>f(t));}};
  }
  function inks(o,node,key,duration=.6){
    const length=node.getTotalLength();
    node.setAttribute('stroke-dasharray',length+' '+length);
    o.step(key,u=>node.setAttribute('stroke-dashoffset',length*(1-u)),duration);
  }
  function bit(p,x,y,value,s=48,color=DATA){
    const g=GROUP(p,'translate('+x+' '+y+')');
    RCT(g,0,0,s,s,value==='1'?color:PAPER,color,8,3);
    txt(g,s/2,s*.75,value,Math.max(32,s*.74),value==='1'?'#fff':color);
    return g;
  }
  function bits(p,x,y,value,s=54,gap=10,color=DATA){
    return [...value].map((digit,i)=>bit(p,x+i*(s+gap),y,digit,s,color));
  }
  function wave(p,x,y,value,cw=80,amp=47,color=DATA,labels=true){
    const g=GROUP(p), coords=[];
    [...value].forEach((b,i)=>{
      const yy=y+(b==='1'?0:amp);
      coords.push((x+i*cw)+' '+yy,(x+(i+1)*cw)+' '+yy);
      if(labels)txt(g,x+(i+.5)*cw,y-19,b,34,color);
    });
    return [g,path(g,'M'+coords.join('L'),color,6)];
  }
  function clock(p,x,y,n,cw,amp=35){
    return wave(p,x,y,'01'.repeat(n),cw/2,amp,CLK,false);
  }
  function strip(p,x,y,w,h,ticks=false){
    const g=GROUP(p,'translate('+x+' '+y+')');
    RCT(g,0,0,w,h,'#e6e6e6',INK,5,3);
    RCT(g,1,1,w/2-1,h-2,'#ffd23f','none',3);
    if(ticks)for(let i=0;i<=4;i++)line(g,w*i/4,-9,w*i/4,h+11,CLK,4);
    return g;
  }
  function mountain(p,x,y,width,height,n,scale){
    const g=GROUP(p,'translate('+x+' '+y+')');
    const ridge=108*scale;
    path(g,'M'+(-width/2)+' '+height+'L'+(-ridge)+' 0H'+ridge+'L'+(width/2)+' '+height+'Z','#7aa36f',3,'#d7e8cf');
    const beacon=icon(g,'fire'+n,0,0,scale);
    return {g,beacon};
  }
  function boardLine(p,x,y,width,zoom,label=true){
    const group=GROUP(p,'translate('+x+' '+y+')');
    icon(group,'board',0,0,zoom);
    icon(group,'chip',width,0,zoom);
    line(group,86*zoom,0,width-76*zoom,0,TEAL,6);
    if(label){
      const baseline=55*zoom+50;
      txt(group,0,baseline,'보내는 보드',35,TEAL);
      txt(group,width,baseline,'받는 칩',35);
    }
    return group;
  }
  function runner(p,x,y){
    const group=GROUP(p,'translate('+x+' '+y+')');
    dot(group,1,-39,10,INK);
    path(group,'M-2 -34Q8 -33 8 -22L2 -8Q-2 0 -14 -3L-11 -20Q-9 -31 -2 -34Z','none',0,INK);
    path(group,'M-9 -5L-20 7L-33 12 M-6 -4L10 6L29 -1',INK,10);
    path(group,'M3 -24L18 -21L29 -31 M-5 -24L-17 -12L-27 -16',INK,8);
    return group;
  }

  function opening(o,shortIntro){
    const {p,w,long,show,at,animate,step}=o;
    const art=GROUP(p), m=mountain(art,w/2,long?310:300,long?510:420,long?232:195,0,long?1.5:1.34);
    const lamp=[at('불을 올렸어요'),at('켜거나 끄는')];
    animate(t=>setIcon(m.beacon,'fire'+(t<lamp[0]||t>=lamp[1]&&t<lamp[1]+.55?0:1)));
    show(tag(p,w/2-206,long?572:510,190,58,'켜기',O,39),'켜거나 끄는');
    show(tag(p,w/2+16,long?572:510,190,58,'끄기',DATA,39),'켜거나 끄는');
    const question=tag(p,w/2-(long?314:277),long?134:113,long?628:554,76,'적이 국경을 넘었다?',O,long?55:44);
    show(question,'어떻게 서울에');
    if(!shortIntro){
      step('아두이노와 센서도',u=>art.setAttribute('transform','translate('+(-u*190)+' '+(u*124)+') scale('+(1-u*.28)+')'),.78);
      show(boardLine(p,900,401,338,1.04),'아두이노와 센서도');
      show(tag(p,w/2-263,653,526,80,'통신 첫걸음',G,58,true),'통신의 첫걸음');
    }
  }
  scenes.L01=scene('불로 어떻게 소식을 알렸을까요?',o=>opening(o,false));
  scenes.L02=INTRO;
  scenes.L03=scene('부품끼리 말을 주고받는 법',o=>{
    const {p,w,show}=o;
    tag(p,148,138,w-296,92,'0과 1을 약속한 규칙대로 주고받는 일',G,50);
    show(boardLine(p,265,391,990,1.24,false),'아두이노가');
    show(txt(p,265,518,'아두이노',41,TEAL),'아두이노가');
    show(txt(p,1255,518,'온도 센서',41,TEAL),'아두이노가');
    show(tag(p,152,245,226,55,'지금 몇 도?',TEAL,41),'몇 도냐고');
    show(tag(p,1142,245,226,55,'25도',TEAL,41),'물으면');
    const signals=wave(p,515,457,'10100110',60,65,DATA,false);
    show(signals[0],'높였다 낮췄다');
    inks(o,signals[1],'높였다 낮췄다',.85);
    show(tag(p,187,565,268,61,'높은 전압 = 1',DATA,36),'높은 전압은');
    show(tag(p,1064,565,268,61,'낮은 전압 = 0',DATA,36),'낮은 전압은');
    show(tag(p,w/2-483,653,966,70,'순서는? 빠르기는? → 통신 규칙(프로토콜)',G,44,true),'프로토콜이라고');
  });
  function relayMountains(o,visible=0){
    const {w,long,p}=o, y=long?390:317, gap=long?268:143;
    const start=w/2-gap*2, root=GROUP(p);
    const mountains=Array.from({length:5},(_,i)=>mountain(root,start+i*gap,y,long?225:133,long?141:116,
      visible,long?.71:.53));
    const arrows=Array.from({length:4},(_,i)=>colorArrow(root,start+i*gap+gap*.27,y+70,start+(i+1)*gap-gap*.27,y+70,O,5));
    txt(root,long?215:140,y+(long?187:155),'국경 가까운 산',long?40:33);
    txt(root,long?w-218:w-164,y+(long?187:155),'서울 남산(목멱산)',long?40:33);
    return {root,mountains,arrows,start,gap,y};
  }
  scenes.L04=scene('불 개수로 소식을 전했어요',o=>{
    const {p,w,long,show,hide,at,animate}=o;
    const row=GROUP(p), words0=['아무 일 없음','적이 국경 밖에 나타남','적이 국경에 가까워짐','적이 국경을 넘음','우리 군과 싸움'];
    const cues=['불 하나는','둘은','셋은','넷은','다섯은'];
    const wide=long?970:756, x=(w-wide)/2;
    const rules=tag(row,x,113,wide,57,'불 개수 = 약속한 뜻(육지)',O,long?40:36);
    show(rules,'육지 쪽 약속은');
    const big=icon(row,'fire0',w/2,474,long?2.15:1.9);
    show(big,'아궁이가');hide(big,'육지 쪽 약속은');
    words0.forEach((label,i)=>{
      const atY=(long?192:189)+i*(long?98:77);
      const card=panel(row,x,atY,wide,long?78:64,O,TINT[O],14);
      icon(card,'fire'+(i+1),long?190:144,long?69:56,long?.76:.62);
      txt(card,long?344:271,long?52:43,(i+1)+'개',long?41:35,O,'start');
      txt(card,long?462:363,long?52:43,label,long?41:34,INK,'start');
      show(card,cues[i]);
    });
    hide(row,'산에서 산으로',.45);
    const network=relayMountains(o);
    show(network.root,'산에서 산으로',.55);
    const send=at('이어 올려서');
    animate(t=>{
      network.mountains.forEach((item,i)=>setIcon(item.beacon,'fire'+(t>=send+i*.42?2:0)));
      network.arrows.forEach((item,i)=>item.setAttribute('opacity',E.prog(t,send+(i+1)*.42,.35)));
    });
    const stripText=tag(network.root,(w-(long?1160:716))/2,180,long?1160:716,68,
      '낮에는 연기 · 밤에는 불빛',G,long?44:39);
    show(stripText,'이어 올려서');
    show(tag(network.root,(w-(long?1000:638))/2,long?632:536,long?1000:638,61,
      '12시간이면 목멱산까지',O,long?45:38),'열두 시간이면');
    const smoke=GROUP(network.root);
    const fx=network.start+network.gap*4;
    [0,1,2].forEach(i=>dot(smoke,fx+i*12,network.y-80-i*16,(long?14:11)+i*2,'#a7b0b3'));
    const smokeAt=at('남산까지');
    animate(t=>{
      smoke.setAttribute('transform','translate(0 '+(-28*E.prog(t,smokeAt,1.2))+')');
      smoke.setAttribute('opacity',E.prog(t,smokeAt,.35)*(1-E.prog(t,smokeAt+1,.6))*.68);
    });
  });
  scenes.L05=scene('불 개수로 소식을 전했어요',o=>{
    const {p,w,long,show,hide,at,animate}=o;
    const network=relayMountains(o,2);
    const old=GROUP(p);
    tag(old,(w-(long?1160:716))/2,180,long?1160:716,68,'낮에는 연기 · 밤에는 불빛',G,long?44:39);
    tag(old,(w-(long?1000:638))/2,long?632:536,long?1000:638,61,'12시간이면 목멱산까지',O,long?45:38);
    hide(old,'불을 하나씩');
    const one=at('불을 하나씩'), out=at('불이 안 보이면'), rainAt=at('비와 바람에'), run=at('달려가 알렸어요');
    const center=w/2, y=network.y;
    animate(t=>network.mountains.forEach((item,i)=>setIcon(item.beacon,'fire'+(i===2&&t>=out?0:t>=one?1:2))));
    show(tag(p,center-(long?368:292),long?158:111,long?736:584,61,'불이 안 보이면?',R,long?50:42),'불이 안 보이면');
    const rain=GROUP(p);
    for(let i=0;i<6;i++){
      const drop=line(rain,center-52+i*19,y-117,center-62+i*19,y-87,DATA,4);
      drop.dataset.layoutRole='line';
    }
    animate(t=>{
      const visible=E.prog(t,rainAt,.17)*(1-E.prog(t,run-.3,.19));
      rain.setAttribute('transform','translate(0 '+(10*Math.sin((t-rainAt)*14))+')');
      rain.setAttribute('opacity',.76*visible);
    });
    const route=GROUP(p);
    const startX=center+network.gap*(long?.14:-.20), endX=center+network.gap*(long?.69:.28);
    const routeY=y+(long?213:204), runnerScale=long?1:.74;
    line(route,startX,routeY+17,endX,routeY+17,R,4,'9 9');
    const runArt=runner(route,startX,routeY);
    txt(route,center,long?307:263,'봉수군이 달려가 알림',long?43:34,R);
    show(route,'달려가 알렸어요');
    animate(t=>{
      const progress=E.prog(t,run,1.35);
      const runnerX=startX+(endX-startX)*E.ease(progress);
      const runnerY=routeY-8*Math.sin(Math.PI*progress);
      runArt.setAttribute('transform','translate('+runnerX+' '+runnerY+') scale('+runnerScale+')');
    });
    show(tag(p,(w-(long?1050:710))/2,long?641:541,long?507:348,66,'뜻을 미리 약속',G,long?42:35),'뜻을 미리 정하고');
    show(tag(p,w/2+8,long?641:541,long?507:348,66,'끊기면 알아채기',G,long?42:35),'알아채는 것');
  });

  function flashlightPanels(o,solution=false){
    const {p,w,long,show,at,animate}=o, margin=long?58:27,gap=long?38:22;
    const pw=(w-margin*2-gap)/2, y=long?143:109,h=long?481:449;
    const left=panel(p,margin,y,pw,h,O,TINT[O]),right=panel(p,margin+pw+gap,y,pw,h,CLK,TINT[CLK]);
    txt(left,pw/2,56,'보내는 쪽',long?46:37,O);
    txt(right,pw/2,56,'받는 쪽',long?46:37,CLK);
    const phone=icon(left,'phone0',pw*.23,long?220:180,long?1.15:.82);
    const stripW=pw-(long?128:61), atX=(pw-stripW)/2;
    txt(left,pw/2,long?319:273,'켜면 1, 끄면 0',long?42:35,O);
    const transmit=strip(left,atX,long?362:304,stripW,53);
    const receive=strip(right,atX,long?174:151,stripW,53);
    const lightAt=solution?0:at('휴대폰 손전등으로');
    const run=solution?0:at('이 초 동안');
    const timed=solution?at('일 초라고'):run;
    animate(t=>setIcon(phone,'phone'+(!solution&&t>=lightAt&&t<lightAt+.8||t>=timed&&t<timed+2?1:0)));
    if(!solution){show(transmit,run);show(receive,run);}
    const labelY=long?452:399;
    [...'1100'].forEach((b,i)=>{
      const token=txt(left,atX+stripW*(i+.5)/4,labelY,b,long?42:36,DATA);
      if(!solution)show(token,i<2?'이 초 동안':'끄면 영이에요');
    });
    if(!solution){
      show(tag(right,atX,long?286:245,stripW,67,'1 하나? 1 둘?',R,long?47:37),'알 수 있을까요');
      return;
    }
    const mark=strip(right,atX,long?174:151,stripW,53,true);
    show(mark,'일 초라고');
    const read=at('일 두 개예요');
    [...'1100'].forEach((b,i)=>show(txt(right,atX+stripW*(i+.5)/4,long?271:233,b,long?44:37,DATA),read+i*.15));
    show(txt(right,pw/2,long?113:105,'불 하나 1초',long?42:35,CLK),'일 초라고');
    const hand=GROUP(right,'translate('+(pw*.28)+' '+(long?319:284)+')');
    path(hand,'M-40 20L-22 -2Q-12 -9 -7 -3L5 6M40 20L22 -2Q12 -9 7 -3L-5 6',O,10);
    path(hand,'M-8 -14L-16 -29M0 -17V-37M8 -14L16 -29',O,5);
    const clapAt=at('손뼉으로');
    show(hand,clapAt);
    animate(t=>hand.setAttribute('transform','translate('+(pw*.28)+' '+((long?319:284)+Math.sin(E.prog(t,clapAt,.86)*Math.PI*4)*8)+')'));
    const [g,tr]=clock(right,pw*.46,long?306:270,3,pw*.12,30);show(g,clapAt);inks(o,tr,clapAt,.65);
    show(tag(right,long?atX:12,long?374:341,long?stripW:pw-24,54,'보라 눈금 = 약속한 박자',CLK,long?38:34),'일 초라고');
    show(tag(p,(w-(long?1250:750))/2,long?665:573,long?595:365,57,'빠르기를 약속 = 비동기',CLK,long?42:33),'비동기');
    show(tag(p,w/2+12,long?665:573,long?595:365,57,'박자를 같이 = 동기',CLK,long?42:33),'뒤의 방법이');
  }
  scenes.L06=scene('손전등으로 1을 보내면?',o=>flashlightPanels(o));
  scenes.L07=scene('손전등으로 1을 보내면?',o=>flashlightPanels(o,true));

  function conceptGlyph(p,i,cx,cy){
    if(i===0)wave(p,cx-155,cy,'0101',76,47,DATA,false);
    if(i===1){
      line(p,cx-149,cy-8,cx+149,cy-8,O,7);
      for(let k=0;k<4;k++)line(p,cx-149,cy+28+k*14,cx+149,cy+28+k*14,SILVER,4);
    }
    if(i===2){
      wave(p,cx-145,cy-22,'1010',72,23,DATA,false);
      clock(p,cx-145,cy+33,4,72,22);
      for(let k=0;k<4;k++)line(p,cx-109+k*72,cy-29,cx-109+k*72,cy+67,CLK,2,'4 5');
    }
    if(i===3){
      for(let k=0;k<3;k++){
        RCT(p,cx-134+k*92,cy-13,60,59,PAPER,G,12);
        path(p,'M'+(cx-120+k*92)+' '+(cy+14)+'l11 13l22 -27',G,6);
      }
    }
  }
  scenes.L08=scene('통신을 이해하는 네 가지 개념',o=>{
    const {p,show}=o;
    const data=[['비트',['글자를 0과 1로','전압으로 보내요']],['직렬과 병렬',['차례로 또는','한꺼번에 보내요']],
      ['동기와 비동기',['박자 선 또는','빠르기 약속']],['통신 규칙',['주고받는 방법을','미리 정해요']]];
    const keys=['개념 일','개념 이','개념 삼','개념 사'];
    data.forEach(([title,labels],i)=>{
      const x=63+(i%2)*714,y=133+Math.floor(i/2)*267,w=680;
      const pane=panel(p,x,y,w,244,C[i],PAPER);
      const detail=GROUP(pane);
      tag(detail,23,20,139,52,'개념 '+(i+1),C[i],34,true);
      txt(detail,396,63,title,47,C[i]);
      conceptGlyph(detail,i,198,117);
      words(detail,507,132,labels,40,50);
      show(detail,keys[i]);
    });
    show(tag(p,280,685,960,55,'네 개념이 이어지면 부품끼리 통신할 수 있어요',G,39),'개념 사');
  });
  scenes.L09=scene('글자 A 하나가 건너가는 네 컷',o=>{
    const {p,show,at,animate}=o;
    const data=[['글자를 0과 1로','첫째',0],['0과 1을 전압으로','둘째',0],
      ['선 하나로 차례로','셋째',1],['박자에 맞춰 다시 A로','넷째',2]];
    data.forEach(([title,cue,k],i)=>{
      const x=61+(i%2)*715,y=136+Math.floor(i/2)*295,w=683;
      const pane=panel(p,x,y,w,270,C[k],PAPER),g=GROUP(pane);
      tag(g,16,15,53,52,''+(i+1),C[k],35,true);
      txt(g,337,58,title,41,C[k]);tag(g,528,18,137,49,i===3?'개념 3·4':'개념 '+(k+1),C[k],30);
      show(g,cue);
      if(i===0){
        txt(g,340,123,'A → 65',50,DATA);
        bits(g,107,151,A,49,11);
      }else if(i===1){
        txt(g,110,130,'5V',38,DATA);txt(g,110,191,'0V',38,DATA);
        wave(g,166,132,A,56,58,DATA,false);
      }else if(i===2){
        boardLine(g,99,157,485,.72,false);
        const move=at('선 하나로 차례로');
        const cells=bits(g,147,94,A,40,8);
        animate(t=>cells.forEach((b,j)=>{
          const u=E.ease(E.prog(t,move+j*.19,.53));
          b.setAttribute('transform','translate('+(135+370*u)+' '+(92+5*Math.sin(u*Math.PI))+')');
          b.setAttribute('opacity',t<move+j*.19||u>=.99?0:1);
        }));
      }else{
        wave(g,87,134,A,54,40,DATA,true);
        for(let j=0;j<8;j++)show(line(g,114+j*54,135,114+j*54,204,CLK,3,'6 6'),at('박자에 맞춰 읽고')+.17*j);
        show(tag(g,555,131,76,67,'A',CLK,43,true),'다시 에이로');
      }
    });
  });
  scenes.L10=scene('글자는 전압으로 바뀌어요',o=>{
    const {p,w,show,at,animate}=o;
    const first=tag(p,112,155,290,68,'글자 A',DATA,46);
    show(first,'글자를 번호로');
    show(colorArrow(p,418,189,523,189,DATA),'글자를 번호로');
    show(tag(p,542,155,424,68,'아스키 표 · 숫자 65',DATA,43),'육십오 번이고');
    const aBits=bits(p,278,264,A,76,15);
    aBits.forEach((b,i)=>show(b,at('영 일 영 영 영 영 영 일')+.14*i));
    show(tag(p,1045,269,351,74,'64 + 1 = 65',DATA,43),'영 일 영 영 영 영 영 일');
    show(tag(p,314,371,809,65,'비트 8개 = 1바이트',DATA,47),'바이트라고');
    const labels=['비트 1개 · 2가지','비트 2개 · 4가지','…','비트 8개 · 256가지'];
    labels.forEach((item,i)=>show(tag(p,91+i*359,469,334,64,item,DATA,38),at('두 배라서')+.31*i));
    show(txt(p,181,618,'약 5V',42,DATA),'오 볼트');
    show(txt(p,181,687,'약 0V',42,DATA),'영 볼트로');
    const [g,tr]=wave(p,272,609,A,131,73,DATA,false);
    show(g,'오 볼트');inks(o,tr,'오 볼트',.74);
  },1);
  scenes.L11=scene('선 하나로 차례대로, 여러 선으로 한꺼번에',o=>{
    const {p,w,show,hide,at,step,animate}=o;
    const tele=GROUP(p);
    tag(tele,606,115,306,58,'1844 · 모스 전신',O,40);
    icon(tele,'tele',242,331,1.22);
    icon(tele,'tape',1268,330,1.20);
    line(tele,410,335,1100,335,TEAL,9);
    txt(tele,244,466,'워싱턴',43);
    txt(tele,1268,466,'볼티모어',43);
    const signal=tag(tele,421,250,224,61,'A = ·  ━',O,42,true);
    show(signal,'짧은 점과 긴 선으로');
    step('짧은 점과 긴 선으로',u=>signal.setAttribute('transform','translate('+(421+498*u)+' 250)'),1.4);
    hide(tele,'직렬이에요');
    const lanes=GROUP(p);
    show(lanes,'직렬이에요');
    const laneHeight=478;
    const single=panel(lanes,778,217,652,laneHeight,DATA);
    const many=panel(lanes,90,217,652,laneHeight,O);
    tag(single,32,26,186,56,'직렬',DATA,41,true);
    txt(single,390,70,'선 1개 · 한 비트씩',41);
    line(single,60,285,588,285,DATA,7);
    const marks=bits(single,58,210,A,51,20);
    marks.forEach((b,i)=>show(b,at('직렬은 여덟 번')+.16*i));
    show(txt(single,321,372,'8번의 박자',46,DATA),'직렬은 여덟 번');
    tag(many,32,26,186,56,'병렬',O,41,true);
    show(many,'한꺼번에 보내면');
    txt(many,400,70,'선 8개 · 한꺼번에',41);
    const together=GROUP(many);
    const bitSize=34, bitGap=7, bitX=92;
    const parallel=[...A].map((b,i)=>{
      const y=143+i*(bitSize+bitGap), wireY=y+bitSize/2;
      const left=line(together,83,wireY,bitX-5,wireY,O,3.2);
      const right=line(together,bitX+bitSize+5,wireY,551,wireY,O,3.2);
      const mark=bit(together,bitX,y,b,bitSize,O);
      const digit=mark.querySelector('text');
      digit.setAttribute('font-size','24');
      const bounds=digit.getBBox(), baseline=Number(digit.getAttribute('y'));
      digit.setAttribute('y',baseline+bitSize/2-(bounds.y+bounds.height/2));
      return {mark,left,right,y};
    });
    show(together,'한꺼번에 보내면');
    step('병렬은 한 번',u=>parallel.forEach(({mark,left,right,y})=>{
      const x=bitX+374*u;
      mark.setAttribute('transform','translate('+x+' '+y+')');
      left.setAttribute('x2',x-5);
      right.setAttribute('x1',x+bitSize+5);
    }),1);
    show(txt(many,421,122,'1번의 박자',40,O),'병렬은 한 번');
    show(tag(lanes,w/2-231,704,462,61,'같은 박자라면 8배?',O,43),'여덟 배');
  },2);

  function lineInterference(p,pitch,withTag=true){
    const group=GROUP(p);
    for(let i=0;i<4;i++){
      const y=51+i*pitch;
      line(group,27,y,535,y,DATA,5);
      dot(group,54,y,9,DATA);
    }
    line(group,370,25,370,71+pitch*3,CLK,4,'7 8');
    const markers=GROUP(group);
    const arrivals=Array.from({length:4},(_,i)=>dot(markers,54,51+i*pitch,10,i===3?R:DATA));
    const delay=withTag?tag(group,392,0,154,50,'늦게 도착',R,34):null;
    const leakage=GROUP(group);
    path(leakage,'M215 '+(51+pitch)+' q24 -25 48 0 t48 0 t48 0',R,6);
    path(leakage,'M232 '+(51+2*pitch)+' q24 -22 48 0 t48 0 t48 0',R,6);
    return {group,arrivals,delay,leakage};
  }
  function interferenceMotion(o,graphic,arrive,leak){
    const {show,step}=o;
    step(arrive,u=>{
      graphic.arrivals.forEach((mark,i)=>{
        const x=54+(i===3?428:316)*u;
        mark.setAttribute('cx',x);
      });
    },1.45);
    if(graphic.delay)show(graphic.delay,arrive);
    if(leak)show(graphic.leakage,leak);
    else graphic.leakage.setAttribute('opacity','0');
  }
  scenes.L12=scene('선이 여럿이면 박자가 어긋날 수 있어요',o=>{
    const {p,w,show,at,step}=o;
    const left=panel(p,94,157,658,418,DATA);
    txt(left,329,64,'같이 출발한 비트',43,DATA);
    const crossing=lineInterference(GROUP(left,'translate(49 108)'),56);
    interferenceMotion(o,crossing,'서로 다른 때에',null);
    show(tag(left,94,358,470,48,'늦게 온 비트 · 스큐',R,40),'스큐라고');
    const right=panel(p,788,157,638,418,R);
    txt(right,319,63,'옆 선으로 신호가 번져요',40,R);
    line(right,78,166,560,166,DATA,6);
    line(right,78,260,560,260,DATA,6);
    const echo=GROUP(right);
    path(echo,'M149 164 q38 -42 76 0 t76 0 t76 0 t76 0',R,7);
    path(echo,'M149 258 q38 -26 76 0 t76 0 t76 0 t76 0',R,6);
    colorArrow(echo,315,192,315,234,R,5);
    show(right,'번져 들어와요');show(echo,'번져 들어와요');
    show(tag(right,104,333,430,57,'크로스토크',R,40),'크로스토크라고');
    const serial=panel(p,94,612,w-188,112,TEAL);
    txt(serial,260,69,'선 하나 → 박자를 빠르게',41,TEAL);
    const marks=bits(serial,561,26,A,60,28);
    const start=at('훨씬 빠르게');
    marks.forEach((mark,i)=>show(mark,start+.09*i));
    show(serial,start);
    step(start,u=>marks.forEach((mark,i)=>mark.setAttribute('transform','translate('+(561+i*88-30*(1-u))+' 26)')),.9);
  },2);

  function compare(o,leftLabel,rightLabel,cues,leftLines,rightLines,leftColor,rightColor){
    const {p,show}=o;
    tag(p,248,125,551,64,leftLabel,leftColor,44,true);
    tag(p,819,125,551,64,rightLabel,rightColor,44,true);
    ['장점','단점','잘 맞는 곳'].forEach((label,r)=>{
      const y=211+r*166;
      tag(p,77,y,151,130,label,G,35);
      const cells=[panel(p,248,y,551,130,leftColor,PAPER,16),panel(p,819,y,551,130,rightColor,PAPER,16)];
      [leftLines,rightLines].forEach((column,c)=>{
        const cell=cells[c], color=c===0?leftColor:rightColor;
        const events=cues[c][r], texts=column[r];
        texts.forEach((content,i)=>{
          const size=content.length>19?34:38;
          const baseline=texts.length===1?78:57+i*51;
          const mark=txt(cell,275.5,baseline,content,size,color);
          show(mark,events[i]??events[0],.22);
        });
      });
    });
  }
  scenes.L13=scene('직렬과 병렬, 어디에 잘 맞을까요?',o=>{
    compare(o,'직렬','병렬',[
      [['직렬은 선과 핀이','박자를 빠르게'],['대신 같은 박자라면'],['이 시리즈에서']],
      [['병렬은 같은 박자라면'],['대신 선이 많아'],['칩 안처럼']]
    ],[
      ['선·핀이 적어 작고 싸요','박자를 빠르게 올려요'],
      ['같은 박자면 하나씩이라 느려요'],['부품끼리, 보드와 컴퓨터']
    ],[
      ['같은 박자면 한 번에 여러 비트'],
      ['선이 많아 크고,','빠를수록 어긋나요'],['칩 안, 아주 짧은 거리']
    ],DATA,O);
  },2);

  scenes.L14=scene('같은 박자에 읽어요 · 동기',o=>{
    const {p,w,show,hide,at}=o;
    const lamp=GROUP(p);
    tag(lamp,271,176,503,64,'손전등에서 막혔던 문제',O,39);
    strip(lamp,271,274,980,105,true);
    show(lamp,'손전등에서');
    hide(lamp,'클럭을');
    const diagram=GROUP(p);
    show(diagram,'클럭을');
    const x=330, cw=128;
    const [data,dataEdge]=wave(diagram,x,255,A,cw,67,DATA,true);
    inks(o,dataEdge,'클럭을',.82);
    const [tick,tickEdge]=clock(diagram,x,480,8,cw,58);
    inks(o,tickEdge,'클럭을',.9);
    txt(diagram,204,282,'데이터',45,DATA);
    txt(diagram,204,514,'클럭',45,CLK);
    for(let i=0;i<8;i++){
      const mark=colorArrow(diagram,x+(i+.5)*cw,476,x+(i+.5)*cw,343,CLK,4);
      show(mark,at('올라갈 때마다')+i*.28);
    }
    show(tag(diagram,474,637,572,66,'I2C · SPI',CLK,45,true),'아이투씨와 에스피아이가');
  },3);

  scenes.L15=scene('출발점만 알려 주고 읽어요 · 비동기',o=>{
    const {p,show,at}=o;
    strip(p,135,112,310,49,true);
    const x=210,cw=113, y=269;
    const signal='1'+'0'+A+'1';
    show(RCT(p,x+cw,241,cw,106,TINT[G],G,10,2),'시작 신호를');
    show(RCT(p,x+10*cw,241,cw,106,TINT[G],G,10,2),'끝 신호를');
    const [data,trace]=wave(p,x,y,signal,cw,61,DATA,false);
    show(data,'시작 신호를');
    inks(o,trace,'시작 신호를',.82);
    show(tag(p,x+cw-24,366,164,55,'시작 신호',G,37),'시작 신호를');
    show(tag(p,x+10*cw-24,366,164,55,'끝 신호',G,37),'끝 신호를');
    show(txt(p,760,147,'데이터 8비트',43,DATA),'본 순간부터');
    [...A].forEach((bitText,i)=>show(bit(p,x+(2+i)*cw+37,183,bitText,47),at('본 순간부터')+i*.22));
    const border=GROUP(p);
    for(let i=0;i<9;i++)line(border,x+(2+i)*cw,247,x+(2+i)*cw,354,CLK,2.5,'7 7');
    show(border,'본 순간부터');
    show(tag(p,1015,120,316,56,'9600bps',CLK,42),'구천육백 비피에스는');
    show(tag(p,110,453,646,67,'1초 ÷ 9600 ≈ 104µs',CLK,44),'백사 마이크로초예요');
    show(tag(p,782,453,626,67,'빠르기 2배 → 약 52µs(절반)',CLK,43),'절반인');
    const compressed=GROUP(p);
    const [,lowerLine]=wave(compressed,x,563,signal,cw/2,47,DATA,false);
    for(let i=0;i<=signal.length;i++){
      const edge=x+i*cw/2;
      line(compressed,edge,543,edge,632,CLK,2.5,'6 7');
    }
    show(compressed,'절반인');
    inks(o,lowerLine,'절반인',.77);
    show(txt(p,1093,600,'같은 데이터 · 한 칸은 절반',42,CLK),'절반인');
    show(tag(p,558,674,405,65,'비동기: UART',CLK,43,true),'유아트가');
  },3);

  scenes.L16=scene('동기와 비동기, 무엇이 필요할까요?',o=>{
    compare(o,'동기','비동기',[
      [['동기는 빠르기를','빠르게 보내기'],['대신 박자 선이'],['한 보드 위의']],
      [['비동기는 선이'],['양쪽 빠르기가'],['보드와 컴퓨터를']]
    ],[
      ['빠르기를 미리 맞출 필요 없어요','빠르게 보내기 쉬워요'],
      ['박자 선이 하나 더 필요해요'],['한 보드 위 센서·메모리·화면']
    ],[
      ['박자 선이 없어 선이 하나 적어요'],
      ['빠르기가 다르면 엉뚱한 값'],['보드와 컴퓨터 1:1']
    ],CLK,TEAL);
  },3);

  scenes.L17=scene('통신 규칙은 무엇을 약속할까요?',o=>{
    const {p,w,show,hide,at}=o;
    const ruler=GROUP(p);
    tag(ruler,366,146,788,70,'모스가 약속한 길이',O,48);
    const units=[1,1,3,3,7], captions=['점','쉼','선','글자 사이','단어 사이'], atCue=['점 하나를','점 하나를','선은 삼','선은 삼','칠만큼'];
    let left=145;
    units.forEach((n,i)=>{
      const group=GROUP(ruler);
      for(let j=0;j<n;j++){
        RCT(group,left+j*77,285,76,72,i===0||i===2?O:TINT[O],O,6,2);
      }
      txt(group,left+n*38.5,422,captions[i]+' '+n,n<2?34:40,O);
      show(group,atCue[i]);
      left+=77*n+18;
    });
    hide(ruler,'다섯 가지를');
    const titles=['시작과 끝','빠르기','순서','말하는 차례','확인'];
    const summaries=['어디서 시작·끝?','1초에 몇 비트?','어느 비트가 먼저?','누가 언제 말할까?','잘 받았을까?'];
    const cue=['첫째','둘째','셋째','넷째','다섯째'];
    titles.forEach((title,i)=>{
      const y=130+i*118,g=panel(p,254,y,w-508,100,G);
      tag(g,18,18,48,61,String(i+1),G,39,true);
      txt(g,93,66,title,44,G,'start');
      txt(g,466,66,summaries[i],40,INK,'start');
      show(g,cue[i]);
    });
  },4);

  scenes.L18=scene('말하는 차례와 확인도 약속해요',o=>{
    const {p,show,hide,at,animate}=o;
    const group=GROUP(p);
    const types=['단방향','반이중','전이중'], examples=['라디오','무전기','전화'];
    const names=['한쪽만 보내기','반이중','전이중이에요'];
    types.forEach((label,i)=>{
      const row=panel(group,153,143+i*188,1214,161,G);
      txt(row,191,72,label,45,G);
      txt(row,191,120,examples[i],38);
      dot(row,444,80,25,DATA);
      dot(row,1059,80,25,G);
      const f=colorArrow(row,500,i===2?57:80,1000,i===2?57:80,DATA,7);
      if(i===2)colorArrow(row,1000,104,500,104,G,7);
      if(i===1){
        const r=colorArrow(row,1000,80,500,80,G,7), start=at(names[i]);
        animate(t=>{
          const first=Math.floor(Math.max(0,t-start)/1.1)%2===0;
          f.setAttribute('opacity',first?1:0); r.setAttribute('opacity',first?0:1);
        });
      }
      show(row,names[i]);
    });
    hide(group,'되돌려 보내');
    const returning=panel(p,91,179,651,521,G);
    show(returning,'되돌려 보내');
    txt(returning,325,69,'되돌려 보내 맞춰 보기',44,G);
    icon(returning,'tele',133,306,.82);icon(returning,'tape',443,307,.76);
    colorArrow(returning,225,226,437,226,DATA,6);
    colorArrow(returning,437,355,225,355,G,6);
    txt(returning,129,433,'워싱턴',39,DATA);
    txt(returning,511,433,'볼티모어',39,G);
    const beaconCard=panel(p,778,179,651,521,O);
    show(beaconCard,'불 하나처럼');
    txt(beaconCard,325,69,'평소 신호로 끊김 알아채기',42,O);
    const watch=mountain(beaconCard,325,232,414,191,1,1.1);
    const fail=at('끊긴 것도');
    animate(t=>setIcon(watch.beacon,t<fail||t>fail+1?'fire1':'fire0'));
    show(tag(beaconCard,144,433,363,60,'불이 꺼지면 확인',R,39),'끊긴 것도');
  },4);
  function wireCard(p,x,y,title,labels,colors){
    const group=panel(p,x,y,305,268,G,PAPER,17);
    txt(group,152.5,51,title,43);
    labels.forEach((label,i)=>{
      const base=98+i*43;
      line(group,25,base,131,base,colors[i],6);
      txt(group,151,base+11,label,33,colors[i],'start');
    });
    return group;
  }
  function radioCard(p,x,y,title){
    const group=panel(p,x,y,534,151,TEAL);
    txt(group,165,98,title,44,TEAL);
    line(group,330,131,330,74,TEAL,7);
    dot(group,330,70,7,TEAL);
    const field=GROUP(group);
    for(let r=27;r<=73;r+=18){
      path(field,'M'+(330+r*.78)+' '+(70-r*.64)+' A'+r+' '+r+' 0 0 1 '+(330+r*.78)+' '+(70+r*.64),TEAL,5);
    }
    return [group,field];
  }
  scenes.L19=scene('자주 만나는 통신 방법',o=>{
    const {p,show}=o;
    txt(p,760,137,'유선',35,G);
    const wireX=[58,424,790,1156];
    const uart=wireCard(p,wireX[0],158,'UART',['TX','RX'],[DATA,TEAL]);
    const i2c=wireCard(p,wireX[1],158,'I2C',['SDA','SCL'],[DATA,CLK]);
    const spi=wireCard(p,wireX[2],158,'SPI',['SCK','MOSI','MISO','CS'],[CLK,DATA,TEAL,O]);
    const can=panel(p,wireX[3],158,305,268,G,PAPER,17);
    txt(can,152.5,51,'CAN',43);
    txt(can,66,109,'H',37,DATA);txt(can,235,109,'L',37,TEAL);
    const twist=GROUP(can);
    [DATA,TEAL].forEach((color,i)=>{
      const a=i===0?-1:1;let s='M44 171';
      for(let j=0;j<3;j++)s+=' q17 '+(a*38)+' 34 0 t34 0';
      path(twist,s,color,6);
    });
    show(twist,'두 선의 전압 차이로');
    const inputs=['유아트는','아이투씨는','에스피아이는','캔은'];
    [uart,i2c,spi,can].forEach((card,i)=>show(card,inputs[i]));
    ['비동기','동기','동기','박자 선 없음'].forEach((label,i)=>{
      show(tag(p,wireX[i]+34,442,237,40,label,i===1||i===2?CLK:DATA,31),inputs[i]);
    });
    show(txt(can,152,241,'자동차에서 많이 써요',32,TEAL),'자동차에서');
    show(txt(p,760,543,'무선',35,TEAL),'블루투스와');
    const [bluetooth,btAir]=radioCard(p,171,566,'블루투스');
    const [zigbee,zigAir]=radioCard(p,815,566,'지그비');
    show(bluetooth,'블루투스와');show(zigbee,'지그비는');
    show(btAir,'전파로');show(zigAir,'전파로');
  });

  function monitor(p,x,y,w,h,baud,correct,small=false){
    const group=panel(p,x,y,w,h,correct?TEAL:R,'#f1f5f3');
    RCT(group,10,11,w-20,64,'#e0ece8','none',12);
    txt(group,w/2,55,'시리얼 모니터',40,INK);
    RCT(group,19,89,w-38,h-153,'#27343c','none',13);
    const content=GROUP(group);
    (small?['A','A']:correct?['A','A','A','A']:['x','~','?','%']).forEach((token,i)=>
      txt(content,77,small?121+i*44:115+i*49,token,small?33:34,correct?'#dff4ea':'#ffd4d8','start'));
    txt(group,w-28,h-25,baud,37,correct?TEAL:R,'end');
    if(!correct)txt(group,28,h-25,'예시예요',36,R,'start');
    return [group,content];
  }
  scenes.L20=scene('전송 속도가 다르면 글자가 깨져요',o=>{
    const {p,show}=o;
    tag(p,414,145,692,69,'Serial.begin(9600);',DATA,44,true);
    show(line(p,688,211,811,211,DATA,5),'구천육백이');
    const [good,ok]=monitor(p,85,342,630,342,'9600 bps',true);
    const [bad,broken]=monitor(p,805,342,630,342,'115200 bps',false);
    show(tag(p,85,245,630,65,'보내는 쪽 9600 = 받는 쪽 9600',TEAL,37),'구천육백이');
    show(tag(p,805,245,630,65,'보내는 쪽 9600 ≠ 받는 쪽 115200',R,37),'십일만 오천이백으로');
    show(txt(p,760,508,'≠',68,R),'엉뚱한 때에');
    show(good,'구천육백이');show(bad,'십일만 오천이백으로');
    show(ok,'구천육백이');
    Array.from(broken.children).forEach((glyph,i)=>show(glyph,o.at('찍혀요')+.18*i));
  });

  function printer(p,x,y,scale=1){
    const g=GROUP(p,'translate('+x+' '+y+') scale('+scale+')');
    RCT(g,-78,-30,156,83,'#dbe7ed',INK,12);
    RCT(g,-55,-69,110,49,'#fff',INK,6);
    RCT(g,-58,20,116,63,'#fff',INK,6);
    line(g,-44,46,45,46,SILVER,4);
    line(g,-44,61,26,61,SILVER,4);
    dot(g,50,-5,7,G);
    return g;
  }
  scenes.L21=scene('두 선이 맞붙은 이야기',o=>{
    const {p,show,hide,step}=o;
    const [prior]=monitor(p,533,201,454,277,'9600 bps',true,true);
    hide(prior,'맞붙은');
    const box=GROUP(p);
    show(box,'맞붙은');
    tag(box,484,153,552,74,'그런데 말이죠…',O,49);
    const prop=printer(box,762,472,2.12);
    step('해 볼게요',u=>prop.setAttribute('transform','translate(762 '+(472+65*u)+') scale(2.12)'),.52);
  });

  function cables(o,y,withText){
    const {p,w,long}=o, wide=long?260:215;
    const leftX=long?330:198,rightX=w-leftX;
    const left=GROUP(p),right=GROUP(p);
    const size=long?1.42:.90;
    icon(left,'db25',leftX,y,size);
    icon(right,'usb',rightX,y,size);
    if(withText){
      const font=long?39:35;
      tag(left,leftX-wide/2,y+(long?91:75),wide,58,'병렬(DB25)',O,font);
      tag(right,rightX-wide/2,y+(long?91:75),wide,58,'직렬(USB)',DATA,font);
    }
    return {left,right,leftX,rightX};
  }
  function printerStory(o,reveal){
    const {p,w,long,show,hide}=o, row=GROUP(p);
    const top=tag(row,w/2-(long?405:326),110,long?810:652,62,'2003년 · GCN 실험실 · 프린터 8대',G,long?41:36);
    const margin=long?90:37, gap=long?34:25, cw=(w-2*margin-gap)/2, y=long?202:191, h=long?399:342;
    const lane=(left)=>{
      const name=left?'병렬 포트 · 핀 25개':'USB',
        color=left?O:DATA,g=panel(row,margin+(left?0:cw+gap),y,cw,h,color);
      txt(g,cw/2,53,name,long?43:35,color);
      icon(g,left?'db25':'usb',cw/2,long?180:154,long?1.42:.92);
      const wires=GROUP(g);
      for(let k=0;k<(left?8:1);k++){
        const sy=(long?250:207)+k*(long?10:9);
        line(wires,cw*.17,sy,cw*.83,sy,color,left?5:8);
      }
      const caption=tag(g,23,h-63,cw-46,47,left?'8비트를 한꺼번에':'비트를 차례로',color,long?38:35);
      return {g,wires,caption,x:margin+(left?0:cw+gap)};
    };
    const left=lane(true),right=lane(false);
    const result=tag(row,w/2-(long?551:359),long?638:551,long?1102:718,64,
      '30쪽 글 문서 · USB가 1분 넘게 빠른 프린터 2대',TEAL,long?40:33);
    const question=tag(row,w/2-40,long?351:311,80,71,'?',O,49,true);
    if(reveal){
      show(top,'프린터 여덟 대를');
      show(left.g,'굵은 병렬 선');show(right.g,'가는 유에스비 선이에요');
      const bet=tag(left.g,cw/2-(long?70:60),67,long?140:120,41,'승?',O,long?39:34);
      show(bet,'이길 것 같죠');hide(bet,'일 분 넘게');
      show(result,'일 분 넘게');show(question,'왜 더 빨랐을까요');
    }else{
      for(const node of [top,result,question,left.wires,left.caption,right.wires,right.caption])hide(node,'어긋나고',.20);
    }
    return {left,right,cw,y,h};
  }
  scenes.L22=scene('굵은 프린터 선이 더 빨랐을까요?',o=>printerStory(o,true),2);
  scenes.L23=scene('굵은 프린터 선이 더 빨랐을까요?',o=>{
    const {p,w,long,show,at,animate}=o;
    const {left,right,cw,y,h}=printerStory(o,false);
    const scale=long?.98:.55;
    const crossing=lineInterference(GROUP(p,'translate('+(left.x+(cw-551*scale)/2)+' '+(y+(long?188:154))+') scale('+scale+')'),long?24:35,false);
    interferenceMotion(o,crossing,'어긋나고','번져 들어와요');
    show(crossing.group,'어긋나고');
    show(tag(p,left.x+21,115,cw-42,54,'늦게 도착한 비트',R,long?37:35),at('어긋나고')+.22,.14);
    show(tag(p,left.x+23,y+h-63,cw-46,47,'박자를 못 올려요',R,long?38:35),'번져 들어와요');
    const cells=long?58:32, stride=long?13:9;
    const bx=right.x+(cw-8*(cells+stride)+stride)/2, by=y+(long?243:220);
    const packet=bits(p,bx,by,A,cells,stride);
    const start=at('훨씬 빠르게');
    packet.forEach((b,i)=>show(b,start+.15*i));
    animate(t=>packet.forEach((b,i)=>{
      const x=bx+i*(cells+stride)-(long?13:7)*(1-E.ease(E.prog(t,start+.15*i,.26)));
      b.setAttribute('transform','translate('+x+' '+by+')');
    }));
    show(tag(p,right.x+23,y+h-63,cw-46,47,'박자를 빠르게',DATA,long?38:35),'훨씬 빠르게');
    show(tag(p,w/2-(long?388:354),long?640:551,long?776:708,65,'요즘 부품 통신은 거의 다 직렬',TEAL,long?44:36),'직렬이에요');
  },2);
  scenes.L24=scene('네 가지로 통신을 생각해요',o=>{
    const {p,w,show,hide}=o;
    const columns=[
      ['비트','글자 → 0과 1 → 전압'],
      ['직렬과 병렬','직렬은 선 하나로 차례로 · 병렬은 여러 선으로 한꺼번에'],
      ['동기와 비동기','동기는 박자 선을 같이 · 비동기는 빠르기를 약속'],
      ['통신 규칙','시작과 끝 · 빠르기 · 순서 · 말하는 차례 · 확인']
    ];
    const cues=['비트는','직렬은','동기는','통신은'], all=GROUP(p);
    tag(all,242,112,1036,54,'0과 1을 약속한 규칙대로 주고받는 일',G,40,true);
    columns.forEach(([short,detail],i)=>{
      const y=185+i*132;
      const row=panel(all,112,y,w-224,108,C[i]);
      tag(row,22,25,319,59,short,C[i],39,true);
      txt(row,378,69,detail,36,INK,'start');
      show(row,cues[i]);
    });
    hide(all,'블로그 글에');
    const group=GROUP(p);
    show(group,'블로그 글에');
    tag(group,w/2-391,157,782,71,'그림과 설명은 블로그 글에',G,47,true);
    tag(group,147,365,594,120,'봉수 · 바다 쪽 약속',O,45);
    tag(group,779,365,594,120,'자주 헷갈리는 점',CLK,45);
  });
  const initOutro=OUTRO.init;
  OUTRO.init=function(c){
    initOutro.call(this,c);
    if(c.long){
      this.prev[0].textContent='채널 소개 영상';
      this.next[0].textContent='통신 재생목록';
    }
  };
  scenes.L25=OUTRO;
  scenes.S1A=scene('불로 어떻게 소식을 알렸을까요?',o=>opening(o,true));
  scenes.S1E=scene('불 대신 0과 1을 보내요',o=>{
    const {p,w,show,step}=o;
    const hillLayer=GROUP(p);
    mountain(hillLayer,w/2,243,442,198,1,1.26);
    step('불 대신',u=>hillLayer.setAttribute('transform','translate('+(-105*u)+' '+(149*u)+') scale('+(1-.30*u)+')'),.64);
    show(boardLine(p,443,337,251,.74),'불 대신');
    const waveMark=wave(p,457,503,'10110',44,40,DATA,false);
    show(waveMark[0],'불 대신');
    show(tag(p,134,554,552,62,'어떤 약속을 쓸까요?',G,40,true),'어떤 약속을');
  });
  scenes.S2E=scene('박자는 어떻게 맞출까요?',o=>{
    const {p,w,show,hide,step}=o;
    const connectors=cables(o,217,true);
    hide(connectors.left,'박자를',.43);
    step('박자를',u=>connectors.right.setAttribute('transform','translate('+(-280*u)+' '+(-22*u)+') scale('+(1+.12*u)+')'),.62);
    const [g,pulse]=clock(p,132,418,4,139,60);
    show(g,'박자를');
    inks(o,pulse,'박자를',.82);
    show(tag(p,w/2-239,527,478,64,'읽는 순간을 어떻게 정해요?',CLK,36),'맞출까요');
  },3);
  scenes.S3E=scene('부품도 박자를 맞춰요',o=>{
    const {p,w,show,hide}=o;
    const example=strip(p,140,186,541,94,true);
    show(example,0);
    const hands=GROUP(p,'translate(735 232)');
    path(hands,'M-35 15L-21 -4Q-13 -10 -7 -4L3 4M40 17L20 -4Q14 -9 8 -3L-4 7',O,8);
    path(hands,'M-7 -12L-14 -25M0 -14V-31M8 -12L15 -25',O,4);
    show(boardLine(p,166,362,492,1.08),'진짜 부품들은');
    const [g,pulse]=clock(p,147,510,4,131,48);
    show(g,'박자를');
    inks(o,pulse,'박자를',.66);
    show(tag(p,w/2-232,573,464,62,'어떻게 박자를 약속할까요?',CLK,38),'약속할까요');
  },3);
  for(const id of ['S1C','S1D','S2C','S2D','S3C','S3D']) scenes[id]={init(){},frame(){}};
  for(const [id,value] of Object.entries(scenes)) {
    if(value!==INTRO&&value!==OUTRO) value.id=id;
  }
  return scenes;
})();

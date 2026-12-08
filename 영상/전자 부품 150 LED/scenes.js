const LED_ART = {
  "icons": {
    "red": "<rect x='-36.0' y='90.0' width='62.0' height='16.0' rx='3.0' fill='#e23b3b' opacity='0.85'/><path d='M-28.0,96.0 L-28.0,28.0 A28.0,28.0 0 0 1 28.0,28.0 L28.0,96.0 Z' fill='#e23b3b' opacity='0.85'/><rect x='-17.0' y='62.0' width='6.0' height='34.0' fill='#777' opacity='.7'/><path d='M5.0,52.0 L22.0,52.0 L22.0,66.0 L17.0,66.0 L17.0,96.0 L11.0,96.0 L11.0,66.0 L5.0,66.0 Z' fill='#666' opacity='.75'/><path d='M-20.0,88.0 L-20.0,28.0 A20.0,20.0 0 0 1 -4.0,10.0' stroke='#fff' stroke-opacity='.55' stroke-width='5.0' fill='none'/>",
    "blue": "<rect x='-36.0' y='90.0' width='62.0' height='16.0' rx='3.0' fill='#2f6bff' opacity='0.85'/><path d='M-28.0,96.0 L-28.0,28.0 A28.0,28.0 0 0 1 28.0,28.0 L28.0,96.0 Z' fill='#2f6bff' opacity='0.85'/><rect x='-17.0' y='62.0' width='6.0' height='34.0' fill='#777' opacity='.7'/><path d='M5.0,52.0 L22.0,52.0 L22.0,66.0 L17.0,66.0 L17.0,96.0 L11.0,96.0 L11.0,66.0 L5.0,66.0 Z' fill='#666' opacity='.75'/><path d='M-20.0,88.0 L-20.0,28.0 A20.0,20.0 0 0 1 -4.0,10.0' stroke='#fff' stroke-opacity='.55' stroke-width='5.0' fill='none'/>",
    "infrared": "<rect x='-36.0' y='90.0' width='62.0' height='16.0' rx='3.0' fill='#5a3a6a' opacity='0.85'/><path d='M-28.0,96.0 L-28.0,28.0 A28.0,28.0 0 0 1 28.0,28.0 L28.0,96.0 Z' fill='#5a3a6a' opacity='0.85'/><rect x='-17.0' y='62.0' width='6.0' height='34.0' fill='#777' opacity='.7'/><path d='M5.0,52.0 L22.0,52.0 L22.0,66.0 L17.0,66.0 L17.0,96.0 L11.0,96.0 L11.0,66.0 L5.0,66.0 Z' fill='#666' opacity='.75'/><path d='M-20.0,88.0 L-20.0,28.0 A20.0,20.0 0 0 1 -4.0,10.0' stroke='#fff' stroke-opacity='.55' stroke-width='5.0' fill='none'/>",
    "darkRed": "<rect x='-36.0' y='90.0' width='62.0' height='16.0' rx='3.0' fill='#e23b3b' opacity='0.5'/><path d='M-28.0,96.0 L-28.0,28.0 A28.0,28.0 0 0 1 28.0,28.0 L28.0,96.0 Z' fill='#e23b3b' opacity='0.5'/><rect x='-17.0' y='62.0' width='6.0' height='34.0' fill='#777' opacity='.7'/><path d='M5.0,52.0 L22.0,52.0 L22.0,66.0 L17.0,66.0 L17.0,96.0 L11.0,96.0 L11.0,66.0 L5.0,66.0 Z' fill='#666' opacity='.75'/><path d='M-20.0,88.0 L-20.0,28.0 A20.0,20.0 0 0 1 -4.0,10.0' stroke='#fff' stroke-opacity='.55' stroke-width='5.0' fill='none'/>",
    "gray": "<rect x='-36.0' y='90.0' width='62.0' height='16.0' rx='3.0' fill='#777d85' opacity='0.7'/><path d='M-28.0,96.0 L-28.0,28.0 A28.0,28.0 0 0 1 28.0,28.0 L28.0,96.0 Z' fill='#777d85' opacity='0.7'/><rect x='-17.0' y='62.0' width='6.0' height='34.0' fill='#777' opacity='.7'/><path d='M5.0,52.0 L22.0,52.0 L22.0,66.0 L17.0,66.0 L17.0,96.0 L11.0,96.0 L11.0,66.0 L5.0,66.0 Z' fill='#666' opacity='.75'/><path d='M-20.0,88.0 L-20.0,28.0 A20.0,20.0 0 0 1 -4.0,10.0' stroke='#fff' stroke-opacity='.55' stroke-width='5.0' fill='none'/>",
    "clear": "<rect x='-36.0' y='90.0' width='62.0' height='16.0' rx='3.0' fill='#c2d6e8' opacity='0.4'/><path d='M-28.0,96.0 L-28.0,28.0 A28.0,28.0 0 0 1 28.0,28.0 L28.0,96.0 Z' fill='#c2d6e8' opacity='0.4'/><rect x='-17.0' y='62.0' width='6.0' height='34.0' fill='#777' opacity='.7'/><path d='M5.0,52.0 L22.0,52.0 L22.0,66.0 L17.0,66.0 L17.0,96.0 L11.0,96.0 L11.0,66.0 L5.0,66.0 Z' fill='#666' opacity='.75'/><path d='M-20.0,88.0 L-20.0,28.0 A20.0,20.0 0 0 1 -4.0,10.0' stroke='#fff' stroke-opacity='.55' stroke-width='5.0' fill='none'/>",
    "legs": "<line x1='-14.0' y1='96.0' x2='-14.0' y2='286.0' stroke='#9a9a9a' stroke-width='6.0' stroke-linecap='round' /><line x1='14.0' y1='96.0' x2='14.0' y2='246.0' stroke='#9a9a9a' stroke-width='6.0' stroke-linecap='round' /><rect x='-36.0' y='90.0' width='62.0' height='16.0' rx='3.0' fill='#e23b3b' opacity='0.85'/><path d='M-28.0,96.0 L-28.0,28.0 A28.0,28.0 0 0 1 28.0,28.0 L28.0,96.0 Z' fill='#e23b3b' opacity='0.85'/><rect x='-17.0' y='62.0' width='6.0' height='34.0' fill='#777' opacity='.7'/><path d='M5.0,52.0 L22.0,52.0 L22.0,66.0 L17.0,66.0 L17.0,96.0 L11.0,96.0 L11.0,66.0 L5.0,66.0 Z' fill='#666' opacity='.75'/><path d='M-20.0,88.0 L-20.0,28.0 A20.0,20.0 0 0 1 -4.0,10.0' stroke='#fff' stroke-opacity='.55' stroke-width='5.0' fill='none'/>",
    "aa": "<rect x='0' y='0' width='260' height='90' rx='14' fill='#2b2b2b'/><rect x='170' y='0' width='90' height='90' rx='0' fill='#c9a227'/><rect x='246' y='0' width='14' height='90' rx='0' fill='#c9a227'/><rect x='260' y='28' width='16' height='34' rx='4' fill='#b8b8b8'/>",
    "flipAA": "<rect x='0' y='28' width='16' height='34' rx='4' fill='#b8b8b8'/><rect x='16' y='0' width='90' height='90' fill='#c9a227'/><rect x='106' y='0' width='170' height='90' rx='14' fill='#2b2b2b'/><rect x='100' y='0' width='20' height='90' fill='#2b2b2b'/>",
    "remote": "<rect x='-60' y='0' width='120.0' height='330.0' rx='38.0' fill='#3b3f45'/><rect x='-30.0' y='-10.0' width='60.0' height='22.0' rx='8.0' fill='#1e2024'/><circle cx='0.0' cy='2.0' r='9.0' fill='#5a3a6a'/><circle cx='0.0' cy='70.0' r='20.0' fill='#d1495b'/><rect x='-40.0' y='120.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='-10.0' y='120.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='20.0' y='120.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='-40.0' y='164.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='-10.0' y='164.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='20.0' y='164.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='-40.0' y='208.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='-10.0' y='208.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='20.0' y='208.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='-40.0' y='252.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='-10.0' y='252.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/><rect x='20.0' y='252.0' width='22.0' height='26.0' rx='6.0' fill='#6b7078'/>",
    "incandescent": "<circle cx='0' cy='0' r='120' fill='url(#glowY)'/><path d='M-80,0 A80,80 0 1 1 80,0 C80,45 40,70 38,110 L-38,110 C-40,70 -80,45 -80,0 Z' fill='#fff7d1' fill-opacity='.7' stroke='#333' stroke-width='5'/><line x1='-18' y1='108' x2='-22' y2='20' stroke='#888' stroke-width='4' stroke-linecap='round' /><line x1='18' y1='108' x2='22' y2='20' stroke='#888' stroke-width='4' stroke-linecap='round' /><path d='M-22,20 q6,-14 11,0 q6,-14 11,0 q6,-14 11,0 q6,-14 11,0' stroke='#ff8a00' stroke-width='5' fill='none'/><rect x='-40' y='112' width='80' height='12' rx='5' fill='#b0b0b0'/><rect x='-40' y='128' width='80' height='12' rx='5' fill='#b0b0b0'/><rect x='-40' y='144' width='80' height='12' rx='5' fill='#b0b0b0'/><rect x='-40' y='160' width='80' height='12' rx='5' fill='#b0b0b0'/><path d='M-24,176 L24,176 L10,196 L-10,196 Z' fill='#555'/>",
    "signal": "<rect x='-75' y='0' width='150' height='380' rx='22' fill='#3b3f45'/><line x1='0' y1='380' x2='0' y2='470' stroke='#666' stroke-width='14' stroke-linecap='round' /><path d='M-62,40 Q0,-10 62,40 L62,22 Q0,-26 -62,22 Z' fill='#2a2d31'/><circle cx='0' cy='78' r='44' fill='#2a2d31'/><circle cx='-22' cy='56' r='8' fill='#e23b3b' opacity='1'/><circle cx='0' cy='56' r='8' fill='#e23b3b' opacity='1'/><circle cx='22' cy='56' r='8' fill='#e23b3b' opacity='1'/><circle cx='-22' cy='78' r='8' fill='#e23b3b' opacity='1'/><circle cx='0' cy='78' r='8' fill='#e23b3b' opacity='1'/><circle cx='22' cy='78' r='8' fill='#e23b3b' opacity='1'/><circle cx='-22' cy='100' r='8' fill='#e23b3b' opacity='1'/><circle cx='0' cy='100' r='8' fill='#e23b3b' opacity='1'/><circle cx='22' cy='100' r='8' fill='#e23b3b' opacity='1'/><path d='M-62,160 Q0,110 62,160 L62,142 Q0,94 -62,142 Z' fill='#2a2d31'/><circle cx='0' cy='198' r='44' fill='#2a2d31'/><circle cx='-22' cy='176' r='8' fill='#ffd84d' opacity='0.25'/><circle cx='0' cy='176' r='8' fill='#ffd84d' opacity='0.25'/><circle cx='22' cy='176' r='8' fill='#ffd84d' opacity='0.25'/><circle cx='-22' cy='198' r='8' fill='#ffd84d' opacity='0.25'/><circle cx='0' cy='198' r='8' fill='#ffd84d' opacity='0.25'/><circle cx='22' cy='198' r='8' fill='#ffd84d' opacity='0.25'/><circle cx='-22' cy='220' r='8' fill='#ffd84d' opacity='0.25'/><circle cx='0' cy='220' r='8' fill='#ffd84d' opacity='0.25'/><circle cx='22' cy='220' r='8' fill='#ffd84d' opacity='0.25'/><path d='M-62,280 Q0,230 62,280 L62,262 Q0,214 -62,262 Z' fill='#2a2d31'/><circle cx='0' cy='318' r='44' fill='#2a2d31'/><circle cx='-22' cy='296' r='8' fill='#2fae5a' opacity='0.25'/><circle cx='0' cy='296' r='8' fill='#2fae5a' opacity='0.25'/><circle cx='22' cy='296' r='8' fill='#2fae5a' opacity='0.25'/><circle cx='-22' cy='318' r='8' fill='#2fae5a' opacity='0.25'/><circle cx='0' cy='318' r='8' fill='#2fae5a' opacity='0.25'/><circle cx='22' cy='318' r='8' fill='#2fae5a' opacity='0.25'/><circle cx='-22' cy='340' r='8' fill='#2fae5a' opacity='0.25'/><circle cx='0' cy='340' r='8' fill='#2fae5a' opacity='0.25'/><circle cx='22' cy='340' r='8' fill='#2fae5a' opacity='0.25'/>",
    "lampSignal": "<rect x='-75' y='0' width='150' height='380' rx='22' fill='#3b3f45'/><line x1='0' y1='380' x2='0' y2='470' stroke='#666' stroke-width='14' stroke-linecap='round' /><path d='M-62,40 Q0,-10 62,40 L62,22 Q0,-26 -62,22 Z' fill='#2a2d31'/><circle cx='0' cy='78' r='44' fill='#e23b3b' opacity='1'/><path d='M-62,160 Q0,110 62,160 L62,142 Q0,94 -62,142 Z' fill='#2a2d31'/><circle cx='0' cy='198' r='44' fill='#ffd84d' opacity='0.25'/><path d='M-62,280 Q0,230 62,280 L62,262 Q0,214 -62,262 Z' fill='#2a2d31'/><circle cx='0' cy='318' r='44' fill='#2fae5a' opacity='0.25'/>",
    "snow": "<path d='M-70,67 Q-60,7 -20,17 Q0,-8 30,15 Q70,12 72,67 L70,127 Q30,147 0,132 Q-40,152 -70,127 Z' fill='#fff' stroke='#c9d6e3' stroke-width='4'/><path d='M-70,187 Q-60,127 -20,137 Q0,112 30,135 Q70,132 72,187 L70,247 Q30,267 0,252 Q-40,272 -70,247 Z' fill='#fff' stroke='#c9d6e3' stroke-width='4'/><path d='M-70,307 Q-60,247 -20,257 Q0,232 30,255 Q70,252 72,307 L70,367 Q30,387 0,372 Q-40,392 -70,367 Z' fill='#fff' stroke='#c9d6e3' stroke-width='4'/>",
    "bank": "<rect x='-190.0' y='0' width='177.5' height='148' rx='12' fill='#e6f4ee'/><rect x='-12.5' y='0' width='25' height='148' fill='#f4f4f4'/><rect x='12.5' y='0' width='177.5' height='148' rx='12' fill='#fdeee0'/><circle cx='-38.5' cy='28' r='11' fill='#fff' stroke='#14936a' stroke-width='5' stroke-dasharray='6 5'/><circle cx='38.5' cy='28' r='11' fill='#e07b1f'/><circle cx='-82.5' cy='28' r='11' fill='#fff' stroke='#14936a' stroke-width='5' stroke-dasharray='6 5'/><circle cx='82.5' cy='28' r='11' fill='#e07b1f'/><circle cx='-126.5' cy='28' r='11' fill='#fff' stroke='#14936a' stroke-width='5' stroke-dasharray='6 5'/><circle cx='126.5' cy='28' r='11' fill='#e07b1f'/><circle cx='-38.5' cy='72' r='11' fill='#fff' stroke='#14936a' stroke-width='5' stroke-dasharray='6 5'/><circle cx='38.5' cy='72' r='11' fill='#e07b1f'/><circle cx='-82.5' cy='72' r='11' fill='#fff' stroke='#14936a' stroke-width='5' stroke-dasharray='6 5'/><circle cx='82.5' cy='72' r='11' fill='#e07b1f'/><circle cx='-126.5' cy='72' r='11' fill='#fff' stroke='#14936a' stroke-width='5' stroke-dasharray='6 5'/><circle cx='126.5' cy='72' r='11' fill='#e07b1f'/>",
    "horizontalLed": "<path d='M0,-30.0 L54.0,0 L0,30.0 Z' fill='#333'/><line x1='54.0' y1='-30.0' x2='54.0' y2='30.0' stroke='#333' stroke-width='7' stroke-linecap='round' />",
    "verticalLed": "<path d='M-30.0,0 L0,54.0 L30.0,0 Z' fill='#333'/><line x1='-30.0' y1='54.0' x2='30.0' y2='54.0' stroke='#333' stroke-width='7' stroke-linecap='round' />",
    "zig": "<polyline points='0,0 10.0,-16 30.0,16 50.0,-16 70.0,16 90.0,-16 110.0,16 120,0' stroke='#00798c' stroke-width='7' fill='none' stroke-linejoin='round' stroke-linecap='round'/>",
    "plates": "<line x1='-42' y1='0' x2='42' y2='0' stroke='#333' stroke-width='6' stroke-linecap='round' /><line x1='-24' y1='26' x2='24' y2='26' stroke='#333' stroke-width='12' stroke-linecap='round' />",
    "rain": "<circle cx='145.27116249574027' cy='243.1070253278512' r='5.4798206661923174' fill='#cfdceb'/><circle cx='319.4659383717886' cy='278.31117137467936' r='4.262115436959252' fill='#cfdceb'/><circle cx='38.267963980120086' cy='369.7866434656707' r='5.037416057312031' fill='#cfdceb'/><circle cx='143.54153745822748' cy='438.11856894051994' r='5.881054030089792' fill='#cfdceb'/><circle cx='430.15565080660906' cy='213.7845861581127' r='6.556272562176648' fill='#cfdceb'/><circle cx='103.6934178351974' cy='282.2598043792014' r='7.472181228573187' fill='#cfdceb'/><circle cx='281.03425614245145' cy='328.2208018790438' r='6.68564590147837' fill='#cfdceb'/><circle cx='62.478964596050716' cy='335.5554663959051' r='6.364398331725271' fill='#cfdceb'/><circle cx='175.40340592947908' cy='21.397076634932' r='7.462108947915782' fill='#cfdceb'/><circle cx='257.0285662047622' cy='318.53193519642696' r='7.515251201021927' fill='#cfdceb'/><circle cx='371.9256341989324' cy='405.91462439623376' r='5.579853616002976' fill='#cfdceb'/><circle cx='413.2325749889687' cy='200.0762962139286' r='7.742346886818084' fill='#cfdceb'/><circle cx='450.3405303209078' cy='50.10026180373895' r='4.543875440802676' fill='#cfdceb'/><circle cx='135.28578402697337' cy='425.08742000402367' r='5.744647466509717' fill='#cfdceb'/><circle cx='330.28458645259866' cy='138.04331771981833' r='6.028971935316238' fill='#cfdceb'/><circle cx='215.67233921017362' cy='159.5933311487178' r='6.3402964296214535' fill='#cfdceb'/><circle cx='310.1038534538147' cy='398.61516500623884' r='6.727928546539866' fill='#cfdceb'/><circle cx='474.17810617120807' cy='377.96504468339845' r='7.9639585794752605' fill='#cfdceb'/><circle cx='351.5262060693587' cy='78.45903669150213' r='7.4425501324650725' fill='#cfdceb'/><circle cx='491.1652829191132' cy='398.82866530928624' r='6.2764300138972935' fill='#cfdceb'/><circle cx='371.7769016029188' cy='99.20599294785846' r='7.326431721093417' fill='#cfdceb'/><circle cx='305.0013997192115' cy='131.10162357804063' r='4.253842308580918' fill='#cfdceb'/><circle cx='438.4766244891958' cy='435.5961984461231' r='4.354072372438914' fill='#cfdceb'/><circle cx='413.0833729185709' cy='185.31950941343263' r='4.603061497811238' fill='#cfdceb'/><circle cx='171.89223348587362' cy='340.1180953038129' r='7.491068098512805' fill='#cfdceb'/><circle cx='53.03446909766265' cy='273.4780523257413' r='4.179760973984145' fill='#cfdceb'/><circle cx='373.9776672654937' cy='150.97219108021125' r='7.523621228989432' fill='#cfdceb'/><circle cx='498.78262025742964' cy='226.34160141595504' r='7.994035781503106' fill='#cfdceb'/>"
  },
  "colors": {
    "G": "#14936a",
    "O": "#e07b1f",
    "R": "#d1495b",
    "B": "#3a6db5",
    "K": "#333",
    "GR": "#8a8a8a",
    "LG": "#e6f4ee",
    "LO": "#fdeee0",
    "LR": "#fbe7ea",
    "TEAL": "#00798c",
    "P_": "#7b4fb5",
    "C1_": "#e07b1f",
    "C2_": "#7b4fb5",
    "C3_": "#00798c",
    "red": "#e23b3b",
    "blue": "#2f6bff",
    "infrared": "#5a3a6a",
    "lightGreen": "#2fae5a",
    "yellow": "#e0b000"
  },
  "defs": "\n<marker id=ao viewBox='0 0 10 10' refX=8 refY=5 markerWidth=5 markerHeight=5 orient=auto-start-reverse><path d='M0,0 L10,5 L0,10 z' fill='#e07b1f'/></marker>\n<marker id=ak viewBox='0 0 10 10' refX=8 refY=5 markerWidth=5 markerHeight=5 orient=auto-start-reverse><path d='M0,0 L10,5 L0,10 z' fill='#333'/></marker>\n<marker id=ag viewBox='0 0 10 10' refX=8 refY=5 markerWidth=5 markerHeight=5 orient=auto-start-reverse><path d='M0,0 L10,5 L0,10 z' fill='#14936a'/></marker>\n<marker id=ar viewBox='0 0 10 10' refX=8 refY=5 markerWidth=5 markerHeight=5 orient=auto-start-reverse><path d='M0,0 L10,5 L0,10 z' fill='#d1495b'/></marker>\n<marker id=ab viewBox='0 0 10 10' refX=8 refY=5 markerWidth=5 markerHeight=5 orient=auto-start-reverse><path d='M0,0 L10,5 L0,10 z' fill='#3a6db5'/></marker>\n<radialGradient id=glowR><stop offset='0' stop-color='#ff5a5a' stop-opacity='.35'/><stop offset='1' stop-color='#ff5a5a' stop-opacity='0'/></radialGradient>\n<radialGradient id=glowB><stop offset='0' stop-color='#4f8cff' stop-opacity='.85'/><stop offset='1' stop-color='#4f8cff' stop-opacity='0'/></radialGradient>\n<radialGradient id=glowP><stop offset='0' stop-color='#c77dff' stop-opacity='.95'/><stop offset='1' stop-color='#c77dff' stop-opacity='0'/></radialGradient>\n<radialGradient id=glowY><stop offset='0' stop-color='#ffd84d' stop-opacity='.9'/><stop offset='1' stop-color='#ffd84d' stop-opacity='0'/></radialGradient>\n<radialGradient id=glowW><stop offset='0' stop-color='#fff8d6' stop-opacity='1'/><stop offset='.5' stop-color='#ffeaa0' stop-opacity='.6'/><stop offset='1' stop-color='#ffeaa0' stop-opacity='0'/></radialGradient>\n",
  "wavelength": [
    "#bc0000",
    "#ff0000",
    "#5bff00",
    "#007fff"
  ],
  "cones": [
    0.9,
    0.75,
    0.05
  ],
  "additive": [
    "#ff2a2a",
    "#2aff2a",
    "#2a5aff"
  ],
  "precedingCircuit": {
    "words": [
      {
        "text": "바로 이으면",
        "start": 8.286,
        "end": 9.007
      },
      {
        "text": "이 볼트를",
        "start": 9.467,
        "end": 9.928
      },
      {
        "text": "삼 볼트를",
        "start": 10.708,
        "end": 11.249
      },
      {
        "text": "전류가 너무 커져서",
        "start": 12.65,
        "end": 13.691
      },
      {
        "text": "뜨거워지고",
        "start": 14.451,
        "end": 15.012
      },
      {
        "text": "망가져요",
        "start": 15.472,
        "end": 15.973
      },
      {
        "text": "같이 달아요",
        "start": 18.254,
        "end": 18.835
      },
      {
        "text": "남는 전압을 맡고",
        "start": 19.976,
        "end": 20.996
      }
    ],
    "end": 25.966666666666665
  }
};
// LED 장면. 원고 블로그그림_LED.py에서 옮긴 SVG 부품과 색을 사용합니다.
const SCENES={L02:INTRO,L21:OUTRO};
(() => {
const {G,O,R,B,K,GR,LG,LO,LR,TEAL,P_,red,blue,infrared,lightGreen,yellow}=LED_ART.colors;
const V=P_,PAPER='#f7fbf8',BORDER='#c9ddcf',INK='#25332c';
const BG={teal:'#e6f3f4',blue:'#e9f0fb',purple:'#f1ebfa',gray:'#f1f4f2',warm:'#fff3df',snow:'#edf3fa'};
const concepts=[O,V,TEAL];
const group=(p,tr)=>el('g',tr?{transform:tr}:{},p);
const rect=(p,x,y,width,height,fill='none',stroke='none',rx=0,sw=0)=>
 el('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':sw},p);
const line=(p,x1,y1,x2,y2,stroke=K,sw=5,dash='')=>
 el('line',{x1,y1,x2,y2,stroke,'stroke-width':sw,'stroke-linecap':'round',...(dash?{'stroke-dasharray':dash}:{})},p);
const path=(p,d,stroke=K,sw=5,fill='none')=>
 el('path',{d,stroke,fill,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round'},p);
const circle=(p,cx,cy,r,fill='none',stroke='none',sw=0,dash='')=>
 el('circle',{cx,cy,r,fill,stroke,'stroke-width':sw,...(dash?{'stroke-dasharray':dash}:{})},p);
const txt=(p,x,y,s,size=40,fill=INK,weight=800,anchor='middle')=>
 el('text',{x,y,text:s,'font-size':size,'font-weight':weight,fill,'text-anchor':anchor},p);
const card=(p,x,y,w,h,fill='#fff',stroke=BORDER,r=22)=>rect(p,x,y,w,h,fill,stroke,r,3);
const clamp=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x));

function words(p,x,y,labels,size=36,leading=47,color=INK){
 return labels.map((s,i)=>txt(p,x,y+i*leading,s,size,color));
}
function badge(p,x,y,w,h,s,color=G,fill=LG,size=37){
 const g=group(p);card(g,x,y,w,h,fill,color,Math.min(18,h*.27));
 txt(g,x+w/2,y+h/2+size*.33,s,size,color);
 return g;
}
function pill(p,x,y,n,portrait=false){
 const a=group(p),w=portrait?132:144;
 rect(a,x,y,w,47,concepts[n-1],'none',23);
 txt(a,x+w/2,y+34,'개념 '+n,portrait?34:34,'#fff');
 a.setAttribute('data-concept',n);
 return a;
}
function icon(p,key,x,y,s=1,rotation=0){
 const g=group(p,'translate('+x+' '+y+') rotate('+rotation+') scale('+s+')');
 g.innerHTML=LED_ART.icons[key];
 g.dataset.object=key;
 return g;
}
function ray(p,x,y,x1,y1,color=O,sw=5,head=14){
 const g=group(p),a=Math.atan2(y1-y,x1-x),cs=Math.cos(a),sn=Math.sin(a);
 const xa=x1-head*cs,ya=y1-head*sn;
 line(g,x,y,xa,ya,color,sw);
 path(g,'M'+x1+' '+y1+'L'+(xa+head*.58*sn)+' '+(ya-head*.58*cs)+'L'+(xa-head*.58*sn)+' '+(ya+head*.58*cs)+'Z','none',0,color);
 return g;
}
function wave(p,x,y,length,color,angle=-90,amplitude=9,opacity=1){
 const g=group(p,'translate('+x+' '+y+') rotate('+angle+')');
 const half=length/6;
 let d='M0 0';
 for(let i=0;i<6;i++)d+=' q'+half*.5+' '+(i%2?amplitude:-amplitude)+' '+half+' 0';
 path(g,d,color,5);
 path(g,'M'+length+' 0l-13 -8v16Z','none',0,color);
 g.setAttribute('opacity',opacity);
 return g;
}
function glow(p,x,y,r,id='glowR'){
 const el0=circle(p,x,y,r,'url(#'+id+')');
 el0.setAttribute('aria-hidden','true');
 return el0;
}
function cross(p,x,y,size,c=R,w=8){
 const g=group(p);
 line(g,x-size,y-size,x+size,y+size,c,w);
 line(g,x-size,y+size,x+size,y-size,c,w);
 return g;
}
function hole(p,x,y,r=17){
 const d=circle(p,x,y,r,'#fff',G,4,'7 5');d.dataset.hole='';return d;
}
function electron(p,x,y,r=17){
 const d=circle(p,x,y,r,O);d.dataset.electron='';return d;
}
function clean(s){return String(s).replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase();}
function locate(c,phrase,occurrence=1){
 if(typeof phrase==='number')return phrase;
 const key=clean(phrase), words=c.words.map(w=>clean(w.text));
 for(let i=0;i<words.length;i++){
  if(!words[i])continue;
  let next='';
  for(let j=i;j<words.length&&next.length<key.length;j++)next+=words[j];
  if(next.startsWith(key)&&--occurrence===0)return Math.max(0,c.words[i].start-.045);
 }
 throw Error(c.id+' 장면 동작 표지 없음: '+phrase);
}
function scene(title,drawing,concept=0){
 return {init(c){
  const long=c.long,w=long?1520:820,h=long?750:650;
  const p=el('svg',{class:'abs',width:w,height:h,viewBox:'0 0 '+w+' '+h,style:{left:long?'200px':'20px',top:long?'86px':'12px'}},c.stage);
  p.dataset.ep150=title;
  const defs=el('defs',{},p);defs.innerHTML=LED_ART.defs;
  card(p,8,8,w-16,h-16,'#fff',BORDER,25);
  rect(p,16,16,w-32,long?78:68,'#e9f5ed','none',20);
  const heading=txt(p,w/2,long?70:63,title,long?46:38);
  if(concept)pill(p,32,long?29:102,concept,!long);
  this.steps=[];
  const states=new Map();
  const at=(key,n)=>locate(c,key,n);
  const step=(key,f,duration=.55,n)=>{
   const start=at(key,n);
   this.steps.push(t=>f(E.ease(clamp((t-start)/duration)),t,start));
  };
  const animate=f=>this.steps.push(f);
  const settings=node=>{
   if(!states.has(node)){
    const state={enter:null,leave:null};
    states.set(node,state);
    this.steps.push(t=>{
     const a=state.enter?E.ease(clamp((t-state.enter[0])/state.enter[1])):1;
     const z=state.leave?1-E.ease(clamp((t-state.leave[0])/state.leave[1])):1;
     node.setAttribute('opacity',a*z);
    });
   }
   return states.get(node);
  };
  const show=(node,key,d=.30,n)=>{settings(node).enter=[at(key,n),d];return node;};
  const hide=(node,key,d=.25,n)=>{settings(node).leave=[at(key,n),d];return node;};
  drawing({p,w,h,long,c,heading,at,step,animate,show,hide});
 },frame(c,t){for(const f of this.steps)f(t);}};
}
function drawIn(o,node,when,d=.65){
 const size=node.getTotalLength();
 node.setAttribute('stroke-dasharray',size+' '+size);
 o.step(when,u=>{
  node.setAttribute('stroke-dashoffset',(1-u)*size);
  node.setAttribute('opacity',u>0?1:0);
 },d);
}
function flash(o,node,when,d=.85,count=1){
 const start=o.at(when);
 o.animate(t=>{
  const x=t-start;
  node.setAttribute('opacity',x<=0||x>=d?0:Math.pow(Math.sin(Math.PI*count*x/d),2));
 });
}
function shift(o,previous,next,when,span=.23){
 const t=o.at(when);
 o.hide(previous,t,span);
 o.show(next,t+span*.9,span);
}
function terminal(p,x,y,c=O){
 circle(p,x,y,11,'#fff',c,4);
}
function fullLed(p,key,x,y,s=1,lit=false,reverse=false){
 const h=group(p,'translate('+x+' '+y+') scale('+(reverse?-s:s)+' '+s+')');
 if(lit)glow(h,0,40,102,key==='blue'?'glowB':key==='infrared'?'glowP':'glowR');
 line(h,-14,96,-14,286,'#9a9a9a',6);line(h,14,96,14,246,'#9a9a9a',6);
 icon(h,key,0,0);
 return h;
}
function symbol(p,x,y,s=1,color=O,vertical=false){
 const a=icon(p,vertical?'verticalLed':'horizontalLed',x,y,s);
 const g=group(p);
 const tx=vertical?x+35*s:x+20*s,ty=vertical?y+5*s:y-37*s;
 for(let i=0;i<2;i++){
  const ox=vertical?0:i*27*s,oy=vertical?i*29*s:0;
  ray(g,tx+ox,ty+oy,tx+ox+25*s,ty+oy-33*s,color,5*s,12*s);
 }
 return {a,light:g};
}

SCENES.L01=scene('건전지 하나로 왜 안 켜질까요?',o=>{
 const {p,at,show,step,animate}=o;
 card(p,60,126,951,553,BG.warm,'#ead8b6');
 card(p,1050,126,407,553,'#f8faf8',BORDER);
 const x=252,y=442,s=1.8,x2=x+276*s,cx=(x+x2)/2,tip=y+45*s;
 icon(p,'aa',x,y,s);
 txt(p,x+155,y+104,'1.5V',55,'#fff');
 txt(p,x+389,y+103,'+',61,INK);
 txt(p,x+42,y+105,'−',52,'#fff');
 txt(p,cx,654,'AA 건전지 하나',43,INK);
 const moving=group(p);
 icon(moving,'darkRed',cx,222,1.2);
 path(moving,'M'+(cx-17)+' 337V385L'+x+' 467V'+tip,'#9aa0a5',7);
 path(moving,'M'+(cx+17)+' 337V379L'+x2+' 463V'+tip,'#9aa0a5',7);
 const contact=at('다리를 대 봤어요');
 const flip=at('방향을 바꿔 봐도');
 moving.dataset.batteryTest='unlit';
 animate(t=>{
  const arrive=E.ease(clamp((t-contact)/.78)),u=E.ease(clamp((t-flip)/1.06));
  const lift=(1-arrive)*46+38*Math.sin(Math.PI*u);
  moving.setAttribute('transform','translate('+cx+' '+(-lift)+') scale('+Math.cos(Math.PI*u)+' 1) translate('+(-cx)+' 0)');
 });
 flash(o,circle(p,x,tip,19,'none',O,5),contact+.75,1.04);
 flash(o,circle(p,x2,tip,19,'none',O,5),flip+1.04,1.04);
 badge(p,1110,185,287,69,'빨간 LED',R,LR,44);
 const q=badge(p,1088,329,331,100,'고장?',R,LR,65);
 show(q,'고장 난 걸까요');
 show(badge(p,1125,510,256,88,'LED',G,LG,56),'엘이디를');
});

SCENES.L03=scene('빛을 내는 다이오드',o=>{
 const {p,at,show,step}=o;
 const headline=badge(p,140,131,1240,104,'L · E · D  =  Light Emitting Diode',G,LG,50);
 const underline=line(headline,314,221,499,221,G,6);
 drawIn(o,underline,'이름도',.63);
 card(p,170,274,1180,326,'#f8fbf9',BORDER);
 const c=group(p);
 line(c,315,430,619,430,INK,8);
 line(c,744,430,948,430,INK,8);
 const s=symbol(c,619,430,2.33,O);
 show(s.light,'빛을 내는');
 const rings=group(c);
 wave(rings,708,346,83,R,-51,8);
 wave(rings,763,346,80,O,-50,8);
 show(rings,'빛을 내는',.46);
 const resistor=group(c);
 icon(resistor,'zig',949,430,1.08);
 line(resistor,1079,430,1210,430,INK,8);
 show(resistor,'저항과 함께');
 step('저항과 함께',u=>resistor.setAttribute('transform','translate('+((1-u)*97)+' 0)'),.77);
 const tag=badge(p,878,494,402,65,'저항과 함께',TEAL,BG.teal,40);
 show(tag,'저항과 함께');
 const a=badge(p,216,628,575,71,'전기가 흐르면 빛이 나와요',G,LG,39);
 const next=group(p);
 card(next,829,627,476,71,BG.blue,B,17);
 rect(next,859,643,44,34,LG,'none',8);rect(next,911,643,44,34,LO,'none',8);
 txt(next,881,670,'P',32,G);txt(next,933,670,'N',32,O);
 txt(next,1110,674,'다이오드 강의',37,B);
 show(next,'엔과 피');
});

function remotePanels(o){
 const {p,long}=o;
 const y=long?148:115, cw=long?662:369,ch=long?384:308;
 const leftX=long?58:32,rightX=long?800:419;
 const left=group(p),right=group(p);
 card(left,leftX,y,cw,ch,BG.gray,'#cbd7d0',22);
 card(right,rightX,y,cw,ch,BG.purple,'#ccbddb',22);
 txt(left,leftX+cw/2,y+(long?55:48),'눈으로 보면',long?43:36,K);
 txt(right,rightX+cw/2,y+(long?55:48),'휴대폰 카메라로 보면',long?43:35,V);
 const lx=leftX+(long?198:114),ly=y+(long?100:78),ls=long?.61:.49;
 icon(left,'remote',lx,ly,ls);
 const lens=group(left);circle(lens,lx,ly+2,21,'none',V,4);
 const hand=group(left);
 path(hand,'M'+(lx-75)+' '+(ly+85)+' q42 -32 70 -35 q21 -2 16 14 l-22 16 q-9 10 -35 24 l-30 4Z','#c99977',3,'#f1c8ac');
 hand.setAttribute('opacity',0);
 const d=(long?350:231),w=long?274:177,ph=long?226:168;
 const px=rightX+cw/2-w/2,py=y+(long?76:60);
 card(right,px,py,w,ph,'#31353c','#192027',21);
 rect(right,px+12,py+13,w-24,ph-26,'#2a2630','none',13);
 const rx=rightX+cw/2,ry=py+(long?43:34),rs=long?.46:.35;
 icon(right,'remote',rx,ry,rs);
 const purple=group(right);
 glow(purple,rx,ry+2,long?45:30,'glowP');
 circle(purple,rx,ry+2,long?9:7,'#f1dcff');
 const footY=y+ch-(long?17:16);
 txt(left,leftX+cw/2,footY,long?'눌러도 아무것도 안 보여요':'눈에는 안 보여요',long?38:36,K);
 txt(right,rightX+cw/2,footY,'보랏빛 불이 깜빡여요',long?38:34,V);
 const q=group(p);
 const qx=long?760:410,qy=y+ch+(long?68:24);
 circle(q,qx,qy,long?45:32,'#fff',V,5);
 txt(q,qx,qy+(long?20:14),'?',long?60:42,V);
 return {left,right,leftX,rightX,y,cw,ch,lx,ly,lens,hand,purple,q};
}
SCENES.L04=scene('리모컨 끝에 불이 보일까요?',o=>{
 const {long,at,show,hide,step}=o;
 const c=remotePanels(o);
 c.purple.setAttribute('opacity',0);
 c.lens.setAttribute('opacity',0);
 flash(o,c.lens,'작은 창이',.72);
 const press=at('버튼을 눌러도');
 show(c.hand,press,.24);hide(c.hand,press+1.20,.26);
 step(press,u=>c.hand.setAttribute('transform','translate('+(22*u)+' '+(-9*u)+')'),.48);
 show(c.right,'휴대폰 카메라를',.36);
 flash(o,c.purple,'깜빡여요',1.69,3);
 if(!long)c.q.setAttribute('transform','translate(0 19)');
 show(c.q,'왜 보일까요',.35);
});
function colorSamples(o,baseY,when=0){
 const {p,w,long,show,at}=o;
 const list=[['red','빨강',red,'glowR'],['blue','파랑',blue,'glowB'],['infrared','적외선',GR,'glowP']];
 const d=group(p);
 const width=long?420:224, gap=long?33:24, first=(w-(width*3+gap*2))/2;
 list.forEach(([key,label,col,effect],i)=>{
  const x=first+i*(width+gap),h=long?126:125;
  card(d,x,baseY,width,h,i===0?LR:i===1?BG.blue:BG.gray,BORDER,17);
  const a=group(d),cx=x+(long?105:55),cy=baseY+30;
  icon(a,key,cx,cy,long?.62:.52);
  if(i<2){
   glow(a,cx,cy+23,long?47:36,effect);
   wave(a,cx+29,baseY+40,long?42:32,col,-23,5);
  }else {
   const r=wave(a,cx+27,baseY+40,long?47:34,GR,-23,5);
   r.querySelector('path').setAttribute('stroke-dasharray','7 6');
  }
  txt(a,x+width*(long?.66:.67),baseY+(long?76:76),label,long?43:34,col);
  show(a,at(when)+i*.24,.33);
 });
 show(d,when,.30);
 return d;
}
SCENES.L05=scene('리모컨 끝에 불이 보일까요?',o=>{
 const {p,long,heading,show,hide,at}=o;
 const c=remotePanels(o);
 c.purple.setAttribute('opacity',0);
 c.lens.setAttribute('opacity',0);
 if(!long)c.q.setAttribute('transform','translate(0 19)');
 const when=at('적외선을 내는');
 hide(c.q,when);
 const h2=txt(p,long?760:410,long?70:63,'눈에 안 보이는 빛, 적외선',long?46:38,INK);
 shift(o,heading,h2,when,.24);
 const g=group(c.left),x=c.leftX+(long?484:263),y=c.y+(long?184:139),r=long?76:49;
 line(g,c.lx+16,c.ly+10,x-r-5,y,GR,4,'11 8');
 circle(g,x,y,r,'#fff',V,5);
 icon(g,'infrared',x,y-r*.61,long?1.00:.66);
 txt(g,x,y+r+(long?51:39),'적외선 LED',long?39:33,V);
 const w=wave(g,x+(long?28:19),y-r*.56,long?75:44,GR,-32,long?8:5);
 w.querySelector('path').setAttribute('stroke-dasharray','8 7');
 show(g,when,.39);
 flash(o,c.purple,'보랏빛으로',.85);
 const rowY=long?557:453;
 colorSamples(o,rowY,'하나로 정해져');
 const note=txt(p,long?760:410,long?724:628,'기종에 따라 앞쪽 카메라가 더 잘 보여요',long?38:32,GR,600);
 show(note,'보랏빛으로');
});

SCENES.L06=scene('LED의 다리와 회로 기호',o=>{
 const {p,show,at,step}=o;
 card(p,55,135,678,557,BG.warm,'#e4d3b7');
 card(p,787,135,678,557,BG.teal,'#c3dddf');
 txt(p,394,205,'실물',47,O);txt(p,1126,205,'기호',47,TEAL);
 const x=391,y=238,s=1.18;
 fullLed(p,'red',x,y,s);
 const endL=y+286*s,endR=y+246*s;
 const measures=group(p);
 line(measures,x-67,endL,x-24,endL,O,5);line(measures,x+25,endR,x+66,endR,B,5);
 show(measures,'다리 길이가');
 const legs=[
  {key:'anode',left:82,kind:'긴 다리',name:'애노드(+)',cue:'긴 다리가',
   color:O,fill:BG.warm,arrow:[335,544,x-43,endL-9]},
  {key:'cathode',left:453,kind:'짧은 다리',name:'캐소드(−)',cue:'짧은 다리가',
   color:B,fill:BG.blue,arrow:[447,544,x+43,endR+9]}
 ];
 for(const {key,left,kind,name,cue,color,fill,arrow} of legs){
  const label=group(p);
  label.setAttribute('data-led-leg',key);
  badge(label,left,513,247,64,kind,color,'#fff',36);
  badge(label,left+7,590,233,64,name,color,fill,37);
  ray(label,...arrow,color,5,12);
  show(label,cue);
 }
 const rim=group(p);
 circle(rim,535,335,67,'#fff',R,4);
 path(rim,'M501 352V325 Q535 286 561 319V351Z',R,5,'#f7bdbe');
 line(rim,561,315,561,354,R,6);
 line(rim,418,356,471,351,R,4,'8 6');
 txt(rim,570,440,'평평한 테두리',35,R);
 show(rim,'평평하게');
 line(p,892,387,1060,387,K,9);line(p,1190,387,1363,387,K,9);
 const led=symbol(p,1060,387,2.42);
 show(led.a,'회로 기호는');
 show(led.light,'화살표 두 개를',.48);
 show(ray(p,939,490,1311,490,O,8,29),'회로 기호는');
 show(txt(p,1127,553,'전류가 흐르는 방향',43,O),'회로 기호는');
 show(badge(p,888,600,482,61,'빛은 바깥쪽으로 나와요',TEAL,BG.teal,39),'빛이 나온다는');
});

function pnTile(p,x,y,w,h,withWave=true){
 const slot=x+w*.50;
 card(p,x,y,w*.48,h,LG,'#c8e0d3',14);
 card(p,x+w*.52,y,w*.48,h,LO,'#ead8c4',14);
 rect(p,slot-w*.015,y+h*.02,w*.03,h*.96,'#e5eee7','none',5);
 for(let i=0;i<3;i++){
  hole(p,x+w*(.09+.12*i),y+h*.59,Math.min(13,w*.05));
  electron(p,x+w*(.58+.13*i),y+h*.59,Math.min(13,w*.05));
 }
 if(withWave)wave(p,slot,y+h*.45,Math.min(73,h*.77),red,-68,5);
 return slot;
}
function smallStairs(p,x,y,w,h){
 const left=x+w*.10,right=x+w*.52,base=y+h*.86;
 path(p,'M'+left+' '+base+'v-'+(h*.3)+'h'+(w*.26)+'v'+(h*.3),G,5,LG);
 path(p,'M'+right+' '+base+'v-'+(h*.64)+'h'+(w*.24)+'v'+(h*.64),B,5,BG.blue);
 circle(p,left+w*.13,base-h*.3-13,13,red);
 circle(p,right+w*.12,base-h*.64-13,13,blue);
}
function miniCircuit(p,x,y,w,h){
 const yy=y+h*.57;
 line(p,x,yy,x+w*.2,yy,K,5);
 icon(p,'zig',x+w*.2,yy,w*.32/120);
 line(p,x+w*.52,yy,x+w*.65,yy,K,5);
 const led=symbol(p,x+w*.65,yy,w*.17/60);
 return led;
}
SCENES.L07=scene('LED를 움직이는 세 가지 개념',o=>{
 const {p,show}=o;
 const cards=[
  ['개념 일','앉을 때 빛이 나와요','전자와 빈자리가 만나면','빛 알갱이가 나와요',LO],
  ['개념 이','띠틈이 색과 문턱','낮으면 빨강 · 높으면 파랑','빨강 약 2V · 파랑 약 3V',BG.purple],
  ['개념 삼','저항이 전류를 정해요','남는 전압은 저항이 맡아요','밝기는 전류가 정해요',BG.teal]
 ];
 cards.forEach(([cue,title,a,b,fill],i)=>{
  const x=54+i*486,color=concepts[i],w=439;
  card(p,x,135,w,437,'#f8faf8','#dce7df');
  const panel=group(p);
  card(panel,x,135,w,437,fill,color);
  pill(panel,x+23,153,i+1);
  txt(panel,x+w/2,260,title,i===2?36:40,color);
  if(i===0)pnTile(panel,x+66,299,307,110);
  if(i===1)smallStairs(panel,x+45,272,352,153);
  if(i===2)miniCircuit(panel,x+58,305,323,103);
  words(panel,x+w/2,472,[a,b],36,51,INK);
  show(panel,cue,.41);
 });
 show(badge(p,230,614,1060,73,'세 개념을 이으면 LED가 안전하게 빛을 내요',G,LG,43),'개념 삼');
});
SCENES.L08=scene('세 개념으로 LED가 켜지는 네 컷',o=>{
 const {p,show,step,at}=o;
 const items=[
  ['첫째','문턱보다 큰 전압을 걸어요',2,'빨간 LED 약 2V'],
  ['둘째','전자가 빈자리에 앉아요',1,'경계에서 만나 앉아요'],
  ['셋째','띠틈만큼 빛이 나와요',2,'작으면 빨강 · 크면 파랑'],
  ['넷째','저항이 전류를 정해요',3,'220옴 · 약 13.6mA']
 ];
 items.forEach(([cue,title,n,note],i)=>{
  const x=53+728*(i%2),y=122+303*Math.floor(i/2),w=687,h=274,col=concepts[n-1];
  card(p,x,y,w,h,'#fafcfb','#dce5de');
  const a=group(p);card(a,x,y,w,h,'#fff',col);
  circle(a,x+45,y+44,24,col);
  txt(a,x+45,y+56,String(i+1),34,'#fff');
  txt(a,x+88,y+57,title,35,col,800,'start');
  pill(a,x+w-157,y+18,n);
  if(i===0){
   const xx=x+218,yy=y+107;
   icon(a,'aa',xx,yy,1.02);
   txt(a,xx+90,yy+61,'3V',38,'#fff');
   ray(a,xx+309,yy+47,xx+373,yy+47,O,7,20);
   icon(a,'red',xx+411,yy+18,.62);
  }else if(i===1){
   const cx=pnTile(a,x+109,y+115,466,79,false);
   const seat=hole(a,cx-33,y+140,14);
   const mover=electron(a,cx+97,y+140,14);
   step(at(cue)+.32,u=>{
    mover.setAttribute('cx',cx+97-130*u);
    seat.setAttribute('opacity',1-u);
   },1.2);
  }else if(i===2){
   smallStairs(a,x+196,y+94,321,126);
   const arrows=group(a);
   wave(arrows,x+267,y+145,46,red,-63,6);
   wave(arrows,x+384,y+110,56,blue,-63,6);
   show(arrows,at(cue)+.56,.45);
  }else miniCircuit(a,x+143,y+104,410,112);
  txt(a,x+w/2,y+253,note,35,col);
  show(a,cue,.40);
 });
});

SCENES.L09=scene('빈자리에 앉을 때 빛이 나와요',o=>{
 const {p,at,show,animate}=o;
 const panelL=group(p),panelR=group(p);
 card(panelL,101,228,639,287,LG,'#c6dece');
 card(panelR,780,228,639,287,LO,'#ead1b9');
 rect(p,743,234,34,273,'#e7ede8','none',8);
 txt(panelL,412,293,'P 쪽 · 빈자리',47,G);
 txt(panelR,1108,293,'N 쪽 · 남는 전자',47,O);
 const ppoints=[[249,368],[387,435],[480,359],[582,422],[629,355]];
 const npoints=[[911,353],[996,423],[1071,362],[1210,437],[1295,363]];
 const seats=ppoints.map(([x,y])=>hole(panelL,x,y,22));
 const electrons=npoints.map(([x,y])=>electron(panelR,x,y,22));
 const boundary=at('경계로 모여서');
 const meeting=at('앉으면서')-.43;
 const showApproach=(dot,x0,y0,x1,y1)=>animate(t=>{
  const u=E.ease(clamp((t-boundary)/Math.max(.1,meeting-boundary)));
  dot.setAttribute('cx',x0+(x1-x0)*u);dot.setAttribute('cy',y0+(y1-y0)*u);
  dot.setAttribute('opacity',t<meeting?1:0);
 });
 showApproach(seats.at(-1),629,355,699,379);
 showApproach(electrons[0],911,353,835,379);
 show(panelL,'피 쪽에는',.38);
 show(panelR,'엔 쪽에는',.38);
 const c=group(p);
 path(c,'M416 518v112h294 M1102 518v112H746',K,7);
 icon(c,'plates',710,630,1.40,-90);
 txt(c,668,605,'+',42,R);txt(c,790,605,'−',42,B);
 txt(c,968,711,'정방향',43,TEAL);
 show(c,'정방향으로');
 const cue=at('앉으면서');
 const starts=[
  [cue,379,699,835],
  [at('하나씩 나와요'),379,689,842],
  [at('하나씩 나와요')+.66,434,688,842],
  [at('하나씩 나와요')+1.33,333,688,842],
  [at('더 밝아요'),407,651,883],
  [at('더 밝아요')+.22,350,657,881],
  [at('더 밝아요')+.47,455,639,906]
 ];
 starts.forEach(([t,y,lx,rx],i)=>{
  const a=group(p),seat=hole(a,lx,y,19),traveler=electron(a,rx,y,19);
  const light=wave(p,760,y-14,130,i>=4?O:red,-80+(i%3-1)*21,12);
  const halo=glow(p,760,y,81);
  animate(now=>{
   const start=t-.43, hit=t+.38, u=E.ease(clamp((now-start)/(hit-start)));
   seat.setAttribute('cx',lx+(760-lx)*u);
   traveler.setAttribute('cx',rx+(760-rx)*u);
   a.setAttribute('opacity',now>=start&&now<hit?1:0);
   const progress=clamp((now-hit)/.72);
   const lit=now>=hit&&progress<1?1-progress:0;
   light.setAttribute('opacity',lit);
   halo.setAttribute('opacity',lit*.72);
  });
 });
 show(badge(p,565,149,390,58,'빛 알갱이 하나',O,LO,37),cue+.36);
},1);
SCENES.L10=scene('띠틈이 색과 문턱을 정해요',o=>{
 const {p,show,hide,step,at}=o;
 card(p,61,136,535,527,BG.warm,'#e4d7b4');
 txt(p,329,197,'떨어지는 높이',44,O);
 const left=group(p);
 const small=[170,371,83,125],high=[393,371,147,125],balls=[];
 for(const [i,[x,base,h,w]] of [small,high].entries()){
  path(left,'M'+x+' '+base+'v-'+h+'h'+w+'v'+h+'Z',i?B:R,5,i?BG.blue:LR);
  const cx=x+w*(i?.75:.53);
  balls.push({node:circle(left,cx,base-h-21,21,i?blue:red),cx,top:base-h-21,base:base+79,bounce:i?99:51,x});
  txt(left,cx,516,i?'높은 계단':'낮은 계단',38,i?B:R);
 }
 const floor=line(left,117,475,544,475,'#c6baa1',4);
 const h1=ray(left,296,367,296,293,R,4,14),h2=ray(left,541,367,541,233,B,4,14);
 show(h1,'계단에서');show(h2,'높은 데서');
 step('더 세게 튀어요',u=>{
  balls.forEach(b=>{
   const fall=clamp(u*2.6),bounce=clamp((u-.38)/.62);
   b.node.setAttribute('cx',b.cx+(b.cx<350?29:-41)*fall);
   b.node.setAttribute('cy',b.top+(b.base-b.top)*fall-Math.sin(Math.PI*bounce)*b.bounce);
  });
 },1.32);
 const block=group(p);block.setAttribute('transform','translate(0 -14)');
 card(block,646,137,807,320,BG.purple,'#d4c3e8');
 rect(block,682,229,732,37,'#d7ceed','none',12);
 rect(block,682,356,732,37,'#dfecdf','none',12);
 txt(block,697,206,'위층(전자)',40,V,800,'start');
 txt(block,697,443,'아래층 (빈자리)',40,G,800,'start');
 const gap=group(block);
 ray(gap,1321,280,1321,345,V,6,16);ray(gap,1321,348,1321,279,V,6,16);
 txt(gap,1300,331,'띠틈',41,V,800,'end');
 show(gap,'띠틈이라고');
 show(block,'반도체 안에는');
 const h=hole(block,1038,373,17),e=electron(block,1038,248,17);
 step('내려앉으면',u=>{
  e.setAttribute('cy',248+125*u);h.setAttribute('opacity',1-u);
 },.85);
 const hit=at('내려앉으면')+.80;
 const pulse=wave(block,1067,355,131,red,-23,9);
 show(pulse,hit,.20);
 hide(pulse,'빨간빛');
 const spectrum=group(p);
 const labels=['적외선','빨강','초록','파랑'];
 const colors=[infrared,LED_ART.wavelength[1],LED_ART.wavelength[2],LED_ART.wavelength[3]];
 const cues=['적외선이에요','빨간빛','초록을 지나','파란빛이에요'];
 for(let i=0;i<4;i++){
  const x=661+i*193,w=177,base=600;
  card(spectrum,x,461,w,195,'#f9fbf9',BORDER,16);
  const k=group(spectrum),high=[44,64,92,126][i];
  rect(k,x+58,base-high,61,high,colors[i],'none',11);
  txt(k,x+w/2,640,labels[i],35,colors[i]);
  show(k,cues[i],.33);
  if(i!==0){
   const wv=wave(spectrum,1119,312,75,colors[i],-28,7);
   flash(o,wv,cues[i],.84);
  }
 }
 show(spectrum,'빨간빛');
 const axis=group(p);
 ray(axis,1054,696,1402,696,V,5,15);
 ray(axis,1054,696,706,696,V,5,15);
 txt(axis,842,733,'에너지 작음',36,V);txt(axis,1287,733,'에너지 큼',36,V);
 show(axis,'띠틈이 높으면');
 const lens=group(p);
 icon(lens,'clear',192,557,.76);
 glow(lens,192,587,45,'glowB');
 wave(lens,225,560,75,blue,-29,7);
 txt(lens,416,619,'색은 재료가 정해요',37,B);
 show(lens,'렌즈 색이 아니라');
},2);
function levelBar(o,parent,x,y,label,pct,when,color){
 const a=group(parent),h=196,w=78;
 card(a,x,y,w,h,'#fff','#c6d7d0',13);
 const f=rect(a,x+8,y+h-8,w-16,0,color,'none',8);
 const y2=y+h*(1-2/3);
 line(a,x-7,y2,x+w+11,y2,R,5,'8 7');
 txt(a,x+w+23,y2+9,'2V',35,R,800,'start');
 const v=txt(a,x+w/2,y+h+41,label,38,color);
 o.show(v,when);
 o.step(when,u=>{
  const hh=(h-16)*pct*u;
  f.setAttribute('height',hh);
  f.setAttribute('y',y+h-8-hh);
  a.dataset.voltage=(pct*3*u).toFixed(2);
 },1.05);
 return a;
}
SCENES.L11=scene('건전지 하나로는 문턱을 못 넘어요',o=>{
 const {p,show,hide,at,step}=o;
 const scale=group(p);
 smallStairs(scale,77,111,385,139);
 show(scale,'올려 줘야');hide(scale,'그 올려 주는 힘이',.35);
 const redTab=badge(p,460,138,296,68,'빨강 약 2V',R,LR,42);
 const blueTab=badge(p,800,138,296,68,'파랑 약 3V',B,BG.blue,42);
 show(redTab,'이 볼트');show(blueTab,'삼 볼트가');
 const l=group(p),r=group(p);
 card(l,62,239,677,396,BG.gray,'#c9d8d0');
 card(r,780,239,677,396,LG,'#b5d6c4');
 txt(l,398,295,'건전지 하나',43,INK);
 txt(r,1118,295,'건전지 둘 + 저항',43,G);
 icon(l,'flipAA',129,448,1.25);
 txt(l,374,518,'1.5V',44,'#fff');
 path(l,'M129 504.25H110V439.12H316.12',R,5);
 path(l,'M474 504.25H484V422.32H327.88',K,5);
 fullLed(l,'darkRed',322,319,.42);
 levelBar(o,l,517,318,'1.5V',.50,'못 미쳐요',B);
 const rightPower=group(r);
 icon(rightPower,'flipAA',847,449,.64).dataset.thresholdBattery='';
 txt(rightPower,972,489,'1.5V',33,'#fff');
 const back=group(rightPower);
 icon(back,'flipAA',1023.64,449,.64);
 txt(back,1149,489,'1.5V',33,'#fff');
 const seriesAt=at('한 줄로 이으면');
 step(seriesAt,u=>back.setAttribute('transform','translate('+((1-u)*33)+' 0)'),.64);
 fullLed(r,'darkRed',1069,323,.43);
 const actual=group(r);
 glow(actual,1069,345,29,'glowR');
 fullLed(actual,'red',1069,323,.43);
 show(actual,'켜져요',.39);
 show(rightPower,seriesAt,.36);
 const wire=group(r);
 path(wire,'M847 477.8H825V416H909 M989.4 416H1035V445.98H1062.98',R,5);
 path(wire,'M1200.28 477.8H1214V428.78H1075.02',K,5);
 icon(wire,'zig',909,416,.67).dataset.thresholdResistor='';
 txt(wire,949,374,'저항',35,TEAL);
 show(wire,seriesAt+.60,.34);
 flash(o,rect(r,896,399,110,31,'none',TEAL,8,4),'저항은',1.01);
 levelBar(o,r,1257,318,'3V',1,'한 줄로 이으면',TEAL);
 show(badge(l,99,572,601,51,'문턱 약 2V에 못 미쳐요',B,BG.blue,35),'못 미쳐요');
 show(badge(r,818,572,600,51,'1.5V + 1.5V = 3V',G,LG,41),'일 점 오 더하기');
 const q=group(p);
 card(q,470,657,580,65,LR,R,19);
 txt(q,612,701,'고장?',43,R);
 cross(q,721,690,15,R,6);
 txt(q,876,701,'전압이 부족해요',38,INK);
 show(q,'고장이 아니었던');
},2);

SCENES.L12=scene('흰색 LED와 파란 LED 이야기',o=>{
 const {p,show,at,step}=o;
 card(p,58,137,663,565,BG.blue,'#bfd1e6');
 card(p,776,137,687,565,BG.gray,'#c6dbcf');
 txt(p,388,199,'흰색 LED 안쪽',44,B);
 txt(p,1119,199,'밝은 파란 LED가 나오기까지',41,INK);
 rect(p,160,291,459,255,'#141923','none',24);
 rect(p,284,481,210,35,blue,'none',8);
 txt(p,390,587,'파란 LED 칩',40,B);
 const coating=group(p);
 rect(coating,266,443,250,29,'#e9bf38','none',8);
 show(txt(p,389,251,'노란 형광 물질',41,'#987505'),'형광 물질을 덮는');
 show(coating,'형광 물질을 덮는',.38);
 step('형광 물질을 덮는',u=>coating.setAttribute('transform','translate(0 '+(-76*(1-u))+')'),1.17);
 const rays=group(p);
 wave(rays,337,441,101,'#558eff',-104,9);
 wave(rays,441,441,104,'#ffd84d',-73,9);
 glow(rays,386,337,55,'glowW');
 show(rays,'섞여서',.56);
 show(badge(p,115,603,548,69,'파랑 + 노랑 = 흰색',B,'#fff',44),'흰색으로 보여요');
 const timeline=group(p);
 line(timeline,863,303,1106,303,'#9dadab',5,'10 10');
 line(timeline,1106,303,1390,303,'#9dadab',5,'10 10');
 const marks=[
  [876,'1962년','빨강',red,'천구백육십이 년'],
  [1112,'1990년대 초','밝은 파랑',blue,'천구백구십 년대 초'],
  [1341,'2014년','노벨 물리학상',O,'이천십사 년']
 ];
 marks.forEach(([x,yy,title,c,cue],i)=>{
  const a=group(p);
  circle(a,x,303,18,c,'#fff',4);
  txt(a,x,258,yy,38,c);
  txt(a,x,371,title,i===2?33:36,c);
  if(i===2){circle(a,1341,449,26,'#f6dc83','#ae842c',4);path(a,'M1327 476L1320 513L1341 504L1361 513L1355 476','#ae842c',3,'#f1ce63');}
  show(a,cue);
 });
 show(timeline,'삼십 년 가까이',.46);
 ['아카사키 이사무','아마노 히로시','나카무라 슈지'].forEach((name,i)=>{
  show(badge(p,809,422+i*82,394,65,name,B,'#fff',37),at('천구백구십 년대 초')+1.05+i*1.05,.35);
 });
});

function banana(p,x,y,s=1){
 const a=group(p,'translate('+x+' '+y+') scale('+s+')');
 path(a,'M-114 -37q70 110 186 58l50 -33q-24 54 -77 75Q-85 101 -126 -21Z','#a56e1c',5,'#ffd84d');
 path(a,'M-110 -23q67 86 167 57','#edb638',5);
 path(a,'M-125 -22l-10 -17 11 -8 14 15M112 -8l14 -6 8 13 -17 10','#745329',5,'#976c28');
 return a;
}
function bananaPhone(p,x,y,w,h){
 const a=group(p);
 card(a,x,y,w,h,'#292f35','#172326',30);
 rect(a,x+15,y+17,w-30,h-34,'#f7fbf5','none',20);
 rect(a,x+w/2-39,y+12,78,16,'#292f35','none',8);
 banana(a,x+w/2,y+h*.53,.0027*w);
 return a;
}
function pixels(p,x,y,r,rows=3,cols=4){
 const g=group(p),tag='led-pixel-window';
 const defs=p.closest('svg').querySelector('defs');
 const clip=el('clipPath',{id:tag},defs);
 circle(clip,x,y,r-5,'#fff');
 circle(g,x,y,r,'#263039','#a0bbc2',5);
 const a=group(g);a.setAttribute('clip-path','url(#'+tag+')');
 const h=2*r/rows,w=2*r/cols;
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const bx=x-r+w*i,by=y-r+h*j;
  for(let k=0;k<3;k++){
   const dot=rect(a,bx+k*w/3+w*.03,by+h*.07,w*.265,h*.85,
    k<2?LED_ART.additive[k]:'#1a1f3a','none',Math.max(3,w*.08));
   dot.dataset.pixel=k===2?'blue-off':k===0?'red':'green';
  }
 }
 circle(g,x,y,r,'none','#9bb8cc',5);
 return g;
}
function conePanel(o,parent,x,y,w,h,i){
 const {long}=o;
 const g=group(parent),color=i?TEAL:'#a47700',base=y+h-(long?85:73);
 card(g,x,y,w,h,i?BG.teal:BG.warm,i?'#b6d5d9':'#e5d4a7',20);
 txt(g,x+w/2,y+53,i?'빨간빛 + 초록빛':'노란빛 하나',long?43:35,color);
 const ws=long?127:102,sy=y+82;
 if(i){
  wave(g,x+w*.23,sy,ws,red,0,6);wave(g,x+w*.23+ws+21,sy,ws,lightGreen,0,6);
 }else wave(g,x+w/2-ws*.65,sy,ws*1.3,yellow,0,6);
 const barH=long?168:118,dx=w*.29,bw=long?84:51;
 const palette=[red,lightGreen,blue],labels=['빨강','초록','파랑'];
 const bars=group(g);
 LED_ART.cones.forEach((value,j)=>{
  const xx=x+w*.21+dx*j;
  rect(bars,xx-bw/2,base-barH,bw,barH,'#f3f6f3','#d6ded8',10,2);
  const k=rect(bars,xx-bw/2,base-barH*value,bw,barH*value,palette[j],'none',7);
  k.dataset.cone=j;k.dataset.response=value;
  txt(bars,xx,base+(long?46:42),labels[j],long?38:34,palette[j]);
 });
 return {g,bars};
}
function additive(o,parent,x,y,scale,when){
 const a=group(parent,'translate('+x+' '+y+') scale('+scale+')');
 card(a,-177,-146,354,320,'#14161a','#364141',18);
 const mixture=group(a);
 mixture.setAttribute('style','isolation:isolate');
 const circles=[[-1,-51],[-61,58],[60,58]];
 circles.forEach(([cx,cy],i)=>{
  const spot=circle(mixture,cx,cy,86,LED_ART.additive[i]);
  spot.setAttribute('style','mix-blend-mode:screen');
  spot.dataset.light=['red','green','blue'][i];
  o.show(spot,o.at(when)+i*.14,.38);
 });
 return a;
}
SCENES.L13=scene('화면에 물 한 방울',o=>{
 const {p,long,at,show,hide,step}=o;
 const phase=group(p),px=long?135:55,py=long?194:142,pw=long?443:297,ph=long?404:321;
 bananaPhone(phase,px,py,pw,ph);
 const dx=px+pw*.64,dy=py+ph*.64,drop=group(phase);
 path(drop,'M'+dx+' '+(dy-47)+'q51 65 0 69q-49 -4 0 -69Z','#67a4ca',4,'#cce7f8');
 path(drop,'M'+(dx-13)+' '+(dy-7)+'q6 -13 13 -21','#fff',4);
 show(drop,'한 방울 떨어뜨려',.26);
 step('한 방울 떨어뜨려',u=>drop.setAttribute('transform','translate(0 '+(-80*(1-u))+')'),.72);
 const x=long?1060:596,y=long?357:309,r=long?179:119;
 const detail=group(phase);
 line(detail,dx+29,dy-10,x-r-9,y-r*.42,'#657e89',5,'11 8');
 pixels(detail,x,y,r);
 txt(detail,x,long?594:479,'노랗게 보이는 곳',long?44:37,O);
 const subtitle=badge(detail,long?864:431,long?622:497,long?390:330,60,'노란 점이 없어요',V,BG.purple,long?42:37);
 show(subtitle,'노란 점이 없어요');
 show(detail,'크게 보여 줘요',.55);
 show(txt(phase,long?760:410,long?724:625,'화면마다 점의 모양과 배열은 조금씩 달라요',long?36:32,GR,600),'노란 점이 없어요');

 const response=group(p);
 const x0=long?72:44,cw=long?664:350,gap=long?50:30;
 const h=long?373:297,y0=long?163:133;
 const equal=[conePanel(o,response,x0,y0,cw,h,0),conePanel(o,response,x0+cw+gap,y0,cw,h,1)];
 const same=at('똑같은 신호가');
 for(const item of equal){
  show(item.bars,'세 가지 세포가',.45);
  flash(o,rect(item.g,Number(item.g.querySelector('rect').getAttribute('x'))+23,y0+118,cw-46,h-141,'none',O,15,4),same,1.23);
 }
 shift(o,phase,response,'세 가지 세포가',.25);
 show(badge(response,long?257:123,long?562:460,long?1006:574,long?65:62,'신호가 같으니 노랑으로 느껴요',G,LG,long?43:36),same);
 if(long)txt(response,760,686,'막대 길이는 모양을 보여 주려고 그린 예시예요',38,GR,600);
 else words(response,410,575,['막대 길이는 모양을 보여 주려고','그린 예시예요'],32,40,GR);
 const end=group(p),endAt=at('수많은 색을');
 additive(o,end,long?408:227,long?408:348,long?1.50:1.0,endAt);
 const statements=group(end),xx=long?1038:613;
 words(statements,xx,long?280:258,['빨강 + 초록 = 노랑','셋 다 섞으면 흰색'],long?47:34,long?77:58,INK);
 const labels=[['노랑','#f2c533','#4b3700'],['청록','#65d0db','#22484a'],['자홍','#db80cb','#552b58'],['흰색','#fff','#303a36']];
 labels.forEach(([lab,fill,col],i)=>{
  const x=long?770+(i%2)*253:460+(i%2)*144;
  const yy=long?423+Math.floor(i/2)*100:387+Math.floor(i/2)*73;
  const k=badge(statements,x,yy,long?222:132,long?67:57,lab,col,fill,long?40:34);
  show(k,endAt+.33+i*.27,.28);
 });
 shift(o,response,end,endAt,.2);
});

function series(p,x,y,w,h){
 const a=group(p), x0=x+104,x1=x+w-78,y0=y+66,y1=y+h-30;
 const mid=(y0+y1)/2,bat=mid-13,r0=(x0+x1)/2-60,r1=r0+120,ld=mid-26;
 const t=group(a);
 path(t,'M'+x0+' '+bat+'V'+y0+'H'+r0+' M'+r1+' '+y0+'H'+x1+'V'+ld+
  ' M'+x1+' '+(ld+54)+'V'+y1+'H'+x0+'V'+(bat+26),K,6);
 icon(a,'plates',x0,bat);
 const bridge=line(a,r0,y0,r1,y0,K,6), resistance=icon(a,'zig',r0,y0);
 const leds=symbol(a,x1,ld,1,O,true);
 const lamp=circle(a,x1+23,mid,47,'url(#glowR)');
 const dead=group(a);
 path(dead,'M'+(x1-30)+' '+ld+'L'+x1+' '+(ld+54)+'L'+(x1+30)+' '+ld+'Z','none',0,'#78818a');
 line(dead,x1-30,ld+54,x1+30,ld+54,'#78818a',7);
 txt(a,x0-86,mid+12,'5V',36);
 txt(a,x0-51,bat-20,'+',32,O);
 txt(a,x0-44,bat+61,'−',31,K);
 const ledText=txt(a,x1-39,mid+17,'LED 2V',33,V,800,'end');
 const route=el('path',{d:'M'+x0+' '+y0+'H'+x1+'V'+y1+'H'+x0+'Z',fill:'none',stroke:'none'},a);
 const dots=Array.from({length:14},()=>circle(a,x0,y0,6.8,O,'#fff',1.7));
 const run=(activation,stop=Infinity,speed=74,accelerates=false)=>t0=>{
  const seconds=t0-activation;
  const dist=route.getTotalLength();
  const travel=Math.max(0,seconds)*speed+(accelerates?Math.pow(Math.max(0,seconds),1.65)*26:0);
  dots.forEach((dot,i)=>{
   const d=route.getPointAtLength((travel+dist*i/dots.length)%dist);
   const gap=(Math.abs(d.x-x0)<2&&d.y>bat+3&&d.y<bat+23);
   dot.setAttribute('cx',d.x);dot.setAttribute('cy',d.y);
   dot.setAttribute('opacity',gap?0:clamp(seconds*4)*clamp((stop-t0)*5));
  });
 };
 return {x0,x1,y0,mid,r0,r1,bridge,resistance,leds,lamp,dead,ledText,run,a};
}

SCENES.L14=scene('저항이 전류를 정해요',o=>{
 const {p,show,hide,at,animate,long}=o;
 const w=690, y=164, h=521, xl=47, xr=783;
 card(p,xl,y,w,h,'#fff7f6','#efc3c0');card(p,xr,y,w,h,'#f0f9f8','#b5d7d6');
 txt(p,xl+w/2,223,'LED만 이으면',44,R);
 txt(p,xr+w/2,223,'저항을 같이 달면',44,TEAL);
 const l=series(p,xl+26,278,w-65,287), r=series(p,xr+26,278,w-65,287);
 l.resistance.setAttribute('opacity',0);r.bridge.setAttribute('opacity',0);
 show(l.ledText,'이 볼트를');
 l.leds.light.setAttribute('opacity',0);
 const stop=at('망가져요');
 const leftRun=at('바로 이으면');
 animate(l.run(leftRun,stop,95,true));
 flash(o,l.lamp,'뜨거워지고',1.05);
 show(l.dead,stop,.18);
 hide(l.leds.a,stop,.18);
 const leftText=group(p);
 txt(leftText,xl+w/2,586,'3V를 받아 줄 곳이 없어요',38,R);
 show(leftText,'삼 볼트를');
 show(txt(p,xl+w/2,631,'전류가 너무 커져서 망가져요',37,R),'전류가 너무 커져서');
 badge(p,xl+21,244,258,51,'따라 하지 마세요',R,'#fff0ed',33);
 const add=at('같이 달아요');
 show(r.a,add,.36);show(r.resistance,add,.5);
 hide(r.dead,0,.001);r.lamp.setAttribute('opacity',0);
 animate(r.run(add,Infinity,76));
 const v=badge(p,r.r0-16,248,156,48,'저항 3V',TEAL,'#e1f6f2',33);
 v.dataset.resistorVoltage='';
 r.resistance.dataset.safeResistor='';
 show(v,'남는 전압을 맡고',.28);
 const border=rect(p,r.r0-18,246,160,52,'none',TEAL,15,6);
 border.dataset.voltageHighlight='';
 flash(o,border,'남는 전압을 맡고',.88);
 const ending=group(p);
 txt(ending,xr+w/2,591,'남는 전압은 저항이 맡아요',38,TEAL);
 txt(ending,xr+w/2,641,'전류 제한 저항',37,TEAL);
 show(ending,'남는 전압을 맡고');
},3);

const calculateResistance=scene('저항 값 정하기',o=>{
 const {p,show,hide,at,animate}=o;
 badge(p,220,113,1080,66,'저항 = (전원 전압 − LED 전압) ÷ 전류',TEAL,BG.teal,42);
 card(p,50,213,665,459,'#f8fcfa',BORDER);
 card(p,747,213,724,459,'#fff',BORDER);
 const c=series(p,99,300,529,322);
 c.bridge.setAttribute('opacity',0);c.dead.setAttribute('opacity',0);c.lamp.setAttribute('opacity',0);
 const v=badge(p,c.r0-13,231,147,51,'3V',TEAL,BG.teal,36);
 show(v,'뺀 값이에요');
 const guess=txt(p,c.r0+62,338,'200Ω?',34,TEAL),selected=txt(p,c.r0+62,338,'220Ω',36,TEAL);
 show(guess,'이백 옴이에요');
 shift(o,guess,selected,'이백이십 옴을');
 const rows=[248,376,504];
 const cells=rows.map((y,i)=>{
  const g=group(p);
  card(g,775,y,666,111,i===2?'#fff3df':i===0?'#ecf7f0':BG.teal,
    i===2?'#e8caa3':BORDER,17);
  circle(g,824,y+55,32,i===2?O:TEAL);
  txt(g,824,y+69,String(i+1),38,'#fff');
  return g;
 });
 txt(cells[0],1101,291,'저항이 맡을 전압',34);
 txt(cells[0],1101,341,'5 − 2 = 3V',43,TEAL);
 show(cells[0],'뺀 값이에요');
 txt(cells[1],1108,415,'저항',34);
 const div=txt(cells[1],1108,463,'3V ÷ 0.015A',40,TEAL);
 const ohms=txt(cells[1],1108,463,'3V ÷ 0.015A = 200Ω',40,TEAL);
 show(cells[1],'십오 밀리암페어를');
 shift(o,div,ohms,'이백 옴이에요');
 txt(cells[2],1112,547,'흔한 220Ω',34);
 txt(cells[2],1112,597,'전류 ≈ 13.6mA',45,O);
 const flowAt=at('십삼 점 육 밀리암페어로');
 show(cells[2],flowAt);animate(c.run(flowAt,Infinity,83));
},3);

SCENES.L15={init(c){
 const source=LED_ART.precedingCircuit;
 const ctx={...c,id:'L14',words:source.words};
 const summary=Object.create(SCENES.L14),calc=Object.create(calculateResistance);
 calc.init(c);
 const page=c.stage.lastElementChild;
 summary.init(ctx);
 const previous=c.stage.lastElementChild;
 this.update=t=>{
  calc.frame(c,t);
  const u=E.ease(clamp((t-.85)/.55));
  previous.setAttribute('opacity',1-u);
  previous.style.visibility=u>=1?'hidden':'visible';
  previous.style.transform='translateX('+(-116*u)+'px)';
  page.style.visibility=u>=.94?'visible':'hidden';
  page.setAttribute('opacity',u>=.94?1:0);
  summary.frame(ctx,source.end+t);
 };
},frame(c,t){this.update(t);}};

function unoBoard(p,spaceForPinLabel=false){
 const b=group(p);
 path(b,'M109 257H539L590 307V557L547 598H105V272Z','#205158',8,'#338b8b');
 const socket=rect(b,78,spaceForPinLabel?377:325,109,spaceForPinLabel?92:103,'#d1d8d8','#527174',11,5);
 socket.dataset.usbSocket='';
 rect(b,84,470,72,62,'#313d3c','#1d2d2c',9,5);
 rect(b,250,381,212,77,'#2d4244','#213335',8,4);
 for(let i=0;i<10;i++){
  line(b,263+i*20,371,263+i*20,382,'#bfd2d1',5);
  line(b,263+i*20,461,263+i*20,472,'#bfd2d1',5);
  circle(b,201+i*34,275,8,'#20383b','#bed6d2',3);
  circle(b,201+i*34,577,8,'#20383b','#bed6d2',3);
 }
 txt(b,340,432,'우노',36,'#fff');
 return b;
}
function pwmPath(x,y,portion){
 const plateau=y-26,off=y+21,period=126;
 if(portion===1)return 'M'+x+' '+plateau+'h'+(period*2);
 if(portion===0)return 'M'+x+' '+off+'h'+(period*2);
 return 'M'+x+' '+off+'v-47h63v47h63v-47h63v47h63';
}

SCENES.L16=scene('아두이노에서 켜고 밝기 바꾸기',o=>{
 const {p,show,hide,at,animate}=o;
 card(p,41,147,710,535,'#f9fcf9',BORDER);
 card(p,775,147,698,223,'#fff6e6','#e2d1aa');
 card(p,775,386,698,296,'#edfaf7','#bddcd8');
 const b=unoBoard(p,true);b.setAttribute('transform','translate(23 114) scale(.82 .74)');
 const pin=187.82,ground=438.74, yPin=317.5;
 const v=group(p);terminal(v,pin,yPin,TEAL);terminal(v,ground,yPin,G);
 txt(v,pin,374,'9번 핀',34,'#fff').dataset.wireLabel='';
 txt(v,ground,374,'GND',34,'#fff');
 const input=path(p,'M'+pin+' '+yPin+'V210H280',TEAL,7);
 const res=icon(p,'zig',280,210,.78);
 const led=group(p,'translate(489 171) scale(.45)');
 icon(led,'red',0,0);
 line(led,-14,95,-14,237,'#888',7);line(led,14,95,14,179,'#888',7);
 const plus=path(p,'M373.6 210H424V277.65H482.7',TEAL,7);
 const minus=path(p,'M495.3 251.55H530V297H'+ground+'V'+yPin,G,7);
 for(const wire of [input,plus,minus])wire.dataset.arduinoWire='';
 txt(p,315,193,'220Ω',34,TEAL).dataset.wireLabel='';
 txt(p,631,225,'긴 다리 (+)',33,TEAL).dataset.wireLabel='';
 txt(p,631,274,'짧은 다리 (−)',33,G).dataset.wireLabel='';
 circle(p,482.7,277.65,5,TEAL);
 circle(p,495.3,251.55,5,G);
 const connect=at('순서로 이어요');
 drawIn(o,input,connect,.26);show(res,connect+.22,.25);
 drawIn(o,plus,connect+.38,.28);drawIn(o,minus,connect+.67,.30);
 txt(p,393,591,'9번 핀 → 220Ω → LED → GND',36,TEAL);
 show(badge(p,106,614,280,45,'핀이 켜지면 5V',TEAL,BG.teal,32),'오 볼트가');
 show(badge(p,429,614,251,45,'약 13.6mA',O,BG.warm,34),'방금 계산과');
 txt(p,1124,212,'우노 핀 하나',39);
 show(txt(p,1124,262,'권장 20mA',39,TEAL),'이십 밀리암페어');
 const risk=group(p);
 card(risk,922,283,407,60,'#fff0ed',R,16);
 txt(risk,1125,326,'40mA 넘으면 위험',37,R);
 show(risk,'사십 밀리암페어를');
 const section=group(p);
 const label=txt(section,1124,435,'켜져 있는 시간의 비율',38,TEAL);
 const pwm=txt(section,1124,435,'켜져 있는 시간의 비율 · PWM',38,TEAL);
 shift(o,label,pwm,'피더블유엠이라고');
 const start=at('빠르게 켰다 껐다');
 show(section,'밝기를 바꿀 때는');
 const names=['계속 켜짐','절반 켜짐','계속 꺼짐'];
 for(let i=0;i<3;i++){
  const y=483+i*64;
  txt(section,811,y+13,names[i],33,INK,800,'start');
  path(section,pwmPath(1035,y,[1,.5,0][i]),i===2?'#7c8b88':TEAL,5);
  const d=group(section);
  glow(d,1356,y,40,'glowR');
  circle(d,1356,y,21,red,'#bd3d39',3);
  circle(section,1356,y,23,'none','#a56c69',3);
  animate(t=>{
   const phase=((t-start)*7)%1;
   const intensity=i===0?1:i===2?0:(phase<.5?.70:.30);
   d.setAttribute('opacity',t>=start?intensity:0);
  });
 }
},3);

function flake(p,x,y,s=1,color='#93b7d0'){
 const g=group(p,'translate('+x+' '+y+') scale('+s+')');
 for(let i=0;i<3;i++){
  const a=group(g,'rotate('+(i*60)+')');
  line(a,-20,0,20,0,color,3);
  for(const dir of [-1,1]){
   line(a,dir*13,0,dir*18,-5,color,2.5);
   line(a,dir*13,0,dir*18,5,color,2.5);
  }
 }
 return g;
}
SCENES.L17=scene('끝으로 이야기 하나',o=>{
 const {p,show,animate,step}=o;
 const old=group(p);
 old.dataset.storyBackdrop='';
 card(old,41,166,710,516,'#f9fcf9',BORDER);
 const b=unoBoard(old);b.setAttribute('transform','translate(23 114) scale(.82 .74)');
 icon(old,'red',480,185,.50);
 icon(old,'zig',290,224,.76);
 path(old,'M188 318V224H290 M381 224H415V303H473',TEAL,5);
 card(old,775,166,698,204,'#fff6e6','#e2d1aa');
 txt(old,1124,240,'우노 핀 하나',39);
 txt(old,1124,311,'권장 20mA',39,TEAL);
 card(old,775,386,698,296,'#edfaf7','#bddcd8');
 txt(old,1124,435,'켜져 있는 시간의 비율 · PWM',38,TEAL);
 for(let i=0;i<3;i++)path(old,pwmPath(1035,483+i*64,[1,.5,0][i]),TEAL,5);
 old.style.filter='blur(3px)';
 animate(t=>old.setAttribute('opacity',.36+.64*(1-E.ease(clamp(t/.80)))));
 const speech=group(p);
 card(speech,477,278,566,186,'#edf3fa','#adc2d8',42);
 path(speech,'M751 463l60 45 26 -45','#adc2d8',3,'#edf3fa');
 txt(speech,760,393,'그런데 말이죠…',65,V);
 show(speech,'실제로 생긴 일',.50);
 const f=group(p);
 flake(f,1088,455,2.0);
 show(f,'이야기해 볼게요',.28);
 step('이야기해 볼게요',u=>f.setAttribute('transform','translate(0 '+(-160+160*u)+')'),1.03);
});

function winter(o){
 const {p,w,long}=o;
 const base=group(p),cg=long?760:410;
 const rd=long?86:46,top=long?189:161,rw=w-rd*2,bottom=long?673:602;
 card(base,rd,top,rw,bottom-top,BG.snow,'#c6d7e8',23);
 const town=group(base);
 const yRoad=bottom-86;
 for(let i=0;i<10;i++){
  const bw=rw*.078,x=rd+rw*.035+i*rw*.095,y=yRoad-87+(i%3)*17;
  path(town,'M'+x+' '+y+'l'+bw*.5+' -20 '+bw*.5+' 20v'+(yRoad-y)+'H'+x+'Z','none',0,'#dce7f0');
  line(town,x,y,x+bw*.5,y-20,'#fff',6);
  line(town,x+bw*.5,y-20,x+bw,y,'#fff',6);
 }
 rect(town,rd+9,yRoad,rw-18,70,'#bccbd9','none',17);
 line(town,rd+17,yRoad+7,rd+rw-17,yRoad+7,'#fff',9);
 line(town,rd+25,yRoad+42,rd+rw-25,yRoad+42,'#eef1e5',4,'34 28');
 const heavy=group(base);
 for(let i=0;i<64;i++){
  const fx=rd+18+((i*157)%997)/997*(rw-36),fy=top+17+((i*137)%401)/401*(bottom-top-45);
  const pad=9;
  if(fx>(long?960:510)-pad&&fx<(long?1336:739)+pad&&fy>(long?356:345)-pad&&fy<(long?492:474)+pad)continue;
  const flakes=i%3===0?base:heavy;
  circle(flakes,fx,fy,long?3+(i%4):2.8+(i%3),'#fff','#d9e4f0',1);
 }
 const date=group(base);
 const lines=long?['2009년 겨울 · 미국 위스콘신 · 일리노이']:['2009년 겨울 · 미국','위스콘신 · 일리노이'];
 if(long)badge(date,313,111,894,59,lines[0],'#415e7a','#edf3fa',40);
 else {
  card(date,207,96,406,87,'#edf3fa','#b0c6da',18);
  words(date,410,130,lines,32,36,'#415e7a');
 }
 const old=group(base);
 icon(old,'lampSignal',long?375:188,long?284:298,long?.55:.43);
 const question=group(base);
 if(long){
  card(question,960,356,376,136,'#fff','#b0c6da',18);
  words(question,1148,412,['무엇이','바뀌었을까?'],46,54,'#4f687f');
 }else{
  card(question,510,345,229,129,'#fff','#b0c6da',17);
  words(question,624.5,394,['무엇이','바뀌었을까?'],37,49,'#4f687f');
 }
 const hero=group(p),scale=long?.93:.75,hy=long?230:225;
 hero.setAttribute('transform','translate('+cg+' '+hy+') scale('+scale+')');
 icon(hero,'signal',0,0);
 const cap=icon(hero,'snow',0,0);
 return {base,heavy,old,question,hero,cap,scale,hy,cg,top};
}
const SNOW_TITLE='신호등에 쌓인 눈';
SCENES.L18=scene(SNOW_TITLE,o=>{
 const s=winter(o),{show,step,at,long}=o;
 show(s.old,'그전에는',.43);
 s.old.setAttribute('style','filter:grayscale(1); opacity:.42');
 show(s.question,'바뀌었길래');
 show(s.heavy,'눈보라가 치자',.53);
 const start=at('눈보라가 치자'),end=at('안 보이게 된');
 show(s.cap,start,.23);
 s.cap.querySelectorAll('path').forEach((patch,i)=>{
  step(start+(end-start)*i*.27,u=>{
   patch.setAttribute('transform','scale(1 '+(.12+.88*u)+')');
   patch.setAttribute('transform-origin','0 '+(63+i*120)+'px');
  },Math.max(.3,(end-start)*.43));
 });
 const flakes=s.heavy.querySelectorAll('circle');
 step(start,u=>flakes.forEach((f,i)=>f.setAttribute('r',(long?4:3)+(i%4)*u)),.58);
});

SCENES.L19=scene(SNOW_TITLE,o=>{
 const {p,w,long,heading,at,animate,show,hide,step}=o;
 const st=winter(o);
 st.old.setAttribute('style','filter:grayscale(1); opacity:.42');
 st.heavy.querySelectorAll('circle').forEach((f,i)=>f.setAttribute('r',(long?4:3)+(i%4)));
 const cut=.70;
 hide(st.base,cut,.27);
 const board=group(p);p.insertBefore(board,st.hero);
 const x0=long?47:27,x1=long?783:425,cw=long?690:368;
 const y0=long?140:121,h=long?478:431;
 const newHead=txt(board,w/2,long?70:63,'달구지 않고 빛을 내요',long?46:38);
 hide(heading,cut,.27);
 card(board,x0,y0,cw,h,'#fff5e4','#ebd2a7');
 card(board,x1,y0,cw,h,BG.snow,'#c9dce9');
 txt(board,x0+cw/2,y0+55,'전구 신호등',long?44:38,'#8c5a22');
 txt(board,x1+cw/2,y0+55,'LED 신호등',long?44:38,'#3b617f');
 show(board,cut+.30,.50);
 const sx=long?1019:538,sy=long?229:208,ss=long?.66:.54;
 step(cut,u=>{
  st.hero.setAttribute('transform','translate('+(st.cg+(sx-st.cg)*u)+' '+(st.hy+(sy-st.hy)*u)+') scale('+(st.scale+(ss-st.scale)*u)+')');
 },1.02);
 const ax=long?288:146,ay=sy;
 icon(board,'lampSignal',ax,ay,ss);
 const leftSnow=icon(board,'snow',ax,ay,ss);
 const tx=long?530:304,rx=long?1298:696,ly=long?358:332,rr=long?99:74;
 line(board,ax+ss*63,ay+76,tx-rr-12,ly,'#a39274',3,'7 6');
 line(board,sx+ss*63,sy+62,rx-rr-12,ly,'#8fa8bc',3,'7 6');
 circle(board,tx,ly,rr,'#fff9e9','#e0bb7d',4);
 const bulb=icon(board,'incandescent',tx,ly-(long?38:30),long?.62:.47);
 const hot=group(board);
 const wireY=ly-(long?26:20);
 path(hot,'M'+(tx-19)+' '+wireY+'q5 -9 10 0t10 0t10 0t10 0',R,6);
 for(let i=0;i<3;i++)wave(hot,tx-31+i*31,ly-(long?60:47),long?72:52,R,-90,7);
 show(hot,'뜨겁게 달궈서',.44);
 const melt=at('녹여 줬어요');
 hide(leftSnow,melt,.64);
 const drops=group(board);
 for(let i=0;i<5;i++){
  const dx=ax-33+i*16,dy=ay+51+i%2*69;
  path(drops,'M'+dx+' '+dy+'q19 25 0 29q-19 -3 0 -29Z','#77a8c9',2,'#c0e2ef');
 }
 show(drops,melt,.18);hide(drops,melt+1.03,.36);
 step(melt,u=>drops.setAttribute('transform','translate(0 '+(73*u)+')'),1.30);
 circle(board,rx,ly,rr,'#37414b','#819cb4',4);
 const lit=group(board);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const xx=rx+(i-1)*(long?38:30),yy=ly+(j-1)*(long?38:30);
  circle(board,xx,yy,long?10:9,'#703c42','#8a5057',2);
  circle(lit,xx,yy,long?11:9,red,'#f77e78',2);
 }
 show(lit,'열이 적게 나요',.45);
 const leftWords=group(board),rightWords=group(board);
 if(long){
  txt(leftWords,x0+cw/2,576,'필라멘트의 열이 눈을 녹여요',38,'#8c5a22');
  txt(rightWords,x1+cw/2,576,'열이 적어서 눈이 쌓여요',38,'#3b617f');
 }else {
  words(leftWords,x0+cw/2,502,['필라멘트의 열이','눈을 녹여요'],33,40,'#8c5a22');
  words(rightWords,x1+cw/2,502,['열이 적어서','눈이 쌓여요'],33,40,'#3b617f');
 }
 show(leftWords,melt);
 show(rightWords,'눈이 녹지 않고');
 const energy=group(board),ec=long?1120:605,ey=long?492:443;
 const p1=hole(energy,ec-38,ey,long?15:12);
 const e1=electron(energy,ec+47,ey,long?15:12);
 const wh=wave(energy,ec-38,ey-10,long?60:46,red,-79,6);
 const meet=at('전자가 빈자리에 앉을 때');
 show(energy,meet,.26);hide(energy,at('열이 적게 나요'),.23);
 hide(e1,meet+.62,.1);hide(p1,meet+.62,.10);show(wh,meet+.61,.15);
 step(meet,u=>e1.setAttribute('cx',ec+47-85*u),.65);
 show(badge(board,long?316:88,long?653:570,long?888:644,long?66:57,
  '같은 전기 → 더 많은 빛',G,LG,long?44:36),'더 많이 바꾼다는');
});

SCENES.L20=scene('정리 · 빛을 내는 다이오드',o=>{
 const {p,show,at}=o;
 const layers=[
  [1,'빈자리에 앉을 때 빛이 나와요',O,BG.warm,'전자가 빈자리에 앉을 때'],
  [2,'띠틈이 색과 켜지는 전압을 정해요',V,BG.purple,'색은 반도체 재료의 띠틈이'],
  [3,'저항을 같이 달아 전류를 정해요',TEAL,BG.teal,'저항을 꼭 같이 달아요']
 ];
 layers.forEach(([n,s,color,bg,when],i)=>{
  const y=141+i*105,g=group(p);
  card(g,125,y,1270,82,bg,BORDER,19);
  pill(g,157,y+16,n);
  txt(g,831,y+56,s,44,color);
  show(g,when,.34);
  flash(o,rect(p,126,y+1,1268,81,'none',color,19,4),when,.9);
 });
 show(txt(p,760,493,'긴 다리 = 애노드    ·    짧은 다리 = 캐소드',41),'긴 다리가 애노드');
 show(txt(p,760,555,'저항 = (전원 전압 − LED 전압) ÷ 전류',41,TEAL),'전류로 나눠서');
 const last=group(p);
 badge(last,148,593,296,66,'여러 개 달기',V,BG.purple,40);
 badge(last,475,593,296,66,'LED 종류',V,BG.purple,40);
 ray(last,796,625,855,625,G,5);
 badge(last,889,593,485,66,'설명란 블로그 글',G,LG,40);
 show(last,'블로그 글에');
});

function magnifier(p,x,y,r,color=V){
 const g=group(p,'translate('+x+' '+y+')');
 line(g,r*.67,r*.67,r*1.39,r*1.38,color,14);
 circle(g,0,0,r,'#ffffffcc',color,7);
 return g;
}
SCENES.S1E=scene('LED는 어떻게 빛을 만들까요?',o=>{
 const {p,show,step}=o;
 colorSamples(o,276,0);
 const a=magnifier(p,427,225,65);
 txt(a,0,23,'?',68,V);
 step('어떻게 빛을',u=>a.setAttribute('transform','translate('+(427-274*u)+' '+(225-5*u)+')'),.79);
 show(badge(p,162,486,496,65,'LED 강의에서 확인해요',G,LG,38),'강의에서');
});
SCENES.S2E=scene('열을 적게 내는 LED',o=>{
 const {p,show,hide,step,at}=o;
 const scale=.80, x=230,y=178;
 const a=group(p,'translate('+x+' '+y+') scale('+scale+')');
 icon(a,'signal',0,0);icon(a,'snow',0,0);
 const d=group(p),xx=566,yy=340;
 line(d,291,250,405,300,'#718ca7',4,'9 8');
 circle(d,xx,yy,151,'#e9f1f9','#a0bacf',6);
 const bulb=group(d,'translate('+xx+' '+(yy-81)+') scale(1.32)');
 icon(bulb,'red',0,0);
 const zoom=at('어디서 빛을');
 show(d,zoom,.5);
 step(zoom,u=>bulb.setAttribute('transform','translate('+xx+' '+(yy-81)+' ) scale('+(0.45+.87*u)+')'),.65);
 show(txt(d,xx,yy+31,'?',76,'#fff'),'꺼내 올까요');
 show(badge(p,364,528,405,59,'LED 강의에서 확인해요',G,LG,34),'강의에서');
});
SCENES.S3A=scene('화면을 만드는 빛 점들',o=>{
 const {p,step,show,at}=o;
 const a=bananaPhone(p,58,155,324,359);
 const b=group(p);
 line(b,263,323,450,302,'#718ca7',5,'11 9');
 pixels(b,589,313,156,4,4);
 show(b,'빛 점들이',.45);
 const pix=b.querySelectorAll('[data-pixel]');
 pix.forEach(k=>{
  const idx=k.dataset.pixel==='red'?0:k.dataset.pixel==='green'?1:2;
  k.setAttribute('fill',LED_ART.additive[idx]);
 });
 show(badge(p,308,537,415,64,'몇 가지 색?',V,BG.purple,42),'몇 가지 색일까요');
});
SCENES.S3E=scene('LED의 색은 어떻게 정해질까요?',o=>{
 const {p,show,at}=o;
 const a=additive(o,p,410,301,1.09,0);
 const start=at('하나의 색을'),question=at('정할까요');
 [[240,180,'red',red],[230,403,'clear',lightGreen],[594,403,'blue',blue]].forEach(([xx,yy,key,col],i)=>{
  const k=group(p);
  circle(k,xx,yy,57,'#fff',col,6);
  if(i===1)glow(k,xx,yy+6,45,'glowY');
  icon(k,key,xx,yy-33,.65);
  show(k,start+i*.22,.38);
  show(txt(k,xx+(i===2?88:-88),yy-20,'?',46,V),question+i*.16,.30);
 });
 show(badge(p,163,538,494,64,'LED 강의에서 확인해요',G,LG,38),'강의에서');
});

function ctaWrap(secondLine){
 return {init(){
  const next=document.querySelector('#ctanext');
  if(!next)return;
  const node=[...next.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.includes(secondLine));
  if(!node)return;
  const ix=node.textContent.indexOf(secondLine);
  if(ix>0){
   const tail=node.splitText(ix);
   tail.before(document.createElement('br'));
  }
 },frame(){}};
}
SCENES.S1C=SCENES.S1D=ctaWrap('왜 눈이');
SCENES.S2C=SCENES.S2D=ctaWrap('노란 점이');
SCENES.S3C=SCENES.S3D={init(){},frame(){}};
})();

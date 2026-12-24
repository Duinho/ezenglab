<!--
title: "GPS: 위성의 시계로 내 위치 찾기"
field: 통신
order: 170
level: 기초
tags: [통신, GPS, 위성, 위치, NMEA, 상대성 이론, UART]
summary: "GPS 수신기는 위성이 보낸 시각 신호가 도착하는 데 걸린 시간으로 위성까지 거리를 재고 위성 넷의 거리를 겹쳐 내 위치와 시계 오차를 함께 찾아요. 위성 시계는 상대성 이론만큼 미리 보정해요."
-->

# GPS: 위성의 시계로 내 위치 찾기

![GPS: 위성의 시계로 내 위치 찾기](cover.png)

<!-- 목차 -->

## 1. 먼저 한 줄로

GPS는 위성이 보내는 「지금 몇 시」 신호를 받아서 내 위치를 찾는 통신이에요.

신호가 도착하는 데 걸린 시간으로 위성까지 거리를 재요. 그리고 위성 여러 개의 거리를 겹쳐서 내가 어디 있는지 알아내요([NOAA: Global Positioning System](https://oceanservice.noaa.gov/education/tutorial_geodesy/geo09_gps.html)).

앞 강좌의 [UART](<../통신 110 UART/index.md>)·[I2C](<../통신 120 I2C/index.md>)는 보드와 부품 사이의 통신이었어요. GPS는 약 20,200km 위 위성에서 내려오는 신호를 받기만 하는 통신이에요([GPS.gov: Space Segment](https://www.gps.gov/systems/gps/space/)).

내 휴대폰은 위성에게 아무것도 보내지 않아요. 그래서 인터넷이나 전화가 안 터지는 곳에서도 위치를 알 수 있어요([Wikipedia: Global Positioning System](https://en.wikipedia.org/wiki/Global_Positioning_System)).

## 2. 예시로 먼저 감 잡기

![GPS로 보는 세 가지 이야기](e1_examples.png)

### 2-1. 건물 안에서는 위치가 잘 안 잡혀요

밖에서 잘 되던 지도 앱이 건물 안에 들어가면 내 위치가 엉뚱한 곳으로 튀거나 안 잡혀요.

보통이라면 하늘의 위성은 그대로 있으니 어디서든 똑같이 잡힐 것 같아요.

왜 건물 안에서는 잘 안 될까요?

<details>
<summary>정답 보기</summary>

위성 신호가 아주 약해서 벽과 지붕에 쉽게 막히고 튕겨 나가요.

건물은 위성 신호를 막거나 반사해요. 반사된 신호는 더 먼 길을 돌아오기 때문에 수신기가 거리를 잘못 재서 위치가 틀려요([PolyU IPNL: Why GPS fails between tall buildings](https://www.polyu.edu.hk/aae/ipn-lab/us/en/why-gps-fails-in-cities/)). 건물 안에서는 신호가 흡수돼 GPS를 아예 못 잡는 경우가 많아요([FLIR: Why is it difficult to get the GPS position?](https://www.flir.com/de-de/support/instruments2/why-is-it-difficult-to-get-the-gps-position)).

5-1에서 거리를 시간으로 재는 방법을 보면 반사가 왜 문제인지 알 수 있어요.

</details>

### 2-2. GPS 모듈은 처음 켜면 한참 걸려요

아두이노용 GPS 모듈을 처음 켜면 위치가 바로 나오지 않아요.

u-blox NEO-6M 모듈 자료를 보면 아무 정보 없이 켰을 때(찬 시작) 위치까지 약 27초, 직전에 쓰던 정보가 있을 때(뜨거운 시작)는 약 1초가 걸려요([u-blox: NEO-6 Product Summary](https://4donline.ihs.com/images/VipMasterIC/IC/UBLO/UBLO-S-A0004896218/UBLO-S-A0004896218-1.pdf)). 모듈 판매처는 처음 위치를 잡는 데 맑은 날 밖에서 1~3분쯤 걸릴 수 있다고 안내해요([Waveshare: UART GPS NEO-6M](https://waveshare.com/wiki/UART_GPS_NEO-6M_(B))).

직전 정보가 있으면 1초면 되는 걸 보면 처음 켤 때는 위성 신호를 찾고 필요한 정보를 받는 데 시간이 든다는 걸 알 수 있어요. 무엇이 필요한지는 5-2에서 봐요.

### 2-3. 오, 그래? 아인슈타인이 없었다면 지도가 하루 10km씩 틀어져요

GPS 위성 안에는 아주 정확한 원자시계가 있어요. 그런데 위성 시계는 땅 위 시계보다 하루에 약 38마이크로초(1백만분의 38초) 빨리 가요([Ohio State University: GPS and Relativity](https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps)).

겨우 그만큼인데 고치지 않으면 위치 오차가 하루 약 10km씩 쌓여요(같은 출처).

시계가 왜 빨라질까요? 또 그 조금이 왜 10km나 될까요? 5-4에서 풀어요.

### 2-4. 세 가지에서 찾은 규칙

| 겪는 일 | 일어나는 일 | 알 수 있는 것 |
| --- | --- | --- |
| 건물 안 | 신호가 막히고 튕겨요 | GPS는 약한 전파가 곧게 오는 걸 받아야 해요 |
| 처음 켜기 | 위치까지 시간이 걸려요 | 위성이 어디 있는지 알아야 해요 |
| 10km 오차 | 시계가 조금만 틀려도 크게 틀려요 | GPS는 결국 시계로 거리를 재요 |

## 3. GPS를 이해하는 네 가지 개념

| 개념 | 한 줄 설명 | 이 강좌의 예 |
| --- | --- | --- |
| 개념 1. 거리 = 걸린 시간 × 빛의 빠르기 | 위성이 보낸 시각과 받은 시각의 차이로 거리를 재요 | 약 20,200km를 약 0.067초 만에 와요 |
| 개념 2. 거리 셋으로 위치 | 위성마다 거리만큼 원(공)을 그리면 겹치는 곳이 내 위치예요 | 원 하나는 원 위 어딘가, 셋이면 한 점 |
| 개념 3. 넷째 위성과 시계 | 수신기 시계 오차도 모르는 값이라 위성이 넷 필요해요 | 위치 셋 + 시계 하나 |
| 개념 4. 상대성 보정 | 위성 시계는 하루 약 38µs 빨라서 미리 맞춰요 | 안 고치면 하루 약 10km |

![GPS를 이해하는 네 가지 개념](c1_concepts.png)

## 4. 네 개념으로 내 위치를 찾는 순서

![내 위치를 찾는 네 컷](c2_comic.png)

1. **위성이 시각을 보내요(개념 4).** 위성마다 상대성 이론만큼 보정한 원자시계의 시각과 자기 위치 정보를 보내요.
2. **걸린 시간으로 거리를 재요(개념 1).** 받은 시각에서 보낸 시각을 빼고 빛의 빠르기를 곱해요.
3. **거리 원이 겹치는 곳을 찾아요(개념 2).** 위성 셋의 거리를 겹치면 위치가 좁혀져요.
4. **넷째 위성으로 시계를 맞춰요(개념 3).** 수신기 시계의 오차까지 넷째 위성으로 함께 풀어요.

## 5. 개념 하나씩 더 들여다보기

### 5-1. 개념 1: 거리 = 걸린 시간 × 빛의 빠르기

GPS 위성은 약 20,200km 높이에서 하루에 지구를 두 바퀴 돌아요([GPS.gov](https://www.gps.gov/systems/gps/space/)).

전파는 빛과 같은 빠르기, 1초에 약 30만 km를 가요. 그래서 위성 신호가 땅까지 오는 데 약 20,200 ÷ 300,000 ≈ 0.067초가 걸려요.

$$
\text{거리} = \text{걸린 시간} \times \text{빛의 빠르기}
$$

![걸린 시간으로 거리 재기](s1_distance.png)

빛이 워낙 빨라서 시계가 조금만 틀려도 거리가 크게 틀려요.

| 시계가 틀린 정도 | 거리가 틀리는 정도 |
| --- | --- |
| 1/1,000초 | 300,000km × 0.001 = 약 300km |
| 1/1,000,000초 | 약 300m |
| 10억분의 1초 | 약 30cm |

그래서 GPS 위성 시계는 20~30나노초(10억분의 20~30초) 안으로 정확해야 해요. 원자시계는 1나노초 정도로 정확해요([Ohio State University](https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps)).

2-1의 반사 신호도 이 식으로 이해돼요. 벽에 튕겨 돌아온 신호는 더 오래 걸리니 수신기는 위성이 더 멀다고 셈해요.

### 5-2. 개념 2: 거리 셋으로 위치를 좁혀요

위성 하나까지의 거리를 알면 나는 그 위성을 가운데에 둔 원 위 어딘가에 있어요. 실제로는 공간이라 원이 아니라 공(구)이에요.

![원이 하나, 둘, 셋일 때](s2_circles.png)

| 위성 수 | 평면 그림에서 | 실제 공간에서 |
| --- | --- | --- |
| 1개 | 원 위 어딘가 | 공 표면 어딘가 |
| 2개 | 두 점 | 두 공이 만나는 원 |
| 3개 | 한 점 | 두 점 |

NOAA는 위성 셋만으로는 두 점까지만 좁혀지고 정확한 위치를 셈하는 데 위성 넷이 필요하다고 설명해요([NOAA](https://oceanservice.noaa.gov/education/tutorial_geodesy/geo09_gps.html)).

이 셈을 하려면 위성이 그 순간 어디 있는지 알아야 해요. 그래서 위성은 시각과 함께 자기 궤도 정보가 든 항법 메시지를 1초에 50비트씩 보내요([Wikipedia: GPS signals](https://en.wikipedia.org/wiki/GPS_signals)). 이 느린 메시지를 받아야 하니 2-2처럼 처음 켤 때 시간이 걸려요.

### 5-3. 개념 3: 넷째 위성으로 수신기 시계를 맞춰요

위성에는 원자시계가 있지만 휴대폰이나 GPS 모듈의 시계는 그만큼 정확하지 않아요.

수신기 시계가 조금 빠르면 모든 위성까지의 거리가 같은 만큼 틀려서 원들이 한 점에서 만나지 않아요.

![시계 오차와 모르는 값 넷](s3_clock.png)

그래서 수신기는 위치 셋(동서·남북·높이)에 시계 오차 하나를 더해 모르는 값 넷을 한꺼번에 풀어요. 모르는 값이 넷이면 식도 넷, 곧 위성 넷이 필요해요([NOAA](https://oceanservice.noaa.gov/education/tutorial_geodesy/geo09_gps.html)).

GPS는 적어도 24개 위성을 여섯 궤도면에 나눠 띄워서 지구 거의 어디서든 위성 넷 이상이 보이게 해요([GPS.gov](https://www.gps.gov/systems/gps/space/)).

### 5-4. 개념 4: 상대성 이론만큼 미리 보정해요

위성 시계는 두 가지 까닭으로 땅 위 시계와 다르게 가요([Ohio State University](https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps)).

![하루 동안 위성 시계와 땅 위 시계의 차이](s4_relativity.png)

| 까닭 | 하루에 |
| --- | --- |
| 시속 약 14,000km로 빨리 달려서(특수 상대성 이론) | 약 7µs 느려져요 |
| 높은 곳이라 중력이 약해서(일반 상대성 이론) | 약 45µs 빨라져요 |
| 합치면 | 약 38µs 빨라져요 |

38µs는 38,000나노초예요. 빛은 1나노초에 약 30cm를 가니 38,000 × 0.3m ≈ 11km예요. 이 셈은 대략이에요. 출처는 고치지 않으면 위치 오차가 하루 약 10km씩 쌓인다고 설명해요(같은 출처).

그래서 GPS는 이 차이만큼 위성 시계를 미리 맞춰 둬요.

## 6. GPS의 장단점과 통신 비교표

### 6-1. 장단점

| | GPS |
| --- | --- |
| 장점 | 받기만 하면 되니 수신기가 몇 대든 함께 써요. 인터넷이나 전화 없이도 위치를 알아요. 위성이 지구 전체를 덮어 거의 어디서나 써요 |
| 단점 | 신호가 아주 약해서 건물 안·높은 건물 사이에서 막히고 튕겨요. 처음 켜면 위치까지 시간이 걸려요. 위성이 보내는 데이터 빠르기는 1초에 50비트로 아주 느려요 |
| 잘 맞는 곳 | 하늘이 트인 밖에서 위치·시각 알기: 지도, 드론, 자동차, 시계 맞추기 |

전파 주파수와 데이터 빠르기는 [Wikipedia: GPS signals](https://en.wikipedia.org/wiki/GPS_signals)를 참고했어요.

### 6-2. 통신 시리즈 비교표

| 통신 | 쓰는 선 | 동기·비동기 | 흔한 속도 | 거리 | 연결 수 | 잘 받았는지 확인 |
| --- | --- | --- | --- | --- | --- | --- |
| UART | TX·RX(+GND) | 비동기 | 9600~115200bps | TTL은 짧게<br>RS-232는<br>약 15m | 1:1 | 패리티(선택) |
| I2C | SDA·SCL(+GND) | 동기 | 100k·400kbit/s | 보드 안<br>약 2~3m | 7비트 주소로<br>보통 112개까지 | 바이트마다 ACK |
| GPS(위성 신호) | 선 없음<br>(전파 1575.42MHz) | 한 방향 방송 | 50bit/s | 약 20,200km | 받는 쪽은<br>몇 대든 | 30비트마다<br>패리티 6비트 |

- GPS는 위성에서 수신기로만 가는 한 방향 방송이라 대답(ACK)이 없어요. 대신 항법 메시지 한 단어(30비트)마다 패리티 6비트를 붙여 틀린 곳을 찾아요([Wikipedia: GPS signals](https://en.wikipedia.org/wiki/GPS_signals)).
- GPS 모듈과 아두이노 사이는 다시 UART예요(7장). 표의 GPS 줄은 위성에서 모듈까지의 구간이에요.
- SPI·CAN·블루투스·지그비 줄은 그 강좌에서 채워요.

## 7. 아두이노에서 GPS 모듈 읽기

GPS 모듈은 계산한 위치를 글자 문장으로 만들어 UART로 보내요. [UART](<../통신 110 UART/index.md>) 강좌에서 본 그대로 TX는 상대 RX로 엇갈려 이어요.

![아두이노와 GPS 모듈, 그리고 받은 문장](s5_arduino.png)

| 아두이노 우노 | GPS 모듈 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| 4번 핀(받기 RX) | TX |
| 3번 핀(보내기 TX) | RX |

NEO-6M 모듈은 처음에 9600bps로 문장을 보내요([Waveshare](https://www.waveshare.com/wiki/UART_GPS_NEO-6M-C)). 우노의 0·1번 핀은 컴퓨터와의 USB 통신에 쓰여요. 그래서 다른 핀을 UART처럼 쓰는 SoftwareSerial로 받아요.

```cpp
#include <SoftwareSerial.h>

SoftwareSerial gps(4, 3);   // 4번 = 받기(RX), 3번 = 보내기(TX)

void setup() {
  Serial.begin(9600);       // 컴퓨터(시리얼 모니터)
  gps.begin(9600);          // GPS 모듈
}

void loop() {
  if (gps.available()) {
    Serial.write(gps.read());   // 받은 글자를 그대로 보여 주기
  }
}
```

모듈은 NMEA라는 약속대로 문장을 보내요. 문장은 $로 시작해요. 칸은 쉼표로 나누고 * 뒤에 검사 값을 붙여요. 한 문장은 82글자를 넘지 않아요([Wikipedia: NMEA 0183](https://en.wikipedia.org/wiki/NMEA_0183)).

```text
$GPGGA,092750.000,5321.6802,N,00630.3372,W,1,8,1.03,61.7,M,55.2,M,,*76
```

| 칸 | 뜻 |
| --- | --- |
| GPGGA | GPS(GP)의 위치 문장(GGA) |
| 092750.000 | 세계 표준시 09시 27분 50초 |
| 5321.6802,N | 북위 53도 21.6802분 |
| 00630.3372,W | 서경 6도 30.3372분 |
| 8 | 위성 8개로 셈함 |
| 61.7,M | 높이 61.7m |
| *76 | 검사 값 |

예시 문장과 뜻은 Wikipedia NMEA 0183 문서의 예를 옮겼어요(같은 출처). 실내에서 켜면 위치 칸이 비어 있는 문장이 올 수 있어요. 창가나 밖에서 해 보세요.

## 8. 자주 헷갈리는 점

### 8-1. GPS는 인터넷이 있어야 되나요?

아니에요.

수신기는 위성 신호를 받기만 해서 인터넷이나 전화가 안 돼도 위치를 셈해요([Wikipedia: Global Positioning System](https://en.wikipedia.org/wiki/Global_Positioning_System)).

### 8-2. 그럼 휴대폰은 건물 안에서 어떻게 위치를 알아요?

휴대폰은 GPS 말고도 와이파이나 휴대폰 기지국 신호를 함께 써서 위치를 도와요(같은 출처, [FLIR](https://www.flir.com/de-de/support/instruments2/why-is-it-difficult-to-get-the-gps-position)). 그래서 GPS가 약한 곳에서도 대략적인 위치가 나와요.

## 9. 한 장 요약

> - GPS: 위성이 보내는 시각 신호를 받아 위치를 찾는 한 방향 방송 통신
> - 개념 1: 거리 = 걸린 시간 × 빛의 빠르기(약 20,200km ≈ 0.067초, 1/1,000초 틀리면 약 300km)
> - 개념 2: 위성마다 거리 공을 그리면 겹치는 곳이 내 위치
> - 개념 3: 위치 셋 + 수신기 시계 오차 = 모르는 값 넷 → 위성 넷
> - 개념 4: 위성 시계는 하루 약 38µs 빨라요(+45 − 7). 안 고치면 하루 약 10km
> - 모듈 → 아두이노는 UART(NMEA 문장, 9600bps)

## 10. 셀프 퀴즈

<b>Q1.</b> 수신기 시계가 1/10,000초 틀리면 거리는 약 몇 km 틀릴까요?

<details>
<summary>정답 보기</summary>

약 30km예요.

300,000km × 0.0001 = 30km예요.

</details>

<b>Q2.</b> 위성 셋만 보이면 위치를 정할 수 없는 까닭은 무엇일까요?

<details>
<summary>정답 보기</summary>

위치 셋에 수신기 시계 오차까지 모르는 값이 넷이라서요.

공간에서는 위성 셋으로 두 점까지만 좁혀져요. 넷째 위성으로 시계 오차까지 풀어요.

</details>

<b>Q3.</b> NMEA 문장의 「4807.038,N」은 북위 몇 도 몇 분일까요?

<details>
<summary>정답 보기</summary>

북위 48도 7.038분이에요.

앞 두 자리가 도, 나머지가 분이에요. 5321.6802,N이 53도 21.6802분인 것과 같은 방식이에요.

</details>

## 참고 자료

- [NOAA: Global Positioning System](https://oceanservice.noaa.gov/education/tutorial_geodesy/geo09_gps.html)
- [GPS.gov: Space Segment](https://www.gps.gov/systems/gps/space/)
- [Ohio State University(Pogge): GPS and Relativity](https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps)
- [Wikipedia: Global Positioning System](https://en.wikipedia.org/wiki/Global_Positioning_System)
- [Wikipedia: GPS signals](https://en.wikipedia.org/wiki/GPS_signals)
- [Wikipedia: NMEA 0183](https://en.wikipedia.org/wiki/NMEA_0183)
- [u-blox: NEO-6 Product Summary](https://4donline.ihs.com/images/VipMasterIC/IC/UBLO/UBLO-S-A0004896218/UBLO-S-A0004896218-1.pdf)
- [Waveshare: UART GPS NEO-6M](https://waveshare.com/wiki/UART_GPS_NEO-6M_(B))
- [PolyU IPNL: Why GPS fails between tall buildings](https://www.polyu.edu.hk/aae/ipn-lab/us/en/why-gps-fails-in-cities/)
- [FLIR: Why is it difficult to get the GPS position?](https://www.flir.com/de-de/support/instruments2/why-is-it-difficult-to-get-the-gps-position)

## 강좌 이동

- 이전 강좌: [I2C: 선 두 개에 여럿을 매달고 주소로 부르는 통신](<../통신 120 I2C/index.md>)
- 다음 강좌: 준비 중이에요.

<!--
title: "UART: 박자 선 없이 약속만으로 주고받는 통신"
field: 통신
order: 110
level: 기초
tags: [통신, UART, 시리얼, 비동기, 보레이트, 아두이노]
summary: "UART는 보내는 선과 받는 선을 엇갈려 잇고, 빠르기만 미리 약속해서 한 글자씩 시작 비트와 정지 비트로 감싸 보내는 비동기 직렬 통신이에요."
-->

# UART: 박자 선 없이 약속만으로 주고받는 통신

![UART: 박자 선 없이 약속만으로 주고받는 통신](cover.png)

<!-- 목차 -->

## 1. 먼저 한 줄로

UART는 보내는 선과 받는 선을 엇갈려 잇고, 빠르기만 미리 약속해서 한 글자씩 시작 비트와 정지 비트로 감싸 보내는 통신이에요.

통신 첫걸음에서 본 말로 하면 비동기 직렬 통신이에요.

아두이노의 `Serial`, 시리얼 모니터에 글자를 띄우는 그 기능이 UART예요.

GPS 모듈이나 블루투스 모듈을 아두이노에 붙일 때도 이 통신을 많이 써요.

선이 적고 규칙이 단순해서, 부품 통신을 처음 배울 때 가장 먼저 만나는 통신이에요.

이 강좌는 통신 시리즈의 두 번째 강좌예요.

<!-- 시리즈 목차 -->

1. [통신 첫걸음: 부품들은 어떻게 말을 주고받을까](<../통신 100 통신 첫걸음/index.md>)
2. **UART: 박자 선 없이 약속만으로 주고받는 통신** (지금 보는 글)
3. [I2C: 선 두 개에 여럿을 매달고 주소로 부르는 통신](<../통신 120 I2C/index.md>)
4. [GPS: 위성의 시계로 내 위치 찾기](<../통신 170 GPS/index.md>)

<!-- /시리즈 목차 -->

## 2. 예시로 먼저 감 잡기

### 2-1. 이름표대로 이었는데 아무 말도 안 와요

아두이노 두 개로 글자를 주고받아 보려고 해요.

두 보드 모두 TX라고 적힌 핀과 RX라고 적힌 핀이 있어요.

TX는 TX끼리, RX는 RX끼리, 이름표가 같은 핀끼리 이었어요.

보통이라면 같은 이름끼리 잇는 게 맞을 것 같아요.

그런데 한쪽에서 아무리 글자를 보내도 다른 쪽에는 아무것도 오지 않아요.

어디가 틀렸을까요?

![이름표가 같은 핀끼리 이었더니 아무것도 오지 않아요](ex1_txtx.png)

답은 5-1에서 풀어 볼게요.

### 2-2. 공유기 속에서 몰래 떠드는 UART

집에 있는 와이파이 공유기는 겉으로 보면 랜선 구멍과 불빛뿐이에요.

그런데 공유기 펌웨어를 고치는 개발자들이 뚜껑을 열어 보면, 기판 가장자리에 이름표도 없는 작은 구멍 네 개가 나란히 뚫려 있는 경우가 많아요([iFixit: Buffalo WZR-300HP 분해](https://www.ifixit.com/Teardown/Buffalo+WZR-300HP+Wireless+Router+Teardown/98767)).

보통이라면 쓰지 않는 빈 자리겠거니 하고 지나칠 구멍이에요.

그런데 이 구멍에 선을 대고 컴퓨터로 들어 보면, 공유기가 켜지는 동안 혼잣말을 줄줄 쏟아내요.

```
U-Boot 1.1.4 (Nov  3 2011 - 16:50:11)
DRAM:  32 MB
Flash: 4 MB
```

"메모리는 32MB, 저장 공간은 4MB야" 하고 자기 상태를 하나하나 읊는 거예요([OpenWrt 포럼: TP-Link MR11U 시리얼 로그](https://forum.archive.openwrt.org/viewtopic.php?pid=155882)).

이 네 구멍이 VCC, GND, TX, RX, 바로 UART예요([OpenWrt 개발 문서: Debugging](https://git.openwrt.org/openwrt/staging/chunkeey/plain/docs/debugging.tex?h=reboot)).

공유기 안의 칩에는 UART가 들어 있어서, 개발자가 고장을 찾을 수 있게 기판에 핀을 꺼내 둔 거예요([OpenWrt 개발 문서: Debugging](https://git.openwrt.org/openwrt/staging/chunkeey/plain/docs/debugging.tex?h=reboot)).

많은 공유기가 3.3V 전압, 115200bps, 8N1로 말해요([DD-WRT: Serial port pinouts](https://dd-wrt.com/wiki/index.php/Serial_port_pinouts)).

![공유기 기판의 이름 없는 구멍 네 개와, 켜질 때 쏟아지는 혼잣말](ex2_router.png)

그런데 구멍에는 이름표가 없어요.

넷 중에 어느 것이 공유기가 말하는 TX일까요?

답은 5-2에서 풀어 볼게요.

전자제품을 함부로 뜯으면 감전되거나 보증을 잃을 수 있으니 따라 하지는 마세요.

### 2-3. 오, 그래? 9600 보드의 「보드」는 사람 이름이에요

아두이노 시리얼 모니터 오른쪽 아래에는 「9600 baud」라고 적혀 있어요.

baud(보드)는 프랑스의 전신 기술자 에밀 보도(Baudot)의 이름에서 왔어요([UNB: The Baudot Code](https://www.ece.unb.ca/tervo/ee4253/baudot.shtml)).

보도는 1874년에 글자 하나를 다섯 개의 켜짐·꺼짐으로 나타내는 부호를 만들었어요([Wikipedia: Teleprinter](https://en.wikipedia.org/wiki/Teleprinter)).

모스 부호처럼 길고 짧은 신호가 아니라, 글자마다 똑같이 다섯 칸을 쓰는 방식이에요.

지금 UART가 글자마다 똑같이 8칸을 쓰는 것과 같은 생각이에요.

전압 단위 볼트가 볼타의 이름에서 왔듯, 통신의 빠르기 단위에도 사람 이름이 남은 거예요.

### 2-4. 세 가지에서 찾은 규칙

| 예시 | 일어난 일 | 알 수 있는 것 |
| --- | --- | --- |
| 이름표대로 잇기 | 같은 이름끼리 이었더니 아무것도 안 와요 | 보내는 선은 상대의 받는 선에 이어야 해요 |
| 공유기 속 구멍 | 이름 없는 구멍 네 개로 공유기가 혼잣말을 해요 | UART는 VCC·GND·TX·RX, 빠르기(115200)와 8N1을 맞춰야 들려요 |
| 보드는 사람 이름 | 보도의 5칸 부호에서 baud가 나왔어요 | 글자마다 칸 수와 빠르기를 정해 두는 생각은 오래됐어요 |

## 3. UART를 이해하는 네 가지 개념

UART는 네 가지 개념으로 나눠 보면 쉬워요.

![UART를 이해하는 네 가지 개념](c1_concepts.png)

| 개념 | 한 줄 설명 | 예시에서 |
| --- | --- | --- |
| 개념 1. 엇갈린 두 선 | 내 TX는 상대 RX로, 내 RX는 상대 TX로 잇고, GND도 함께 이어요. 한 쌍은 두 장치끼리만 써요 | 이름표대로 이으면 아무것도 안 와요 |
| 개념 2. 프레임 | 1로 쉬다가 시작 비트 0, 데이터 8비트(작은 자리부터), 정지 비트 1로 한 글자를 감싸요 | 공유기 TX는 쉬는 동안 1이라 켜질 때만 흔들려요 |
| 개념 3. 보레이트와 가운데 읽기 | 빠르기(bps)를 양쪽이 똑같이 약속하고, 받는 쪽은 비트마다 한가운데를 읽어요 | 공유기는 115200, 보도의 이름이 남은 baud |
| 개념 4. 전압 약속 | 보드끼리는 0V와 5V(또는 3.3V), 옛 컴퓨터 포트(RS-232)는 +와 − 전압을 거꾸로 써요 | 아두이노 핀에 RS-232를 바로 이으면 안 돼요 |

## 4. 네 개념으로 글자 A가 건너가는 순서

아두이노가 다른 보드에 글자 A 하나를 UART로 보낸다고 해 볼게요.

![네 컷으로 보는 UART로 A가 건너가는 순서](c2_comic.png)

1. 내 TX를 상대 RX에, GND끼리 이어요. 보내는 쪽 선은 1로 쉬고 있어요(개념 1, 개념 4).
2. 선을 0으로 내려 시작 비트를 보내요. 받는 쪽은 이 내려가는 순간에 시계를 맞춰요(개념 2, 개념 3).
3. A(65 = 01000001)를 작은 자리부터 1, 0, 0, 0, 0, 0, 1, 0 차례로 보내고, 정지 비트 1로 끝내요(개념 2).
4. 받는 쪽은 약속한 빠르기대로 비트마다 한가운데를 읽어, 거꾸로 모아 다시 A로 바꿔요(개념 3).

아래 5장에서는 네 개념을 하나씩 들여다볼게요.

## 5. 개념 하나씩 더 들여다보기

### 5-1. 개념 1: 엇갈린 두 선과 함께 잇는 GND

![TX는 상대 RX로, GND는 함께](s1_wiring.png)

TX는 보내는 선(Transmit), RX는 받는 선(Receive)이에요.

사람으로 치면 TX는 입, RX는 귀예요.

내 입은 상대 귀에 대야 말이 들리겠죠.

그래서 내 TX는 상대 RX로, 내 RX는 상대 TX로 엇갈려 이어야 해요([SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)).

2-1처럼 TX끼리 이으면 입과 입을 맞댄 셈이에요.

둘 다 말만 하고 아무도 듣지 않으니 아무것도 오지 않아요.

**GND도 꼭 함께 이어요**

UART는 선 하나의 전압이 높은지 낮은지로 1과 0을 읽어요.

"높다", "낮다"는 0V라는 기준이 있어야 정할 수 있어요.

두 보드의 GND를 이어야 두 보드가 같은 0V를 기준으로 삼아요([Arduino 언어 참조: Serial](https://docs.arduino.cc/language-reference/en/functions/communication/serial/raw/)).

그래서 UART를 이을 때 실제 선은 TX, RX, GND 세 가닥이에요.

**한 쌍은 두 장치끼리만**

UART 한 쌍은 두 장치가 쓰도록 만든 통신이에요.

두 장치가 같은 선에 동시에 보내면 신호가 부딪혀서, 잘해야 둘 다 못 보내요([SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)).

다만 보내는 쪽 하나에 받는 쪽 여럿을 이어 같은 말을 듣게 하는 건 괜찮아요.

입과 귀로 생각하면 쉬워요.

두 입이 한 귀에 동시에 말하면 말이 겹쳐서 알아들을 수 없어요.

하지만 한 입이 여러 귀에 말하는 건 모두 똑같이 잘 들려요.

센서 여러 개와 한꺼번에 이야기하고 싶다면 다음 강좌들의 I2C나 SPI가 더 잘 맞아요.

### 5-2. 개념 2: 한 글자를 감싸는 프레임

![UART 프레임: 시작 비트, 데이터 8비트(작은 자리부터), 정지 비트](s2_frame.png)

UART는 글자를 하나씩 상자에 담아 보내요.

이 상자를 프레임이라고 불러요.

1. **쉬는 상태**: 아무것도 안 보낼 때 선은 1, 높은 전압이에요.
2. **시작 비트**: 선을 0으로 한 비트 동안 내려요. "지금부터 보낸다"는 신호예요.
3. **데이터 비트**: 보통 8비트를 작은 자리(맨 오른쪽 비트)부터 보내요([SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)).
4. **패리티 비트**: 넣어도 되고 빼도 돼요. 요즘은 잘 안 써요.
5. **정지 비트**: 선을 1로 한 비트 이상 올려 끝을 알려요. 그리고 다시 쉬는 상태로 돌아가요.

A는 65이고 01000001이에요.

작은 자리부터 보내니까 선에는 1, 0, 0, 0, 0, 0, 1, 0 순서로 나가요.

받는 쪽은 받은 순서를 거꾸로 모아 01000001, 다시 A로 되돌려요.

**쉬는 선은 왜 1일까**

꺼 두면 전기도 덜 들 텐데, UART 선은 쉬는 동안 켜져 있어요.

전신 시대에 선을 늘 켜 두어 선과 기계가 망가지지 않았다는 것을 보여 주던 흔적이에요([Wikipedia: UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)).

통신 첫걸음의 봉수대가 아무 일 없는 날에도 불 하나를 올린 것과 같은 생각이에요.

**2-2의 답: 공유기의 TX는 켜질 때 흔들려요**

이름표 없는 네 구멍 중 GND는 전압이 늘 0V예요.

TX는 쉬는 동안 1, 즉 3.3V로 가만히 있다가, 공유기가 켜지면서 혼잣말을 시작하면 0과 1을 오가며 전압이 출렁여요.

그래서 전원을 켜는 순간 전압계 숫자가 흔들리는 구멍이 TX예요([elttam: Gaining console access to the WAG54G](https://www.elttam.com/blog/gaining-console-access-to-the-wag54g-home-router)).

그 TX에 내 RX를 대고, GND끼리 잇고, 빠르기를 115200으로 맞추면 공유기의 혼잣말이 들려요.

**오, 그래? 정지 비트가 1.5개였던 시절**

1920년대에 널리 쓴 기계식 텔레타이프(전신 타자기)는 시작 신호에 맞춰 기계가 돌기 시작하고, 정지 신호 동안 제자리에 멈춰 다음 글자를 기다렸어요([IEEE TechNav: Teleprinting](https://technav.ieee.org/topic/teleprinting/)).

그래서 보도의 5비트 부호를 쓰던 기계식 텔레타이프는 정지 신호를 비트 1.5개 길이로 길게 두었어요([Wikipedia: Asynchronous serial communication](https://en.wikipedia.org/wiki/Asynchronous_serial_communication)).

기계가 멈출 시간을 벌어 준 거예요.

![쉬는 선은 1, 텔레타이프의 1.5비트 정지 신호](ex3_idle.png)

**8N1이라는 이름**

가장 흔한 설정은 데이터 8비트(8), 패리티 없음(N), 정지 비트 1개(1)라서 줄여서 8N1이라고 불러요([SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)).

8N1로 보내면 글자 하나에 선 위로는 10비트가 지나가요.

데이터 8비트를 보내려고 시작 1비트와 정지 1비트를 덤으로 보내는 거예요.

**숫자 비교 하나**

9600bps로 보내면 1초에 10비트짜리 글자 960개가 지나가요.

빠르기를 두 배인 19200bps로 올리면 1초에 960개의 두 배인 1920개가 돼요.

덤 비트 2개는 늘 따라가니까, 선 위 비트 중 진짜 데이터는 10개 중 8개, 80%예요.

**패리티 비트는 무엇을 잡아낼까**

짝수 패리티라면 데이터와 패리티 비트를 합친 1의 개수가 짝수가 되게 패리티 비트를 정해요([Wikipedia: Parity bit](https://en.wikipedia.org/wiki/Parity_bit)).

받은 1의 개수가 홀수면 오는 길에 비트 하나가 뒤집혔다는 걸 알아요.

그런데 비트 두 개가 함께 뒤집히면 1의 개수가 다시 짝수가 되어 알아채지 못해요.

패리티는 틀렸다는 걸 알려 줄 뿐, 고쳐 주지는 못해요([Wikipedia: Parity bit](https://en.wikipedia.org/wiki/Parity_bit)).

**직접 해 보기: 65를 보냈는데 A가 찍혀요**

아두이노에 아래 코드를 올리고 시리얼 모니터를 9600으로 열어 보세요.

```cpp
void setup() {
  Serial.begin(9600);
  Serial.print(65);    // 첫 줄
  Serial.println();
  Serial.write(65);    // 둘째 줄
}

void loop() {
}
```

둘 다 65를 보냈는데 첫 줄에는 `65`, 둘째 줄에는 `A`가 찍혀요.

![print(65)는 65, write(65)는 A로 보여요](ex2_write_print.png)

UART가 하는 일은 0부터 255까지 숫자 하나(1바이트)를 상대에게 옮기는 것까지예요.

그 숫자가 글자인지, 센서 값인지는 양쪽이 따로 약속해야 해요.

`Serial.write(65)`는 숫자 65를 바이트 하나로 그대로 보내요([Arduino: Serial.write](https://arduino.cc/en/Serial/Write)).

시리얼 모니터는 받은 바이트를 아스키 표의 글자로 보여 주니까 65번 글자 A가 찍혀요.

`Serial.print(65)`는 사람이 읽기 좋게 숫자를 자리마다 글자로 바꿔 보내요([Arduino 언어 참조: Serial.print](https://docs.arduino.cc/language-reference/en/functions/communication/serial/print/raw/)).

글자 '6'(아스키 54)과 글자 '5'(아스키 53), 바이트 두 개가 나가서 모니터에 `65`가 찍혀요.

같은 65라도 바이트 하나로 보내느냐, 글자 두 개로 보내느냐가 달랐던 거예요.

### 5-3. 개념 3: 보레이트와 가운데 읽기

![받는 쪽은 비트마다 한가운데를 읽어요, 빠르기가 어긋나면 점점 밀려요](s3_sampling.png)

UART에는 박자 선이 없어요.

그래서 양쪽이 1초에 몇 비트를 보낼지, 보레이트를 똑같이 약속해 둬요.

흔히 쓰는 값은 9600bps이고, 1200, 2400, 4800, 19200, 38400, 57600, 115200도 많이 써요([SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)).

**받는 쪽은 언제 읽을까**

받는 쪽은 선이 1에서 0으로 내려가는 순간, 즉 시작 비트가 시작되는 순간을 기다려요.

그 순간부터 시계를 재서, 비트마다 한가운데에서 선을 읽어요.

비트의 가장자리는 0과 1이 바뀌는 곳이라 흔들리기 쉬우니, 가장 안정된 가운데를 고르는 거예요.

UART 칩은 이걸 위해 보레이트보다 보통 8배나 16배 빠른 시계로 선을 살펴요([Wikipedia: UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)).

**빠르기는 얼마나 틀려도 될까**

양쪽 시계가 완전히 똑같기는 어려워요.

받는 쪽 시계가 조금 빠르거나 느리면, 비트를 하나 읽을 때마다 읽는 자리가 조금씩 밀려요.

시작 비트에서 맞춘 시계는 정지 비트까지 10비트 동안 버텨야 해요.

10번째 비트에서 반 비트 넘게 밀리면 옆 비트를 읽어 버리니까, 대략 반 비트 ÷ 10비트 = 5% 안쪽이어야 해요.

실제로 마이크로칩의 데이터시트도 데이터 8비트일 때 받는 쪽과 보내는 쪽 빠르기 차이의 한계를 약 ±4.5%로 적고, 받는 쪽은 ±2% 안쪽으로 맞추라고 권해요([Microchip: USART Error Tolerance](https://onlinedocs.microchip.com/oxy/GUID-C431CD9B-65A0-4015-871C-58A444612066-en-US-3/GUID-3FD21524-1116-412C-8139-B7FBEA62950A.html)).

통신 첫걸음에서 9600으로 보내고 115200으로 받았을 때는 빠르기가 12배나 달랐어요.

몇 % 수준이 아니라서 글자가 몽땅 깨진 거예요.

글자 하나마다 시작 비트에서 시계를 다시 맞추니까, 오차가 다음 글자로 쌓이지 않아요. 박자 선 없이도 UART가 버티는 까닭이에요.

### 5-4. 개념 4: 전압 약속, TTL과 RS-232

![보드끼리 쓰는 TTL 전압과 옛 컴퓨터 포트의 RS-232 전압](s4_levels.png)

UART 칩은 1과 0을 어떤 순서로 보낼지 정해요.

선에 실제로 몇 V를 걸지는 UART 바깥의 회로가 정해요([Wikipedia: UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)).

흔히 만나는 전압 약속은 두 가지예요.

**TTL 수준: 보드끼리**

마이크로컨트롤러의 전원 범위를 그대로 써요.

0V는 0, 3.3V나 5V는 1이에요([SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)).

아두이노 우노의 0번·1번 핀이 5V TTL UART예요([Arduino: UNO Rev3](https://docs.arduino.cc/retired/boards/arduino-uno-rev3-with-long-pins)).

**RS-232: 옛 컴퓨터의 시리얼 포트**

옛 컴퓨터 뒤에 있던 9핀·25핀 시리얼 포트의 전압 약속이에요.

받는 쪽은 −3V에서 −15V를 1로, +3V에서 +15V를 0으로 읽어요([TI: RS-232 basics](https://ti.com/lit/SLLA607)).

1이 마이너스 전압이라서 TTL과 거꾸로예요.

전압 폭이 커서 TTL보다 멀리 보낼 수 있고, 19.2kbps에서 약 15m(50피트)까지 보내도록 정해 두었어요([Analog Devices: Fundamentals of RS-232](https://www.analog.com/en/resources/technical-articles/fundamentals-of-rs232-serial-communications.html)).

**바로 이으면 안 돼요**

아두이노의 TX·RX 핀에 RS-232 포트를 바로 이으면 안 돼요.

RS-232는 ±12V 정도로 움직여서 아두이노 보드가 망가질 수 있어요([Arduino 언어 참조: Serial](https://docs.arduino.cc/language-reference/en/functions/communication/serial/raw/)).

TTL과 RS-232를 이을 때는 전압을 바꿔 주는 변환 칩을 사이에 둬요([SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)).

## 6. UART의 장단점과 통신 비교표

### 6-1. 장단점

| | UART |
| --- | --- |
| 장점 | 선이 적어요(TX·RX와 GND). 박자 선 없이 빠르기만 맞추면 돼요. 보내기와 받기가 선이 따로라 동시에 주고받아요(전이중). 거의 모든 마이크로컨트롤러에 들어 있어요 |
| 단점 | 한 쌍은 두 장치끼리만 써요. 양쪽 빠르기가 어긋나면 깨져요. 글자마다 시작·정지 비트를 덤으로 보내요. 패리티 말고는 잘 받았는지 확인하는 장치가 없어요 |
| 잘 맞는 곳 | 보드와 컴퓨터, 보드와 모듈(GPS·블루투스) 1:1 연결, 디버깅 메시지 |

### 6-2. 통신 시리즈 비교표

통신 첫걸음에서 시작한 공통 비교표에 UART 줄을 채웠어요.

다음 강좌마다 한 줄씩 채워서 나란히 비교할게요.

| 통신 | 쓰는 선 | 동기·비동기 | 흔한 속도 | 거리 | 연결 수 | 잘 받았는지 확인 |
| --- | --- | --- | --- | --- | --- | --- |
| UART | TX·RX(+GND) | 비동기 | 9600~115200bps | TTL은 짧게<br>RS-232는<br>약 15m | 1:1 | 패리티(선택) |
| I2C | SDA·SCL | 동기 | 다음 강좌 | 다음 강좌 | 다음 강좌 | 다음 강좌 |
| SPI | 박자 선, 데이터 선 2개<br>고르는 선 | 동기 | 강좌에서 | 강좌에서 | 강좌에서 | 강좌에서 |
| CAN | CAN_H·CAN_L | 박자 선 없음 | 강좌에서 | 강좌에서 | 강좌에서 | 강좌에서 |

- UART 흔한 속도는 마이크로컨트롤러에서 115200을 넘는 경우가 드물다는 설명에 맞춰 적었어요([SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)).
- TTL 수준의 거리는 정해진 값이 없어요. 전압이 낮아 긴 선에서 손실에 약하다는 점만 기억해 두세요([SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)).

## 7. 아두이노에서 보는 UART

![아두이노 우노의 UART: 0번·1번 핀과 USB 변환 칩](s5_arduino.png)

아두이노 우노에는 UART가 하나 있고, 0번 핀이 RX, 1번 핀이 TX예요([Arduino 언어 참조: Serial](https://docs.arduino.cc/language-reference/en/functions/communication/serial/raw/)).

USB 선으로 컴퓨터와 이야기할 때도 이 UART를 써요.

보드 위의 작은 칩 ATmega16U2가 0번·1번 핀의 UART 신호를 USB로 바꿔 컴퓨터에 전해 줘요([Arduino: UNO Rev3](https://docs.arduino.cc/retired/boards/arduino-uno-rev3-with-long-pins)).

그래서 0번·1번 핀에 다른 부품을 꽂으면 컴퓨터와의 통신이나 업로드가 방해받을 수 있어요([Arduino 언어 참조: Serial](https://docs.arduino.cc/language-reference/en/functions/communication/serial/raw/)).

UART가 더 필요하면 메가 2560처럼 UART가 네 개인 보드를 쓰거나(Serial, Serial1, Serial2, Serial3), 다른 디지털 핀으로 UART를 흉내 내는 SoftwareSerial 라이브러리를 써요([Arduino 언어 참조: Serial](https://docs.arduino.cc/language-reference/en/functions/communication/serial/raw/), [Arduino: UNO Rev3](https://docs.arduino.cc/retired/boards/arduino-uno-rev3-with-long-pins)).

**다른 보드와 이을 때 세 가지**

1. 내 TX는 상대 RX로, 내 RX는 상대 TX로 엇갈려 이어요.
2. GND끼리 꼭 이어요.
3. 양쪽 `Serial.begin()` 숫자를 똑같이 맞춰요.

## 8. 자주 헷갈리는 점

### 8-1. UART와 RS-232는 같은 건가요?

달라요.

UART는 1과 0을 프레임에 담아 어떤 순서와 빠르기로 보낼지 정하는 쪽이에요.

RS-232는 그 1과 0을 선 위에서 몇 V로 나타낼지 정한 전압 약속이에요.

같은 UART 프레임을 TTL 전압으로도, RS-232 전압으로도 보낼 수 있어요(5-4).

### 8-2. USB로 꽂았는데 이것도 UART인가요?

컴퓨터와 보드 사이 선은 USB예요.

보드 안에서 USB 변환 칩이 그 신호를 UART로 바꿔 ATmega328P에 전해 줘요(7장).

그래서 아두이노 코드에서는 UART를 쓰는 `Serial`로 컴퓨터와 이야기해요.

### 8-3. 처음 만든 UART는 칩 하나였나요?

아니에요.

DEC의 고든 벨이 PDP-1 컴퓨터용으로 처음 설계한 UART는 회로 기판 한 장을 통째로 차지했어요([Wikipedia: UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)).

칩 하나로 된 UART는 1971년 무렵 웨스턴디지털이 내놓은 WD1402A가 처음 널리 쓰였어요([Wikipedia: UART](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)).

지금은 아두이노의 ATmega328P처럼 작은 마이크로컨트롤러 안에 UART가 기본으로 들어 있어요.

## 9. 한 장 요약

> UART: 박자 선 없이 빠르기만 약속하고, 한 글자씩 프레임에 담아 보내는 비동기 직렬 통신
>
> - 개념 1 엇갈린 두 선: 내 TX → 상대 RX, 내 RX ← 상대 TX, GND 함께, 한 쌍은 1:1
> - 개념 2 프레임: 쉬는 1 → 시작 비트 0 → 데이터 8비트(작은 자리부터) → 정지 비트 1, 흔한 설정 8N1(글자당 10비트)
> - 개념 3 보레이트와 가운데 읽기: 시작 비트에서 시계를 맞추고 비트 한가운데를 읽기, 빠르기 차이는 몇 % 안쪽
> - 개념 4 전압 약속: TTL(0V와 5V·3.3V) / RS-232(± 전압, 거꾸로), 바로 잇지 않기
> - 아두이노 우노: 0번 RX, 1번 TX, USB 변환 칩, `write`는 바이트 그대로 `print`는 글자로

## 10. 셀프 퀴즈

<b>Q1.</b> 아두이노 A의 TX 핀은 아두이노 B의 어느 핀에 이어야 할까요?

<details>
<summary>정답 보기</summary>

B의 RX 핀이에요.

A가 말하는 입(TX)을 B가 듣는 귀(RX)에 대야 해요.

GND끼리도 함께 이어요.

</details>

<b>Q2.</b> 8N1, 19200bps로 보내면 1초에 글자를 몇 개 보낼 수 있을까요?

<details>
<summary>정답 보기</summary>

1920개예요.

8N1은 글자 하나에 시작 1비트, 데이터 8비트, 정지 1비트로 10비트라서 19200 ÷ 10 = 1920이에요.

</details>

<b>Q3.</b> `Serial.write(66)`을 보내면 시리얼 모니터에 무엇이 찍힐까요?

<details>
<summary>정답 보기</summary>

B가 찍혀요.

`write`는 66을 바이트 하나로 그대로 보내고, 시리얼 모니터는 아스키 표에서 66번 글자인 B로 보여 줘요.

`Serial.print(66)`이었다면 글자 '6' 두 개가 나가서 `66`이 찍혀요.

</details>

## 참고 자료

- [OpenWrt 개발 문서: Debugging](https://git.openwrt.org/openwrt/staging/chunkeey/plain/docs/debugging.tex?h=reboot)
- [iFixit: Buffalo WZR-300HP 분해](https://www.ifixit.com/Teardown/Buffalo+WZR-300HP+Wireless+Router+Teardown/98767)
- [OpenWrt 포럼: TP-Link MR11U 시리얼 로그](https://forum.archive.openwrt.org/viewtopic.php?pid=155882)
- [elttam: Gaining console access to the WAG54G](https://www.elttam.com/blog/gaining-console-access-to-the-wag54g-home-router)
- [DD-WRT: Serial port pinouts](https://dd-wrt.com/wiki/index.php/Serial_port_pinouts)
- [UNB: The Baudot Code](https://www.ece.unb.ca/tervo/ee4253/baudot.shtml)
- [Wikipedia: Teleprinter](https://en.wikipedia.org/wiki/Teleprinter)
- [Wikipedia: Universal asynchronous receiver-transmitter](https://en.wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
- [Wikipedia: Asynchronous serial communication](https://en.wikipedia.org/wiki/Asynchronous_serial_communication)
- [IEEE TechNav: Teleprinting](https://technav.ieee.org/topic/teleprinting/)
- [Wikipedia: Parity bit](https://en.wikipedia.org/wiki/Parity_bit)
- [SparkFun: Serial Communication](https://learn.sparkfun.com/tutorials/serial-communication/all)
- [Microchip: USART Error Tolerance](https://onlinedocs.microchip.com/oxy/GUID-C431CD9B-65A0-4015-871C-58A444612066-en-US-3/GUID-3FD21524-1116-412C-8139-B7FBEA62950A.html)
- [TI: RS-232, RS-422, RS-485 basics (SLLA607)](https://ti.com/lit/SLLA607)
- [Analog Devices: Fundamentals of RS-232 Serial Communications](https://www.analog.com/en/resources/technical-articles/fundamentals-of-rs232-serial-communications.html)
- [Arduino 언어 참조: Serial](https://docs.arduino.cc/language-reference/en/functions/communication/serial/raw/)
- [Arduino 언어 참조: Serial.print](https://docs.arduino.cc/language-reference/en/functions/communication/serial/print/raw/)
- [Arduino: Serial.write](https://arduino.cc/en/Serial/Write)
- [Arduino: UNO Rev3](https://docs.arduino.cc/retired/boards/arduino-uno-rev3-with-long-pins)

## 강좌 이동

- 이전 강좌: [통신 첫걸음: 부품들은 어떻게 말을 주고받을까](<../통신 100 통신 첫걸음/index.md>)
- 다음 강좌: [I2C: 선 두 개에 여럿을 매달고 주소로 부르는 통신](<../통신 120 I2C/index.md>)

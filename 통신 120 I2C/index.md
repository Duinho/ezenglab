<!--
title: "I2C: 선 두 개에 여럿을 매달고 주소로 부르는 통신"
field: 통신
order: 120
level: 기초
tags: [통신, I2C, 동기, 주소, 풀업 저항, 아두이노]
summary: "I2C는 데이터 선 SDA와 박자 선 SCL 두 가닥에 부품 여럿을 나란히 매달고, 컨트롤러가 주소로 한 부품씩 불러 주고받는 동기 직렬 통신이에요."
-->

# I2C: 선 두 개에 여럿을 매달고 주소로 부르는 통신

![I2C: 선 두 개에 여럿을 매달고 주소로 부르는 통신](cover.png)

<!-- 목차 -->

## 1. 먼저 한 줄로

I2C는 데이터 선 SDA와 박자 선 SCL 두 가닥에 부품 여럿을 나란히 매달고, 컨트롤러가 주소로 한 부품씩 불러 주고받는 동기 직렬 통신이에요.

이름은 Inter-IC, 칩과 칩 사이라는 뜻이에요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

「아이 스퀘어 시」 또는 「아이 투 시」라고 읽어요([Wikipedia: I²C](https://en.wikipedia.org/wiki/I%C2%B2C)).

아두이노에 화면, 온도 센서, 시계 칩을 함께 붙여도 핀 두 개로 모두와 이야기할 수 있는 건 이 통신 덕분이에요.

UART는 두 장치가 일대일로 말했어요.

I2C는 한 쌍의 선에 여럿이 모여 있고, 부르는 쪽이 이름 대신 주소를 불러요.

이 강좌는 통신 시리즈의 세 번째 강좌예요.

<!-- 시리즈 목차 -->

1. [통신 첫걸음: 부품들은 어떻게 말을 주고받을까](<../통신 100 통신 첫걸음/index.md>)
2. [UART: 박자 선 없이 약속만으로 주고받는 통신](<../통신 110 UART/index.md>)
3. **I2C: 선 두 개에 여럿을 매달고 주소로 부르는 통신** (지금 보는 글)
4. [GPS: 위성의 시계로 내 위치 찾기](<../통신 170 GPS/index.md>)

<!-- /시리즈 목차 -->

## 2. 예시로 먼저 감 잡기

### 2-1. 똑같은 센서 두 개를 꽂았더니 하나만 보여요

방 안과 창밖의 온도를 함께 재고 싶어서, 온도·습도·기압 센서 BME280 모듈 두 개를 아두이노에 꽂았어요.

I2C는 선 두 가닥에 여럿을 매달 수 있다고 했으니, 두 모듈의 SDA끼리, SCL끼리 나란히 이었어요.

보통이라면 센서 두 개가 보여야 해요.

그런데 I2C에 누가 붙어 있는지 찾아 주는 프로그램을 돌려 보면 `0x77` 한 줄만 찍혀요.

값을 읽어 보면 방 온도도 창밖 온도도 아닌 엉뚱한 숫자가 나와요.

센서 두 개는 어디로 갔을까요?

![똑같은 센서 두 개를 이었는데 0x77 하나만 보여요](ex1_twin.png)

답은 5-2에서 풀어 볼게요.

### 2-2. 모니터 케이블 속에서 대답하는 칩 다섯 개

컴퓨터에 모니터를 꽂으면 화면 해상도가 저절로 맞춰져요.

컴퓨터는 모니터 이름과 알맞은 해상도를 어떻게 알았을까요?

엔지니어 켄 셔리프는 이게 궁금해서 VGA 모니터 케이블을 반으로 잘랐어요([Ken Shirriff: Reading a VGA monitor's configuration data with I2C](https://www.righto.com/2018/03/reading-vga-monitors-configuration-data.html)).

케이블 속 가닥 중 12번 핀(SDA), 15번 핀(SCL), 그라운드, 이렇게 세 가닥만 작은 리눅스 보드에 이었어요.

화면 신호 선은 하나도 건드리지 않았어요.

그리고 이 두 가닥에 누가 있는지 차례로 불러 봤더니, 다섯 개의 주소가 대답했어요.

```
0x30  0x37  0x4a  0x4b  0x50
```

그중 `0x50`에게 내용을 달라고 하자 128바이트가 돌아왔어요.

풀어 보니 「ASUS가 2008년 18번째 주에 만든 VE228, 화면 크기 48×27cm, 가장 좋은 해상도 1920×1080」이 적혀 있었어요.

모니터가 자기소개서를 칩 안에 넣어 두고, 컴퓨터가 I2C로 불러서 읽어 가는 거예요.

이 자기소개서를 EDID라고 부르고, VGA·DVI·HDMI 케이블에 이 두 가닥이 들어 있어요([Wikipedia: Display Data Channel](https://en.wikipedia.org/wiki/Display_Data_Channel)).

다섯 개 중 `0x37`은 DDC/CI라는 곳이에요([Ken Shirriff](https://www.righto.com/2018/03/reading-vga-monitors-configuration-data.html)).

DDC/CI는 컴퓨터가 모니터에 밝기 같은 설정을 바꾸라고 명령을 보내는 길이에요.

모니터 밝기를 컴퓨터 프로그램으로 조절하는 것도 이 두 가닥으로 하는 일이에요([Wikipedia: Display Data Channel](https://en.wikipedia.org/wiki/Display_Data_Channel)).

![모니터 케이블 세 가닥에 보드를 대고 부르니 칩 다섯 개가 대답했어요](ex2_monitor.png)

그런데 선은 두 가닥뿐이에요.

다섯 칩은 서로 말이 부딪히지 않게 어떻게 대답할까요?

답은 5-2와 5-3에서 풀어 볼게요.

모니터 케이블을 자르거나 보드를 함부로 이으면 장비가 망가질 수 있으니 따라 하지는 마세요.

### 2-3. 오, 그래? 두 선이 처음 들어간 상품은 CD 플레이어예요

I2C는 1979년 무렵 네덜란드 필립스의 연구소에서 아드 묄란츠와 헤르만 스휘터가 만들기 시작했어요([Bits&Chips: 45 years after the I²C patent](https://bits-chips.com/article/45-years-after-the-i%C2%B2c-patent-the-story-behind-the-two-wires/)).

그 무렵 칩들은 저마다 다른 방식으로 통신해서, 칩 하나를 더 붙일 때마다 새 방식을 맞춰야 했어요.

두 사람의 목표는 핀을 적게 쓰고, 덧붙일 부품이 적고, 무엇보다 값이 싼 방법이었어요.

그래서 고른 답이 데이터 선 하나와 박자 선 하나, 두 가닥이었어요.

이 두 선이 처음 들어간 상품은 필립스가 만든 첫 CD 플레이어였어요([Bits&Chips: 45 years after the I²C patent](https://bits-chips.com/article/45-years-after-the-i%C2%B2c-patent-the-story-behind-the-two-wires/)).

40년 넘게 지난 지금도 아두이노의 센서와 모니터 케이블이 같은 두 가닥으로 이야기해요.

### 2-4. 세 가지에서 찾은 규칙

| 예시 | 일어난 일 | 알 수 있는 것 |
| --- | --- | --- |
| 똑같은 센서 두 개 | `0x77` 하나만 보이고 값이 엉뚱해요 | 한 선에 매단 부품은 주소가 저마다 달라야 해요 |
| 모니터 케이블 | 두 가닥에서 칩 다섯 개가 주소로 대답해요 | 두 선에 여럿을 매달고, 부르는 쪽이 주소로 골라요 |
| 첫 CD 플레이어 | 핀 적고 값싼 방법으로 두 선을 골랐어요 | 데이터 선과 박자 선, 두 가닥이면 충분해요 |

## 3. I2C를 이해하는 네 가지 개념

I2C는 네 가지 개념으로 나눠 보면 쉬워요.

![I2C를 이해하는 네 가지 개념](c1_concepts.png)

| 개념 | 한 줄 설명 | 예시에서 |
| --- | --- | --- |
| 개념 1. 두 선과 풀업 저항 | SDA·SCL 두 가닥에 여럿이 매달려요. 누구나 선을 0으로 끌어내릴 수만 있고, 1로 올리는 건 풀업 저항이 해요 | 모니터 케이블 두 가닥에 칩 다섯 개 |
| 개념 2. 주소와 읽기·쓰기 비트 | 7비트 주소로 한 부품을 부르고, 이어서 1비트로 읽을지 쓸지 알려요 | 같은 주소 0x77이 둘이면 엉켜요 |
| 개념 3. 시작·정지와 대답(ACK) | 박자 선이 1일 때 데이터 선을 내리면 시작, 올리면 정지예요. 8비트마다 받는 쪽이 9번째 칸에서 "네"라고 대답해요 | 주소를 부르면 있는 칩만 "네" |
| 개념 4. 박자는 컨트롤러가 | 컨트롤러가 박자 선을 흔들어서 빠르기를 미리 약속하지 않아도 돼요 | UART와 달리 빠르기를 맞출 필요가 없어요 |

## 4. 네 개념으로 센서 값을 읽는 순서

아두이노가 주소 `0x77`인 센서에게서 값 한 바이트를 읽는다고 해 볼게요.

![네 컷으로 보는 I2C로 센서 값을 읽는 순서](c2_comic.png)

1. 아두이노가 박자 선 SCL을 1로 둔 채 데이터 선 SDA를 0으로 내려요. "지금부터 부른다"는 시작 신호예요(개념 1, 개념 3).
2. 아두이노가 박자를 치면서 주소 1110111(0x77)과 읽기 비트 1을 보내요. 9번째 박자에 센서가 SDA를 0으로 끌어내려 "네"라고 대답해요(개념 2, 개념 3).
3. 이번에는 센서가 값 8비트를 SDA에 올리고, 아두이노가 박자를 치며 한 비트씩 읽어요(개념 4).
4. 아두이노가 SCL을 1로 둔 채 SDA를 1로 올려 정지 신호를 보내요. 두 선은 풀업 저항 덕분에 1로 쉬어요(개념 1, 개념 3).

실제 센서는 보통 「몇 번 칸을 읽을지」 먼저 써서 보낸 다음, 다시 시작 신호를 보내고 읽어요(5-3).

아래 5장에서는 네 개념을 하나씩 들여다볼게요.

## 5. 개념 하나씩 더 들여다보기

### 5-1. 개념 1: 두 선과 풀업 저항

![누구나 줄을 당겨 0으로 내리고, 손을 놓으면 풀업 저항이 1로 올려요](s1_pullup.png)

I2C의 선은 두 가닥이에요.

SDA(Serial Data)는 데이터 선, SCL(Serial Clock)은 박자 선이에요.

여기에 GND를 함께 이어 같은 0V를 기준으로 삼는 건 UART와 같아요.

부품을 더 붙일 때는 그 부품의 SDA를 SDA 줄에, SCL을 SCL 줄에 나란히 매달면 돼요.

**여럿이 매달려도 부딪히지 않는 이유**

UART의 TX는 1을 보낼 때 선을 직접 높은 전압으로 밀어 올렸어요.

그래서 두 입이 한 선에 동시에 말하면 한쪽은 밀어 올리고 한쪽은 끌어내리며 부딪혔어요.

I2C의 부품은 선을 밀어 올리지 못하고, 0으로 끌어내리기만 할 수 있어요([SparkFun: I2C](https://learn.sparkfun.com/tutorials/i2c/all)).

이런 출력을 오픈 드레인이라고 불러요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

선을 1로 올리는 일은 선마다 하나씩 단 풀업 저항이 맡아요.

버스 천장에 매달린 하차벨 줄을 떠올려 보세요.

승객 누구나 줄을 당겨 내릴 수 있지만, 줄을 위로 밀어 올리는 사람은 없어요.

손을 놓으면 용수철이 줄을 다시 올려요.

I2C 선에서 이 용수철이 풀업 저항이에요.

아무도 당기지 않으면 선은 1, 한 명이라도 당기면 0이에요.

끌어내리는 쪽과 올리는 저항만 있으니, 여럿이 같은 선에 매달려도 망가질 만큼 부딪히는 일이 없어요.

**풀업 저항은 얼마짜리를 달까**

처음에는 4.7kΩ으로 시작하고, 필요하면 더 작은 값으로 바꿔 보라고 해요([SparkFun: I2C](https://learn.sparkfun.com/tutorials/i2c/all)).

옴의 법칙으로 보면 5V 선을 0으로 끌어내린 동안 저항에는 5V ÷ 4.7kΩ ≈ 1.1mA가 흘러요.

저항을 절반으로 줄이면 전류는 두 배, 약 2.1mA가 돼요.

대신 손을 놓았을 때 선이 1로 더 빨리 올라와요.

선이 1로 올라가는 속도는 풀업 저항과 선에 쌓이는 전기(전기 용량)가 함께 정하거든요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

켄 셔리프가 모니터 케이블 신호를 재 보니 실제로 선이 1로 천천히 비스듬히 올라가는 모양이 보였어요([Ken Shirriff](https://www.righto.com/2018/03/reading-vga-monitors-configuration-data.html)).

빠르게 주고받거나 선이 길면 풀업 저항을 작게 하는 이유예요.

### 5-2. 개념 2: 주소와 읽기·쓰기 비트

![7비트 주소 뒤에 읽기·쓰기 비트 하나, 주소 이름표가 같으면 둘이 함께 대답해요](s2_address.png)

교실에서 출석을 부르는 장면을 떠올려 보세요.

선생님이 번호를 부르면 그 번호 학생만 "네" 하고 대답해요.

I2C에서 선생님은 컨트롤러, 학생은 타깃이에요.

예전에는 마스터와 슬레이브라고 불렀는데, 2021년 10월에 나온 I2C 명세서 7판부터 컨트롤러와 타깃으로 이름을 바꿨어요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

**주소는 7비트**

부품마다 7비트 주소가 있어서 0부터 127까지 128가지 번호를 쓸 수 있어요.

그중 앞 8개(0000 XXX)와 뒤 8개(1111 XXX)는 특별한 일에 쓰려고 남겨 두었어요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

그래서 보통 부품이 쓰는 주소는 남은 112개, `0x08`부터 `0x77`까지예요([Wikipedia: I²C](https://en.wikipedia.org/wiki/I%C2%B2C)).

주소는 부품을 만든 회사가 정해서 데이터시트에 적어 둬요.

**주소 뒤의 1비트**

컨트롤러는 주소 7비트를 큰 자리부터 보낸 뒤, 8번째 비트로 읽을지 쓸지를 알려요.

1이면 「네가 보내 줘(읽기)」, 0이면 「내가 보낼게(쓰기)」예요([SparkFun: I2C](https://learn.sparkfun.com/tutorials/i2c/all)).

0x77인 센서에게 읽기를 부르면 선에는 1110111 다음에 1이 나가요.

UART는 작은 자리부터 보냈는데, I2C는 큰 자리부터 보내요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

데이터시트에 주소가 0xEE, 0xEF처럼 8비트로 적혀 있으면 이 읽기·쓰기 비트까지 붙인 값이에요.

아두이노 Wire 라이브러리는 7비트 주소를 쓰니까, 오른쪽으로 한 칸 밀어 0x77로 바꿔 넣어요([Arduino 언어 참조: Wire](https://docs.arduino.cc/language-reference/en/functions/communication/wire/raw/)).

**2-1의 답: 두 센서의 주소가 똑같았어요**

예시에서 꽂은 두 모듈은 기본 주소가 `0x77`인 BME280 모듈이에요. Adafruit BME280 모듈은 처음에 `0x77`로 나와요([Adafruit: Working with Multiple Same Address I2C Devices](https://learn.adafruit.com/working-with-multiple-i2c-devices?view=all)).

두 개를 꽂으면 같은 번호 학생이 둘인 교실이 돼요.

선생님이 77번을 부르면 둘이 동시에 "네"라고 대답하니, 찾는 프로그램에는 `0x77` 한 줄만 찍혀요.

값을 보낼 때도 둘이 함께 SDA 줄을 당겨요.

한쪽이라도 줄을 당기면 선은 0이 되니까(5-1), 두 값이 뒤섞인 엉뚱한 숫자가 와요.

풀이는 한 센서의 주소를 바꾸는 거예요.

BME280 모듈은 뒷면의 납땜 자리를 이어 주면 주소가 `0x76`으로 바뀌어요([Adafruit: Working with Multiple Same Address I2C Devices](https://learn.adafruit.com/working-with-multiple-i2c-devices?view=all)).

ADS1115처럼 ADDR 핀을 어디에 잇느냐에 따라 주소를 네 가지 중에서 고르는 부품도 있어요.

주소를 바꿀 수 없는 부품이면 선을 여러 갈래로 나눠 한 번에 한 갈래만 열어 주는 칩(I2C 멀티플렉서, 예: TCA9548A)을 사이에 둬요([Adafruit: Working with Multiple Same Address I2C Devices](https://learn.adafruit.com/working-with-multiple-i2c-devices?view=all)).

**2-2의 답 하나: 다섯 칩은 번호가 모두 달라요**

모니터 케이블 속 다섯 칩은 `0x30`, `0x37`, `0x4a`, `0x4b`, `0x50`으로 주소가 모두 달랐어요.

컴퓨터가 `0x50`을 부르면 자기소개서 칩만 대답하고, 나머지는 조용히 듣기만 해요.

### 5-3. 개념 3: 시작·정지와 대답(ACK)

![박자 선이 1일 때 데이터 선이 내려가면 시작, 올라가면 정지, 9번째 칸은 대답](s3_start_ack.png)

**데이터는 박자 선이 0일 때만 바꿔요**

I2C에서 비트를 보낼 때는 박자 선 SCL이 0인 동안 데이터 선 SDA를 바꿔 두고, SCL이 1인 동안에는 SDA를 그대로 둬요.

받는 쪽은 SCL이 1일 때 SDA를 읽어요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

**시작과 정지는 그 규칙을 일부러 깨요**

SCL이 1인데 SDA가 1에서 0으로 내려가면 시작 신호예요.

SCL이 1인데 SDA가 0에서 1로 올라가면 정지 신호예요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

평소 데이터라면 절대 일어나지 않는 움직임이라, 선에 매달린 모두가 「지금부터」와 「여기까지」를 헷갈리지 않고 알아봐요.

시작과 정지 신호는 늘 컨트롤러가 보내요.

**9번째 칸은 대답 칸**

8비트를 보낼 때마다 컨트롤러가 박자를 한 번 더 쳐요.

이 9번째 박자에 받는 쪽이 SDA를 0으로 끌어내리면 「잘 받았어요」, ACK예요.

아무도 끌어내리지 않아 SDA가 1로 남으면 「대답 없음」, NACK예요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

UART에는 잘 받았는지 알려 주는 칸이 없었는데, I2C는 바이트마다 대답을 들어요.

**2-2의 답 둘: 한 번에 한 칩만 말해요**

모니터 케이블에서도 말을 거는 쪽은 언제나 컴퓨터예요.

컴퓨터가 시작 신호를 보내고 한 주소를 부르면, 그 칩만 대답하고 자기 차례에만 SDA를 당겨요.

정지 신호가 나오면 다시 모두 조용히 다음 부름을 기다려요.

그래서 다섯 칩이 두 가닥을 나눠 써도 말이 겹치지 않아요.

**숫자 비교 하나**

데이터 8비트를 보낼 때 선 위로는 대답 1비트까지 9비트가 지나가요.

진짜 데이터는 9개 중 8개, 약 89%예요.

UART 8N1은 10개 중 8개, 80%였어요.

**다시 시작하기**

센서 값을 읽을 때는 보통 「몇 번 칸을 읽을지」를 먼저 써서 보내요.

그다음 정지 신호 없이 시작 신호를 한 번 더 보내고 읽기로 바꿔 불러요.

이걸 다시 시작(repeated start)이라고 해요([SparkFun: I2C](https://learn.sparkfun.com/tutorials/i2c/all)).

중간에 선을 놓지 않으니 그사이 다른 컨트롤러가 끼어들 틈이 없어요.

**직접 해 보기: 누가 붙어 있는지 불러 보기**

대답 칸 덕분에 I2C에 무엇이 붙어 있는지 쉽게 찾을 수 있어요.

주소를 하나씩 불러 보고 "네"가 돌아오는 주소만 적으면 돼요.

```cpp
#include <Wire.h>

void setup() {
  Serial.begin(9600);
  Wire.begin();
  for (byte addr = 8; addr < 120; addr++) {   // 0x08 ~ 0x77
    Wire.beginTransmission(addr);
    if (Wire.endTransmission() == 0) {         // 0이면 누군가 "네"
      Serial.print("0x");
      Serial.println(addr, HEX);
    }
  }
}

void loop() {
}
```

`Wire.endTransmission()`은 주소를 보냈는데 대답이 없으면 2, 대답을 받으면 0을 돌려줘요([Arduino Wire 소스: twi.c](https://github.com/arduino/ArduinoCore-avr/blob/master/libraries/Wire/src/utility/twi.c)).

BME280 모듈 하나만 꽂았다면 `0x77` 한 줄이 찍혀요.

2-1에서 두 개를 꽂았을 때도 한 줄만 찍힌 이유는 두 센서가 같은 주소에 함께 대답했기 때문이에요.

### 5-4. 개념 4: 박자는 컨트롤러가

![박자 선은 컨트롤러가 흔들어요, 타깃은 박자 선을 붙잡아 잠깐 기다리게 할 수 있어요](s4_clock.png)

**빠르기를 미리 약속하지 않아도 돼요**

UART는 박자 선이 없어서 양쪽이 9600이나 115200처럼 빠르기를 똑같이 맞춰 둬야 했어요.

I2C는 컨트롤러가 SCL을 직접 흔들어 박자를 알려 줘요.

타깃은 SCL이 1이 될 때마다 SDA를 읽으면 되니까, 박자가 조금 빨라지거나 느려져도 따라올 수 있어요.

통신 첫걸음에서 본 말로 하면 I2C는 동기 통신이에요.

**흔히 쓰는 빠르기**

| 이름 | 최대 빠르기 |
| --- | --- |
| 표준 모드 | 100kbit/s |
| 빠른 모드 | 400kbit/s |
| 빠른 모드 플러스 | 1Mbit/s |
| 고속 모드 | 3.4Mbit/s |
| 초고속 모드 | 5Mbit/s(한 방향만) |

빠르기 단계는 NXP 명세서에 정해져 있어요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

아두이노 우노의 Wire 라이브러리는 처음에 100kHz, 표준 모드로 박자를 쳐요([Arduino Wire 소스: twi.h](https://github.com/arduino/ArduinoCore-avr/blob/master/libraries/Wire/src/utility/twi.h)).

100kHz에서 한 바이트는 대답 칸까지 9박자라서, 1초에 많아야 100,000 ÷ 9 ≈ 11,000바이트쯤 보내요.

400kHz로 4배 빠르게 치면 1초에 약 44,000바이트, 4배가 돼요.

주소와 시작·정지 신호도 함께 보내야 하니 실제로는 이보다 조금 적어요.

**타깃이 「잠깐만」 하고 박자 선을 붙잡기**

SCL도 오픈 드레인이라, 타깃도 SCL 줄을 당길 수 있어요.

값을 준비하는 데 시간이 걸리는 타깃은 SCL을 0으로 붙잡아 두고, 준비가 끝나면 놓아요.

컨트롤러는 SCL이 실제로 1로 올라갈 때까지 기다렸다가 다음 박자를 쳐요.

이걸 클록 스트레칭이라고 해요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

하차벨 줄을 누가 잡고 있으면 다른 사람이 아무리 손을 놓아도 줄이 안 올라가는 것과 같아요.

모든 타깃이 이 기능을 쓰지는 않아요.

**얼마나 멀리, 몇 개나**

I2C는 원래 한 기판 위의 칩끼리 이야기하려고 만든 통신이에요.

선이 길어지면 선에 쌓이는 전기가 늘어 1로 올라가는 게 느려져요.

그래서 믿고 쓸 수 있는 거리는 2~3m 정도이고, 더 멀리 가려면 풀업 저항을 작게 하거나 연장 칩을 써요([SparkFun: I2C](https://learn.sparkfun.com/tutorials/i2c/all)).

부품 개수는 주소 수, 그리고 선에 쌓이는 전기가 허용치를 넘지 않는 만큼으로 정해져요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

## 6. I2C의 장단점과 통신 비교표

### 6-1. 장단점

| | I2C |
| --- | --- |
| 장점 | 선 두 가닥(SDA·SCL, GND 함께)에 부품 여럿을 매달아요. 주소로 부르니 부품을 늘려도 선이 늘지 않아요. 컨트롤러가 박자를 쳐서 빠르기를 미리 맞출 필요가 없어요. 바이트마다 대답(ACK)으로 잘 받았는지 알 수 있어요 |
| 단점 | 데이터 선이 하나라 보내기와 받기를 동시에 못 해요(반이중). 풀업 저항이 있어야 하고, 선이 길거나 빠르면 저항 값을 신경 써야 해요. 같은 주소 부품을 그냥 함께 쓸 수 없어요. 100~400kbit/s가 흔해서 많은 데이터를 빨리 보내기에는 느려요 |
| 잘 맞는 곳 | 한 기판 위 센서·시계 칩·메모리·작은 화면, 모니터 자기소개(EDID) |

### 6-2. 통신 시리즈 비교표

UART 강좌에서 채운 공통 비교표에 I2C 줄을 채웠어요.

다음 강좌마다 한 줄씩 채워서 나란히 비교할게요.

| 통신 | 쓰는 선 | 동기·비동기 | 흔한 속도 | 거리 | 연결 수 | 잘 받았는지 확인 |
| --- | --- | --- | --- | --- | --- | --- |
| UART | TX·RX(+GND) | 비동기 | 9600~115200bps | TTL은 짧게<br>RS-232는<br>약 15m | 1:1 | 패리티(선택) |
| I2C | SDA·SCL(+GND) | 동기 | 100k·400kbit/s | 보드 안<br>약 2~3m | 7비트 주소로<br>보통 112개까지 | 바이트마다 ACK |
| SPI | 박자 선, 데이터 선 2개<br>고르는 선 | 동기 | 다음 강좌 | 다음 강좌 | 다음 강좌 | 다음 강좌 |
| CAN | CAN_H·CAN_L | 박자 선 없음 | 강좌에서 | 강좌에서 | 강좌에서 | 강좌에서 |

- I2C 흔한 속도는 표준 모드 100kbit/s와 빠른 모드 400kbit/s를 적었어요([SparkFun: I2C](https://learn.sparkfun.com/tutorials/i2c/all)).
- I2C 거리는 정해진 값이 아니라, 연장 칩 없이 믿고 쓸 수 있는 정도예요([SparkFun: I2C](https://learn.sparkfun.com/tutorials/i2c/all)).

## 7. 아두이노에서 보는 I2C

![아두이노 우노의 I2C: A4는 SDA, A5는 SCL, 여러 모듈을 나란히](s5_arduino.png)

아두이노 우노에서는 A4 핀이 SDA, A5 핀이 SCL이에요.

디지털 핀 줄 끝(AREF 옆)의 SDA·SCL 핀도 같은 선이에요([Arduino 언어 참조: Wire](https://docs.arduino.cc/language-reference/en/functions/communication/wire/raw/)).

I2C는 `Wire` 라이브러리로 써요.

| 하고 싶은 일 | 함수 |
| --- | --- |
| I2C 시작 | `Wire.begin()` |
| 보내기 | `Wire.beginTransmission(주소)` → `Wire.write(값)` → `Wire.endTransmission()` |
| 받기 | `Wire.requestFrom(주소, 개수)` → `Wire.read()` |
| 빠르기 바꾸기 | `Wire.setClock(400000)` |

함수 목록은 Arduino 언어 참조에 있어요([Arduino 언어 참조: Wire](https://docs.arduino.cc/language-reference/en/functions/communication/wire/raw/)).

Wire 라이브러리는 한 번에 32바이트까지 담아 보내요.

그보다 많이 넣으면 넘친 바이트는 버려져요([Arduino 언어 참조: Wire](https://docs.arduino.cc/language-reference/en/functions/communication/wire/raw/)).

**풀업 저항**

Arduino 문서는 SDA·SCL에 풀업 저항이 필요하다고 적어요([Arduino 언어 참조: Wire](https://docs.arduino.cc/language-reference/en/functions/communication/wire/raw/)).

우노의 Wire 라이브러리는 칩 안에 든 풀업을 켜 두기는 해요([Arduino Wire 소스: twi.c](https://github.com/arduino/ArduinoCore-avr/blob/master/libraries/Wire/src/utility/twi.c)).

모듈을 여러 개 붙이거나 선이 길어지면 SDA·SCL에 풀업 저항이 있는지 확인해요.

**다른 부품과 이을 때 세 가지**

1. SDA는 SDA끼리, SCL은 SCL끼리, GND도 함께 이어요. UART처럼 엇갈려 잇지 않아요.
2. 붙인 부품들의 주소가 서로 다른지 먼저 확인해요(5-3 스캐너).
3. SDA·SCL에 풀업 저항이 있는지 봐요.

## 8. 자주 헷갈리는 점

### 8-1. 아두이노 칩 데이터시트에 I2C가 아니라 TWI라고 적혀 있어요

TWI(Two-Wire Interface)는 I2C와 사실상 같은 통신이에요.

Atmel 같은 회사들이 I2C라는 이름에 얽힌 상표 문제를 피하려고 다른 이름을 붙였어요([i2c-bus.org: TWI](https://i2c-bus.org/twi-bus)).

우노 칩 ATmega328P를 만든 회사가 Atmel이라서 데이터시트에는 TWI라고 적혀 있어요.

### 8-2. SDA를 상대 SCL에 엇갈려 이어야 하나요?

아니에요.

UART의 TX·RX는 「보내는 선」과 「받는 선」이라 엇갈려 이었어요.

I2C의 SDA는 모두가 함께 쓰는 데이터 선, SCL은 모두가 함께 쓰는 박자 선이에요.

그래서 이름이 같은 선끼리 이어요.

### 8-3. 컨트롤러가 둘이면 어떻게 되나요?

I2C는 컨트롤러 여럿이 한 선을 나눠 쓸 수도 있어요.

둘이 동시에 말을 시작하면 비트마다 SDA를 확인해서, 1을 보냈는데 선이 0으로 읽히는 쪽이 「졌다」를 알고 물러나요([NXP: I2C-bus specification UM10204](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)).

이긴 쪽의 말은 망가지지 않고 그대로 이어져요.

한 명이라도 당기면 0이 되는 하차벨 줄 덕분이에요.

## 9. 한 장 요약

> I2C: SDA·SCL 두 선에 여럿을 매달고, 컨트롤러가 주소로 불러 주고받는 동기 직렬 통신
>
> - 개념 1 두 선과 풀업 저항: 누구나 0으로 당기기만, 1은 풀업 저항이(오픈 드레인), 흔히 4.7kΩ부터
> - 개념 2 주소와 읽기·쓰기 비트: 7비트 주소(보통 0x08~0x77) + 읽기 1·쓰기 0, 큰 자리부터, 같은 주소 둘은 안 돼요
> - 개념 3 시작·정지와 ACK: SCL이 1일 때 SDA ↓ 시작 · ↑ 정지, 9번째 칸에 받는 쪽이 0이면 "네"
> - 개념 4 박자는 컨트롤러가: 빠르기 약속 없이 100k·400kbit/s, 타깃은 SCL을 붙잡아 잠깐 기다리게 해요
> - 아두이노 우노: A4 SDA, A5 SCL, `Wire` 라이브러리, 이름이 같은 선끼리 이어요

## 10. 셀프 퀴즈

<b>Q1.</b> 아두이노의 SDA는 센서의 어느 핀에 이어야 할까요?

<details>
<summary>정답 보기</summary>

센서의 SDA 핀이에요.

SDA는 모두가 함께 쓰는 데이터 선이라 이름이 같은 핀끼리 이어요.

SCL끼리, GND끼리도 함께 이어요.

</details>

<b>Q2.</b> 주소가 `0x3C`인 화면에 쓰기를 부르면, 주소 다음 8번째 비트는 무엇일까요?

<details>
<summary>정답 보기</summary>

0이에요.

읽기·쓰기 비트는 읽기면 1, 쓰기면 0이에요.

</details>

<b>Q3.</b> 스캐너를 돌렸더니 아무 주소도 찍히지 않았어요. 선은 제대로 이었다면 무엇부터 의심해 볼까요?

<details>
<summary>정답 보기</summary>

풀업 저항이에요.

I2C 부품은 선을 0으로 당기기만 하고, 1로 올리는 건 풀업 저항이 해요.

선을 1로 올려 줄 저항이 없거나 너무 크면 신호가 제대로 만들어지지 않아요.

</details>

## 참고 자료

- [NXP: I2C-bus specification and user manual (UM10204)](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)
- [SparkFun: I2C](https://learn.sparkfun.com/tutorials/i2c/all)
- [Wikipedia: I²C](https://en.wikipedia.org/wiki/I%C2%B2C)
- [Ken Shirriff: Reading a VGA monitor's configuration data with I2C and a PocketBeagle](https://www.righto.com/2018/03/reading-vga-monitors-configuration-data.html)
- [Wikipedia: Display Data Channel](https://en.wikipedia.org/wiki/Display_Data_Channel)
- [Bits&Chips: 45 years after the I²C patent, the story behind the two wires](https://bits-chips.com/article/45-years-after-the-i%C2%B2c-patent-the-story-behind-the-two-wires/)
- [Adafruit: Working with Multiple Same Address I2C Devices](https://learn.adafruit.com/working-with-multiple-i2c-devices?view=all)
- [i2c-bus.org: TWI](https://i2c-bus.org/twi-bus)
- [Arduino 언어 참조: Wire](https://docs.arduino.cc/language-reference/en/functions/communication/wire/raw/)
- [Arduino Wire 소스: twi.c](https://github.com/arduino/ArduinoCore-avr/blob/master/libraries/Wire/src/utility/twi.c)
- [Arduino Wire 소스: twi.h](https://github.com/arduino/ArduinoCore-avr/blob/master/libraries/Wire/src/utility/twi.h)

## 강좌 이동

- 이전 강좌: [UART: 박자 선 없이 약속만으로 주고받는 통신](<../통신 110 UART/index.md>)
- 다음 강좌: [GPS: 위성의 시계로 내 위치 찾기](<../통신 170 GPS/index.md>)

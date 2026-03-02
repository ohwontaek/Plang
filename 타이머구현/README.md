# Timer Application

플랭 개발자 사전과제 요구사항에 맞춰 구현한 React + TypeScript 타이머입니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 표시되는 로컬 주소(기본: `http://localhost:5173`)로 접속합니다.

## 구현 기능

- 초 단위 카운트업 타이머
- Start / Pause / Reset
- Pause 후 Start 시 이어서 진행
- 목표 시간(초) 설정
- 목표 시간 도달 시 UI 알림 표시
- 상태 표시: Idle / Running / Paused
- 상태에 따른 버튼 비활성화
  - Running일 때 Start 비활성
  - Running이 아닐 때 Pause 비활성

## 상태 모델

타이머 상태는 `Idle | Running | Paused` 세 가지로 분리했습니다.

- `Idle`: 아직 시작하지 않았거나 Reset 직후 상태
- `Running`: 시간이 진행 중인 상태
- `Paused`: 일시정지 상태

이렇게 분리한 이유:

- 버튼 활성/비활성 규칙을 명확하게 표현할 수 있음
- Start/Pause/Reset 전이를 예측 가능하게 관리할 수 있음
- UI 상태 표시와 내부 로직 상태를 동일한 모델로 유지할 수 있음

## 시간 계산 방식

정확도를 위해 `setInterval(1000)` 누적 방식 대신,
`performance.now()` 기반의 경과시간 계산 방식을 사용했습니다.

핵심 아이디어:

- Start 시점의 timestamp(`lastStartTime`)를 저장
- Pause 시점에 `(현재시각 - lastStartTime)`을 누적값(`accumulated`)에 더함
- Running 동안 `requestAnimationFrame`으로 현재 누적 경과 시간을 갱신
- 표시할 때만 `Math.floor(elapsedMs / 1000)`으로 초 단위로 변환

이 방식을 선택한 이유:

- interval 지연(이벤트 루프 지연, 탭 비활성, 렌더 지연) 누적으로 생기는 드리프트를 최소화
- 1분 이상 동작 시에도 누적 오차가 눈에 띄지 않도록 보장하기 쉬움
- 일시정지/재시작 시점의 정확한 이어가기 처리에 유리

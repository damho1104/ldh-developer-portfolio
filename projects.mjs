export const projects = [
  {
    id: 'iot-platform',
    group: 'work',
    topic: 'IoT 플랫폼 · 기기 관리',
    title: 'C사 IoT 플랫폼',
    short: 'C사 IoT 플랫폼',
    summary: '기기 연동 백엔드와 펌웨어 업데이트 기능, 가상 기기 에뮬레이터 구축',
    purpose: '센서와 제어 기기를 연결해 상태와 측정값을 서비스에서 확인하고, 기기 동작과 업데이트를 관리하는 플랫폼입니다.',
    contribution: 'IoT 백엔드 서비스 4종을 운영하며 MQTT 이벤트 처리와 연결 복구, 펌웨어 상태 관리, 가상 기기 에뮬레이터 개발을 담당했습니다. 연결이 돌아오면 구독도 복구하도록 했고, 펌웨어는 목표 버전과 기기 보고 버전을 대조해 완료를 판정했습니다.',
    proof: '임베디드 브로커에서 재연결 뒤 메시지 수신을 확인했습니다. 가상 기기 테스트 콘솔에서는 26개 결함 지점의 재현 조건을 선택할 수 있게 했습니다.',
    stack: [
      ['Kotlin · Spring WebFlux', '기기 상태와 펌웨어 업데이트를 관리하는 백엔드'],
      ['MQTT · EventBridge · Lambda · Kafka', '기기 메시지를 받아 서비스 이벤트로 전달'],
      ['MongoDB · SigNoz', '센서 데이터를 사전 집계하고 조회 API 응답 지연 측정']
    ],
    advantage: '기기 연결과 서비스 이벤트 처리를 분리해 여러 서비스가 기기 상태를 활용하고, 가상 기기로 통신 실패를 반복 재현할 수 있습니다.',
    drawback: '브로커와 이벤트 전달 구간을 함께 관찰해야 하며, 가상 기기 테스트와 별도로 실물 기기의 펌웨어와 무선 품질을 검증해야 합니다.',
    diagram: {
      anchor: 'iot-events',
      title: '기기 상태와 센서 이벤트가 서비스에 도달하는 경로',
      nodes: [['기기', '상태 · 센서'], ['MQTT', '이벤트 수신'], ['이벤트 변환', 'EventBridge · Lambda'], ['Kafka', '이벤트 전달'], ['서비스 · DB', '대시보드 제공']],
      key: 1,
      branch: {label:'MQTT 연결 복구', nodes:['연결 복구', '재구독 재시도', '수신 재개']}
    },
    example: {
      anchor: 'iot-query-performance',
      title: '센서 데이터 조회의 p95 응답 시간 개선',
      intro: '일간·월간 조회 때마다 MongoDB의 원본 센서 데이터를 집계하던 비용을 줄이기 위해, 집계 결과를 별도 컬렉션에 미리 저장하는 구조로 바꿨습니다.',
      rows: [
        ['구현', '일간 조회는 1분 단위, 월간 조회는 60분 단위 집계 데이터를 읽도록 바꿨습니다. 기존 데이터도 새 집계에 채우고, 이후 집계는 스케줄러가 갱신하도록 구현했습니다.'],
        ['일간 조회 p95', '98.4ms → 18.9ms · 약 81% 단축'],
        ['월간 조회 p95', '76.2ms → 30.8ms · 약 60% 단축'],
        ['측정 방법', '변경 전후의 SigNoz 트레이스를 비교했습니다. p95는 요청의 95%가 이 시간 안에 응답했다는 뜻입니다.'],
        ['정합성 검증', '원본과 1분 집계를 비교한 표본 20건, 1분 집계와 60분 집계의 구간별 합계를 비교한 표본 30건에서 불일치가 없었습니다. 1·10·30·60분 조회의 평균·최솟값·최댓값도 기존 방식과 일치했습니다.']
      ]
    },
    workstreams: [
      {
        id: 'iot-qa',
        title: '가상 기기 에뮬레이터와 테스트 콘솔',
        purpose: '실물 장비 확보가 어려운 환경에서도 기기 제어, 펌웨어 변경, 통신 실패를 반복 테스트할 수 있게 했습니다.',
        contribution: 'Spring Boot 에뮬레이터와 Appsmith 콘솔을 만들어 가상 기기 값 조정과 오류·지연·누락 조건을 제어했습니다.',
        proof: '가상 기기로 펌웨어 버전 변경을 시험하고, 콘솔에서 26개 결함 지점의 재현 조건을 선택할 수 있게 했습니다.',
        advantage: '테스트와 기획 담당자도 같은 조건을 다시 실행해 앱과 서버 동작을 확인할 수 있습니다.',
        drawback: '실물 펌웨어, 무선 품질, 제조사 연동 특성은 실제 환경에서 추가 확인이 필요합니다.',
        diagram: {
          title: '가상 기기와 실패 조건을 제어하는 흐름',
          nodes: [['테스트 콘솔', 'Appsmith'], ['가상 기기', 'Spring Boot'], ['IoT 백엔드', '테스트 이벤트 처리'], ['앱 · 콘솔', '상태와 응답 확인']],
          key: 1,
          branch: {label:'결함 주입', nodes:['콘솔에서 조건 선택', '서버 결함 지점 적용', '화면 응답 확인']}
        }
      }
    ]
  },
  {
    id: 'healthcare-saas',
    group: 'work',
    topic: '의료 SaaS · 환자 관리 · 척도검사',
    title: '의료 SaaS 플랫폼',
    short: '의료 SaaS 플랫폼',
    summary: '환자 관리부터 카카오톡 척도검사 발송과 응답 확인까지',
    purpose: '병원에서 환자 정보를 관리하고, 카카오톡으로 척도검사를 보낸 뒤 모바일 응답과 진행 상태를 확인하는 서비스입니다.',
    contribution: 'Kotlin·Spring WebFlux 기반 백엔드 서비스 12종을 담당했습니다. 척도검사에서는 환자·설문·검사지 발송·메시지 모듈을 맡았고, 알림톡 발송 실패에 대비해 SMS 전환 시나리오도 설계했습니다.',
    proof: '카카오 알림톡에서 SMS로 전환하는 흐름을 PoC로 검토하고, 설문 발송·응답·미응답을 구분하는 운영 흐름을 정리했습니다.',
    stack: [
      ['Kotlin · Spring WebFlux', '환자 선택부터 검사지 발송·응답 확인까지의 API'],
      ['카카오 알림톡 · SMS', '검사 링크 전달과 발송 실패 시 SMS 전환 PoC']
    ],
    advantage: '병원 담당자가 환자별 검사를 원격으로 보내고, 응답과 미응답을 한곳에서 확인할 수 있습니다.',
    drawback: '외부 발송 결과와 실제 검사 응답은 별도 상태로 관리해야 합니다. 발송 채널과 템플릿의 제약도 함께 고려해야 합니다.',
    diagram: {
      anchor: 'billing',
      title: '환자 선택부터 척도검사 응답 확인까지',
      nodes: [['환자 관리', '검사 대상 선택'], ['척도검사 서비스', '검사지 지정 · 발송 요청'], ['카카오 알림톡', '모바일 검사 링크 전달'], ['모바일 검사', '환자가 응답 제출'], ['병원 업무 화면', '응답 · 미응답 확인']],
      key: 2,
      branch: {label:'발송 실패 대응 PoC', nodes:['알림톡 발송', '실패 상태 확인', 'SMS 전환']}
    },
    example: {
      title: '발송 상태와 검사 상태를 따로 봅니다',
      intro: '병원 담당자가 메시지를 다시 보내야 할 때와 환자 응답을 기다릴 때를 구분할 수 있도록 상태를 나눴습니다.',
      rows: [
        ['발송 성공 · 미응답', '검사 링크가 전달된 뒤 환자 응답을 기다리는 상태'],
        ['발송 성공 · 응답 완료', '환자가 제출한 검사 응답을 확인할 수 있는 상태'],
        ['알림톡 발송 실패', '발송 오류를 따로 확인하고 SMS 전환 가능성을 PoC로 검토']
      ]
    }
  },
  {
    id: 'cloud-access',
    group: 'work',
    topic: 'AWS · 사내 접근 제어',
    title: '사내 개발망·AWS 접속 체계 개편',
    short: '사내 개발망·AWS 접속 체계 개편',
    summary: '기존 VPN 2개를 폐기하고 회사 계정 기반 접속으로 통합',
    purpose: '인증된 개발자에게만 개발망과 AWS 리소스 접근을 허용하고 원격 접속 경로를 정리했습니다.',
    contribution: '회사 SSO와 Tailscale 접근 정책을 연결하고, 서브넷 라우팅과 기존 VPN의 단계적 전환을 설계했습니다.',
    proof: '미인증 접근이 차단되고, 라우터 장애 전환과 기존 VPN 두 경로 폐기 뒤에도 허용된 접속이 되는 것을 확인했습니다.',
    stack: [
      ['회사 SSO · Tailscale', '회사 계정으로 접속자를 인증하고 개발망 접근 정책 적용'],
      ['Tailscale 서브넷 라우터 · AWS VPC', '승인된 개발자에게 AWS 개발 리소스까지의 경로 제공']
    ],
    advantage: '개발망 접속 권한을 회사 계정과 정책으로 관리하고 기존 접근 경로를 정리할 수 있습니다.',
    drawback: '인증 제공자와 서브넷 라우터 상태가 접속에 영향을 줘 정책 검증과 장애 전환 점검이 필요합니다.',
    example: {
      title: '접속 경로를 바꾸면서 확인한 것',
      rows: [
        ['권한 확인', '회사 계정으로 인증하지 않은 기기의 개발망 접속이 차단되는 것을 확인했습니다.'],
        ['경로 전환', '라우터 장애 전환과 기존 VPN 두 경로 폐기 이후, 승인된 경로로 개발망에 접속했습니다.']
      ]
    },
    diagram: {
      title: '인증을 거쳐 AWS 개발 리소스에 접근',
      nodes: [['개발자 기기', '원격 접속'], ['Tailscale', '허용된 연결'], ['서브넷 라우터', '승인된 경로'], ['AWS VPC', '개발 리소스']],
      key: 1,
      branch: {label:'인증과 권한 확인', nodes:['회사 계정', 'SSO 인증', '접근 정책 적용']}
    }
  },
  {
    id: 'ops-agents',
    group: 'work',
    topic: 'AI 에이전트 · 운영 자동화',
    title: '사내 AI 운영 플랫폼',
    short: '사내 AI 운영 플랫폼',
    summary: '인프라 점검과 장애 조사를 Slack에서 시작하고 결과 공유',
    purpose: '정기 점검과 장애 조사에 필요한 도구를 Slack에서 호출하고, 팀이 근거와 결과를 같이 확인할 수 있게 했습니다.',
    contribution: 'Hermes에 MCP·스킬을 연결하고 인프라 점검, 로그 조사, 데이터 추출, Tableau 작업을 운영 흐름에 적용했습니다.',
    proof: 'Tableau 갱신 실패 알림이 오면 해당 시각의 로그를 조회하고, 확인된 사실과 원인 후보를 나눠 보고했습니다.',
    stack: [
      ['Slack · Hermes Agent', '팀 요청과 정기 점검을 받아 작업 실행·결과 공유'],
      ['MCP · Dozzle · SigNoz', '장애 조사에 필요한 컨테이너 로그와 트레이스 조회'],
      ['Trino · Tableau', '요청에 따른 데이터 추출과 대시보드 작업']
    ],
    advantage: '여러 도구를 오가던 작업을 한 요청으로 시작하고, 판단에 사용한 근거를 팀에 남길 수 있습니다.',
    drawback: '도구 권한과 조회 범위를 관리해야 하며, 영향이 큰 변경에는 담당자 검토가 필요합니다.',
    example: {
      title: 'Tableau 데이터 갱신 실패 조사',
      rows: [
        ['조사 시작', '갱신 실패 알림으로 작업과 실패 시각을 특정했습니다.'],
        ['판단 근거', '해당 시각의 Tableau 로그를 읽어 확인된 오류와 추가 확인이 필요한 원인 후보를 나눴습니다.'],
        ['후속 조치', '변경이 필요하면 적용 범위와 되돌리는 방법을 제안하고, 담당자가 실행 여부를 판단하도록 했습니다.']
      ]
    },
    diagram: {
      title: 'Slack 요청을 운영 도구와 연결',
      nodes: [['Slack', '요청 · 알림'], ['Hermes', '작업 해석'], ['MCP · 스킬', '도구 호출'], { label: '운영 도구', items: ['로그 · 지표', 'DB 조회', 'Tableau'] }, ['Slack', '근거 · 결과 공유']],
      key: 2,
      branch: {label:'변경 작업', nodes:['실행 계획 제시', '담당자 확인', '작업 후 결과 검증']}
    }
  },
  {
    id: 'llm-wiki',
    group: 'personal',
    topic: '개발 도구 · 지식 관리',
    title: 'LLM Wiki',
    short: 'LLM Wiki',
    summary: '코딩 에이전트의 작업 기록에서 설계 결정과 근거를 검색',
    purpose: '여러 코딩 에이전트의 작업 기록에서 이전 설계 결정과 문제 해결 근거를 다시 찾을 수 있게 했습니다.',
    contribution: 'Python 수집기와 Obsidian 호환 Markdown 구조를 만들고, 세션 원본과 추출한 지식의 저장소를 분리했습니다.',
    proof: '도구별 기록 수집과 일일·프로젝트 인덱스 생성, 지식 노트에서 원본 세션을 여는 흐름을 문서화했습니다.',
    stack: [
      ['Python', '코딩 에이전트별 세션 형식을 읽어 공통 형식으로 정리'],
      ['Markdown · Obsidian', '설계 결정과 원본 세션을 링크로 연결']
    ],
    sampleNote: {
      title: '재시도 요청의 중복 처리 방지',
      decision: '요청이 타임아웃되어도 호출자는 같은 요청 식별자로 다시 시도합니다.',
      rationale: '서버가 먼저 작업을 완료했다면, 같은 식별자가 붙은 재요청에는 기존 처리 결과를 돌려줍니다.',
      source: [
        ['요청', '서버는 저장에 성공했는데 호출자는 타임아웃을 받았어요. 다시 요청하면 저장이 두 번 일어나나요?'],
        ['결정 기록', '재시도에도 같은 요청 식별자를 전달하고, 동일한 식별자로 완료된 결과가 있으면 그 결과를 반환하기로 했습니다.']
      ]
    },
    advantage: '요약에서 출발해 원본 세션까지 추적할 수 있고, 노트를 도구와 독립된 Markdown으로 관리할 수 있습니다.',
    drawback: '도구별 기록 포맷이 바뀌면 수집기를 맞춰야 하며, 추출한 지식과 연결은 검토가 필요합니다.',
    diagram: {
      title: '작업 기록 수집과 지식 연결',
      nodes: [{ label: '코딩 에이전트', items: ['Codex', 'Claude Code', 'OpenCode · ZCode'] }, ['Python 수집기', '기록 형식 정규화'], ['Session Vault', '원본 · 인덱스'], ['지식 추출 · 검토', '결정 · 문제 · 해결'], ['Knowledge Vault', 'Obsidian 링크']],
      key: 2,
      branch: {label:'근거 추적', nodes:['지식 노트', '출처 링크', '원본 세션 열기']}
    }
  },
  {
    id: 'synology-note',
    group: 'personal',
    topic: '오픈소스 · macOS · 웹',
    title: 'Synology Markdown Note',
    short: 'Synology Markdown Note',
    summary: 'NAS 노트를 macOS·웹·CLI에서 Markdown으로 편집',
    purpose: 'NAS의 Note Station 노트를 macOS, 웹, CLI에서 Markdown으로 편집할 수 있게 만들었습니다.',
    contribution: 'SwiftUI 앱, Docker 웹, Python CLI를 구현하고 편집, 미리보기, 캐시와 동기화 흐름을 만들었습니다.',
    proof: '공개 저장소에서 macOS 앱, 웹 컨테이너와 CLI를 배포하고 사용 방법을 문서화했습니다.',
    stack: [
      ['SwiftUI', 'macOS에서 Markdown 편집과 미리보기 제공'],
      ['Docker', '웹 클라이언트를 자체 호스팅할 수 있게 배포'],
      ['Python', '명령줄에서 Note Station 노트 읽기·쓰기']
    ],
    advantage: '노트 원본을 NAS에 두고 사용 환경에 맞는 클라이언트를 선택할 수 있습니다.',
    drawback: 'NAS API와 기존 문서 형식의 제약 때문에 변환과 오프라인 동기화 예외를 관리해야 합니다.',
    links: [['GitHub 저장소', 'https://github.com/damho1104/synology-markdown-note']],
    media: {
      title: 'macOS 앱의 Markdown 편집 화면',
      items: [
        { file: 'synology-markdown-preview.png', width: 1440, height: 818, alt: '왼쪽 Markdown 원문과 오른쪽 Mermaid 구조도 및 수식 미리보기', caption: 'Note Station 문서를 편집하면서 Mermaid 구조도와 수식을 바로 미리 볼 수 있습니다.' }
      ]
    },
    diagram: {
      title: '클라이언트별 편집과 NAS 저장',
      nodes: [{ label: '클라이언트', items: ['macOS', '웹', 'CLI'] }, ['문서 처리', 'Markdown · HTML'], ['Note Station API', '인증 · 읽기 · 쓰기'], ['Synology NAS', '노트 원본']],
      key: 2,
      branch: {label:'macOS', nodes:['로컬 캐시', '오프라인 편집', '연결 후 동기화']}
    }
  },
  {
    id: 'nginx-proxy-guard',
    group: 'contribution',
    topic: '오픈소스 · 네트워크 관측',
    title: 'Nginx Proxy Guard',
    short: 'Nginx Proxy Guard',
    overview: 'NGINX 리버스 프록시의 호스트, 인증서, 보안 정책을 관리하는 도구',
    summary: '호스트별 트래픽 분석 대시보드와 기간별 집계 구현',
    contribution: '기존 접근 로그를 바탕으로 조회 API와 대시보드를 구현했습니다. 단기 조회에는 원본 로그를 사용하고, 장기 조회에는 시간별 집계와 조회 구간 경계의 원본 로그를 결합했습니다.',
    proof: 'Docker의 PostgreSQL 환경에서 호스트별 합계가 전체 집계와 일치하고, 백필을 다시 실행해도 중복이 생기지 않음을 확인했습니다.',
    advantage: '전체 합계의 집계 기준을 유지하면서 개별 호스트의 트래픽과 시간대별 추이를 비교할 수 있습니다.',
    drawback: '원본 로그가 만료된 과거 구간은 미분류로 표시합니다. 전송량의 집계 기준은 완료된 HTTP 응답의 본문 바이트입니다.',
    links: [['병합된 원본 PR #354', 'https://github.com/svrforum/NginxProxyGuard/pull/354']],
    example: {
      title: '긴 조회에서 집계와 원본을 함께 쓴 이유',
      intro: '시간별 집계는 이미 끝난 시간대를 읽는 데 쓰고, 조회 범위가 시간 단위로 딱 맞지 않는 양쪽 경계는 원본 로그로 계산했습니다.',
      rows: [
        ['시작 구간', '조회 시작 시각부터 다음 정시까지 원본 로그'],
        ['중간 구간', '온전히 포함된 시간대는 시간별 집계'],
        ['끝 구간', '마지막 정시부터 조회 종료 시각까지 원본 로그']
      ]
    },
    diagram: {
      title: '기존 접근 로그에서 호스트별 트래픽 분석까지',
      nodes: [['NGINX 접근 로그', '요청 수 · 응답 바이트'], ['PostgreSQL', '원본 로그 · 시간별 집계'], ['조회 API', '기간 · 호스트별 조회'], ['트래픽 대시보드', '실시간 · 비교 · CSV']],
      key: 1,
      branch: {label:'장기 조회', nodes:['시간별 집계', '부분 구간 원본 로그 결합', '기간별 추이 표시']}
    }
  },
  {
    id: 'lotto-manager',
    group: 'personal',
    topic: 'Android · 모바일 앱',
    title: 'Lotto Manager',
    short: 'Lotto Manager',
    summary: 'QR로 번호를 등록하고 회차별 당첨 결과를 확인',
    purpose: '구매한 로또 번호를 저장하고, 회차별 당첨 결과를 확인할 수 있게 만들었습니다.',
    contribution: 'Jetpack Compose UI와 MVVM 구조를 만들고, 번호 입력·카메라 스캔·당첨 조회를 앱에 연결했습니다.',
    proof: 'Android 16KB 페이지 크기와 Edge-to-edge 대응을 진행하고, 기본 흐름과 업데이트 동작을 점검했습니다.',
    advantage: 'QR 입력부터 번호 관리와 결과 확인까지 한 앱에서 이어집니다.',
    drawback: '카메라 권한, 조회 서버 상태, Android 버전별 UI 동작을 각각 확인해야 합니다.',
    media: {
      title: '저장한 번호와 회차별 결과',
      items: [
        { file: 'lotto-saved-numbers.png', width: 1080, height: 2400, alt: '내 로또 화면에서 저장한 번호와 일치 개수를 확인', caption: '내 번호와 일치 개수' },
        { file: 'lotto-draw-results.png', width: 1080, height: 2400, alt: '홈 화면에 최근 당첨 번호가 회차별로 나열됨', caption: '회차별 당첨 번호' }
      ]
    },
    diagram: {
      title: '번호 등록과 당첨 결과 조회',
      nodes: [['번호 · QR', '수동 입력 · CameraX'], ['Compose 화면', '번호와 회차 표시'], ['ViewModel', '화면 상태 관리'], ['Repository', '데이터 조회 · 저장'], ['API', '당첨 정보 조회']],
      key: 2,
      branch: {label:'조회 결과', nodes:['회차별 당첨 번호', '저장한 번호와 비교', '결과 표시']}
    }
  },
  {
    id: 'bojung',
    group: 'personal',
    topic: '오디오 처리 · 미디어 자동화',
    title: 'BOJUNG 보컬 보정 스튜디오',
    short: 'BOJUNG',
    summary: '녹음 파일을 보컬 보정한 뒤 오디오·쇼츠로 출력',
    purpose: '브라우저에서 녹음 파일을 올리고 보컬을 보정한 뒤 오디오나 세로 영상으로 내려받을 수 있게 했습니다.',
    contribution: 'CLI 오디오 처리에 웹 작업 큐를 붙이고, 원래 비브라토와 음의 연결을 보존하는 음정 보정 옵션을 만들었습니다.',
    proof: '대기·처리·완료 상태를 작업별로 표시하고, 오디오와 선택형 쇼츠 출력을 연결했습니다.',
    advantage: '기존 처리기를 재사용하면서 비동기 작업 상태와 결과를 브라우저에서 확인할 수 있습니다.',
    drawback: '피치 검출이 불안정한 구간은 보정 효과가 달라지며, 작업 시간은 입력 길이와 출력 옵션에 영향을 받습니다.',
    audioDemo: {
      title: '음정 보정 전후 듣기',
      intro: 'BOJUNG의 평가용 합성 보컬과 반주로 만든 샘플입니다. 음이 벗어난 부분이 Soft 보정으로 어떻게 달라지는지 비교할 수 있습니다.',
      tracks: [['보정 전', 'bojung-original.m4a'], ['Soft 보정 후', 'bojung-corrected.m4a']]
    },
    diagram: {
      title: '녹음 업로드에서 파일 출력까지',
      nodes: [['웹 업로드', '녹음 파일'], ['작업 큐', '대기 · 상태 관리'], ['오디오 처리기', '음색 · 음량 · 음정'], { label: '결과 파일', items: ['오디오 · M4A', '쇼츠 · MP4 (선택)'] }],
      key: 2,
      branch: {label:'음정 보정', nodes:['피치 분석', '안정된 음표 위주 적용', '보컬 연결 보존']}
    }
  },
  {
    id: 'dolgate',
    group: 'contribution',
    title: 'Dolgate',
    short: 'Dolgate',
    overview: 'SSH·RDP 등 원격 접속 연결과 설정을 한곳에서 관리하는 도구',
    summary: '프록시를 거친 설정 동기화에서 전체 데이터 반복 다운로드 수정',
    contribution: '변경 없는 설정을 반복 다운로드하던 문제를 수정했습니다. 동기화 조회와 변경 대기 API에서 강한 ETag와 약한 ETag가 같은 리비전을 가리키면 동일하게 처리했습니다.',
    proof: '회귀 테스트에서 문제를 재현한 뒤 수정본을 배포 환경에서 확인했습니다. 반복되던 즉시 응답 대신 변경 대기 후 HTTP 304가 돌아왔습니다.',
    advantage: '변경 없는 설정을 반복 다운로드하던 동작이 줄어들고, 실제 리비전 변경은 기존 방식으로 전달됩니다.',
    drawback: '검증 범위는 동기화 조회·대기 API와 문제 환경의 응답 동작입니다.',
    links: [['병합된 원본 PR #2', 'https://github.com/doldolma/Dolgate/pull/2']],
    diagram: {
      title: '프록시가 ETag 형식을 바꿔도 리비전을 비교',
      nodes: [['동기화 클라이언트', '기존 리비전 전달'], ['프록시', '약한 ETag로 전달'], ['동기화 API', '리비전 비교'], ['응답', '변경 없음이면 304']],
      key: 2,
      branch: {label:'리비전이 달라진 경우', nodes:['새 리비전 확인', '최신 스냅샷 응답']}
    }
  },
  {
    id: 'recly',
    group: 'contribution',
    title: 'recly',
    short: 'recly',
    overview: '웨어러블 기기의 녹음을 휴대폰에서 관리하는 앱',
    summary: 'Android에서 Google Drive 연결 버튼이 계정 선택 화면을 열도록 수정',
    contribution: 'Drive 연결 버튼을 누르면 Google 버튼 로그인 흐름을 먼저 호출하도록 Android 인증 로직을 바꿨습니다. 앱 시작 시 기존 계정을 복원하는 경로는 유지했습니다.',
    proof: '회귀 테스트에서 기존 대기 상태를 재현하고, 수정 APK를 실기기에 설치해 계정 선택 화면이 표시되는 것을 확인했습니다.',
    advantage: '사용자가 연결을 요청한 직후 Google 계정을 선택할 수 있습니다.',
    drawback: '실기기 확인 범위는 계정 선택 화면까지입니다. 최종 Drive 연결은 등록된 서명 빌드에서 별도 확인이 필요합니다.',
    links: [['병합된 원본 PR #17', 'https://github.com/rokrokss/recly/pull/17']],
    diagram: {
      title: 'Drive 연결 버튼에서 Google 계정 선택까지',
      nodes: [['설정 화면', 'Drive 연결 선택'], ['Android 인증', 'Google 버튼 로그인 호출'], ['계정 선택', '실기기에서 표시 확인']],
      key: 1
    }
  },
  {
    id: 'omni',
    group: 'contribution',
    title: 'Omni',
    short: 'Omni',
    overview: '업무 도구를 연결해 검색과 작업을 수행하는 셀프호스팅 AI 에이전트',
    summary: '검색 필터의 빈 문자열 처리와 웹 입력 커서 이동 문제 수정',
    contribution: '검색의 선택 필드에 들어온 빈 문자열을 값이 없는 경우로 처리했습니다. 웹 편집기는 화면에 표시되는 값이 달라질 때만 DOM을 갱신하도록 조정했습니다.',
    proof: 'Confluence 검색에서 선택 조건을 빈 문자열로 보낸 경우를 확인했습니다. 검색 검증 시나리오를 PR에 기록했습니다.',
    advantage: '비어 있는 선택 조건으로 검색 결과가 빠지는 경우와 입력 중 커서가 초기화되는 경우를 줄입니다.',
    drawback: '변경 범위는 선택형 검색 필드의 정규화와 웹 입력 컴포넌트의 동기화 로직입니다.',
    links: [
      ['검색 PR #62', 'https://github.com/getomnico/omni/pull/62'],
      ['웹 입력 PR #63', 'https://github.com/getomnico/omni/pull/63']
    ],
    diagram: {
      title: '선택적 검색 조건을 정규화한 뒤 검색 실행',
      nodes: [['검색 요청', '선택 필드 포함'], ['요청 정규화', '빈 값과 공백 처리'], ['검색 처리', '정규화된 조건 사용']],
      key: 1,
      branch: {label:'웹 입력', nodes:['값 비교', '필요할 때만 DOM 갱신']}
    }
  },
  {
    id: 'nutalert',
    group: 'contribution',
    title: 'nutalert',
    short: 'nutalert',
    overview: 'NUT에 연결된 무정전 전원장치(UPS)의 상태를 감시하고 알리는 도구',
    summary: 'UPS 상태가 바뀔 때만 알림을 보내는 설정 추가',
    contribution: '이전 UPS 상태를 기억하고, 상태 변경 시에만 알림을 보내도록 선택할 수 있는 설정을 추가했습니다.',
    advantage: '반복 알림을 줄이고 UPS 상태가 실제로 바뀐 시점을 확인하기 쉬워집니다.',
    drawback: '이 설정은 UPS 상태 알림에 적용되며, 사용자가 설정에서 선택합니다.',
    links: [['병합된 원본 PR #2', 'https://github.com/rmfatemi/nutalert/pull/2']],
    diagram: {
      title: '새 상태를 이전 상태와 비교해 알림 결정',
      nodes: [['NUT', '현재 UPS 상태 조회'], ['상태 비교', '이전과 현재 상태 대조'], ['알림 정책', '설정에 따라 변경 알림']],
      key: 1
    }
  },
  {
    id: 'exo',
    group: 'contribution',
    title: 'exo',
    short: 'exo',
    overview: '여러 기기의 자원을 묶어 로컬에서 AI 모델을 실행하는 도구',
    summary: '로컬 LLM 실행 프로젝트에 EXAONE 3.5 모델 2종 추가',
    contribution: 'EXAONE 3.5 Instruct 2.4B와 7.8B의 4비트 모델을 등록하고 MLX 추론 경로에 모델 구현을 추가했습니다.',
    advantage: 'exo 사용자에게 EXAONE 계열 모델과 두 가지 크기 선택지가 생깁니다.',
    drawback: '이 PR의 지원 범위는 EXAONE 3.5 Instruct 4비트 두 모델과 MLX 추론 경로입니다.',
    links: [['병합된 원본 PR #573', 'https://github.com/exo-explore/exo/pull/573']],
    diagram: {
      title: '등록한 EXAONE 모델을 MLX 추론 경로에서 실행',
      nodes: [{label:'EXAONE 3.5 4비트', items:['2.4B Instruct','7.8B Instruct']}, ['exo 모델 등록', '선택 가능한 모델'], ['MLX 추론', 'EXAONE 모델 구현']],
      key: 1
    }
  },
  {
    id: 'whisper-webui',
    group: 'contribution',
    title: 'Whisper-WebUI',
    short: 'Whisper-WebUI',
    overview: 'Whisper로 음성을 자막으로 변환하고 번역하는 웹 인터페이스',
    summary: '자막 처리 후 임시 파일 정리와 CUDA 캐시 해제 추가',
    contribution: '자막 처리 핸들러의 종료 경로에 업로드·다운로드·마이크 입력 파일 정리를 넣고, Whisper와 번역 작업 종료 시 CUDA 캐시를 해제하도록 했습니다.',
    advantage: '작업이 끝난 뒤 임시 파일이 누적되는 문제와 후속 작업의 GPU 메모리 부담을 줄이는 데 도움이 됩니다.',
    drawback: '캐시 해제는 작업 종료 시점에 적용되며, 실행 중 메모리 사용량은 모델과 입력에 따라 달라집니다.',
    links: [
      ['임시 파일 정리 PR #14', 'https://github.com/jhj0517/Whisper-WebUI/pull/14'],
      ['CUDA 캐시 해제 PR #15', 'https://github.com/jhj0517/Whisper-WebUI/pull/15']
    ],
    diagram: {
      title: '자막 처리와 번역이 끝난 뒤 작업 리소스 정리',
      nodes: [['오디오 입력', '파일 · URL · 마이크'], ['자막·번역 처리', 'Whisper · 번역 엔진'], {label:'작업 종료', items:['임시 입력 파일 정리','CUDA 캐시 해제']}],
      key: 1
    }
  }
];

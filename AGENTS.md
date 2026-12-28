# AGENTS.md

이 문서는 **업무 말투 변환기 (`biztalk_antigravity`)** 프로젝트에서 Antigravity 에이전트가 작업을 수행할 때 따라야 할 프로젝트 개요, 아키텍처 기준 및 행동 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **서비스명**: 업무 말투 변환기
- **목적**: 사용자가 입력한 원문을 수신 대상에 맞는 비즈니스 말투로 자동 변환해 주는 웹 서비스 (One Day 프로젝트)
- **핵심 문서**:
  - [개요서_업무말투변환기.md](./개요서_업무말투변환기.md): 서비스 목적, 사용자, 전체 흐름
  - [PRD_업무말투변환기.md](./PRD_업무말투변환기.md): 완료 체크리스트, 기술 스택, API 명세, 구현 순서

### 현재 프로젝트 상태
- 기획 문서(`PRD_업무말투변환기.md`, `개요서_업무말투변환기.md`), 환경 설정(`.env`, `.gitignore`), 에이전트 설정(`.agents/`)이 구성된 **초기 단계**입니다.
- `backend/`, `frontend/`, `.venv/`는 PRD의 구현 순서에 따라 생성·구현해야 합니다.

---

## 2. 기술 스택 및 목표 구조

### 기술 스택
| 영역 | 기술 | 비고 |
|------|------|------|
| 프론트엔드 | HTML5 / CSS3 / Vanilla JS (ES6+) | 프레임워크 미사용 |
| 백엔드 | Python 3.11+ / FastAPI / Uvicorn | 가상환경(`.venv`) 사용 |
| AI 연동 | `langchain`, `langchain-upstage` | 모델: `solar-pro4` |
| 환경 변수 | `python-dotenv` | `.env`의 `UPSTAGE_API_KEY` |
| 배포 | Git / GitHub / Vercel | 프론트엔드·백엔드 동시 배포 |

### 목표 디렉토리 구조
```text
biztalk_antigravity/
├── .venv/                        # Python 가상환경
├── .agents/                      # 에이전트 스킬 및 MCP 설정
├── backend/
│   ├── main.py                   # FastAPI 앱, CORS, 정적 페이지 라우팅
│   ├── routers/
│   │   └── convert.py            # POST /api/convert 라우터
│   ├── services/
│   │   └── tone_converter.py     # LangChain + solar-pro4 연동 로직
│   ├── prompts/
│   │   └── templates.py          # 수신 대상별 시스템 프롬프트
│   ├── models/
│   │   └── schemas.py            # Pydantic 요청/응답 스키마
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── .env                          # API 키 (Git 제외)
├── .gitignore
├── AGENTS.md
├── PRD_업무말투변환기.md
└── 개요서_업무말투변환기.md
```

---

## 3. 기능 범위 및 API 명세

### 필수 구현 범위
- **엔드포인트**:
  - `GET /health` → `{"status": "ok"}`
  - `POST /api/convert` → 요청 `{ "text": str, "target_audience": str }`, 응답 `{ "converted_text": str, "target_audience": str, "original_text": str }`
  - 정적 페이지(`index.html`) 서빙 및 Swagger UI(`/docs`) 제공
- **수신 대상 (`target_audience`) 4종**:
  - `boss`: 상사 / 임원 (격식 있는 경어체, 공손하고 간결하게)
  - `colleague`: 타팀 동료 (정중하되 협조적인 업무 어조)
  - `client`: 고객 / 외부 (친절하고 신뢰감을 주는 서비스 어조)
  - `team`: 팀 내 동료 (간결하고 실무적인 어조)
- **프론트엔드 기능**: 텍스트 입력, 수신 대상 4종 단일 선택, 변환하기(로딩 표시 포함), 결과 출력, 클립보드 복사.

### 명시적 제외 범위 (구현 금지)
PRD에 정의된 One Day 프로젝트 범위를 지키기 위해 아래 기능은 요청이 없는 한 추가하지 않습니다.
- 로그인 / 회원 기능
- 변환 이력 DB 저장
- 과도한 디자인 고도화 및 복잡한 에러 재시도 로직

---

## 4. Antigravity 개발 및 행동 규칙

### 4-1. 바이브 코딩 3원칙 준수
1. **완료 기준 우선**: 작업 전 `PRD_업무말투변환기.md`의 완료 체크리스트를 기준으로 범위를 확정하고, 요청되지 않은 기능을 임의로 추가하지 않습니다.
2. **조사 먼저, 구현 나중**: `langchain-upstage`, `solar-pro4`, `FastAPI`, `Vercel` 설정 등 외부 라이브러리·API 연동 시 코드를 작성하기 전에 `context7` MCP 또는 공식 문서를 통해 최신 사용법과 패키지 호환성을 먼저 확인합니다.
3. **버그 분석 먼저, 수정 나중**: 에러가 발생하면 즉시 코드를 덮어쓰지 말고 원인을 먼저 분석·설명한 뒤, 검증 가능한 방향으로 수정합니다.

### 4-2. 프로젝트 스킬 적용
- **코딩 전반 (`.agents/skills/karpathy-guidelines/SKILL.md`)**:
  - 모호한 요구사항이나 여러 해석이 가능할 때는 추측하지 말고 먼저 질문합니다.
  - 일회성 추상화, 불필요한 설정/유연성을 피하고 문제를 해결하는 최소한의 단순한 코드를 작성합니다.
  - 요청과 직접 관련된 부분만 외과적으로 수정하고, 내 변경으로 생긴 미사용 코드만 정리합니다.
  - 검증 가능한 성공 기준(서버 기동, 엔드포인트 응답, UI 동작)을 세우고 확인될 때까지 반복합니다.
- **UI 작업 (`.agents/skills/frontend-design/SKILL.md`)**:
  - PRD의 "핵심 기능 우선" 원칙을 해치지 않는 선에서, 뻔한 AI 템플릿 스타일을 피하고 사용 목적에 맞는 명확한 타이포그래피·레이아웃·능동형 UI 카피를 사용합니다.

### 4-3. 보안 및 파일 관리 규칙
- **`.env` 절대 보호**: `.env` 파일의 내용을 읽거나, 터미널/응답에 출력하거나, Git에 커밋하지 않습니다.
- **`.gitignore` 유지**: `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 등이 Git 추적에서 제외되도록 유지합니다.
- **Git 안전성**: 사용자 확인 없이 `git commit`, `git push`, `git reset --hard`, `git clean -fd` 등 파괴적이거나 이력을 변경하는 명령을 실행하지 않습니다.

### 4-4. 환경 및 검증 규칙
- Python 패키지는 가급적 `.venv` 가상환경에 설치하고, `backend/requirements.txt`와 버전을 일치시킵니다.
- 패키지 설치, 외부 네트워크 요청, 배포 등 주의가 필요한 작업은 사용자에게 영향 범위와 목적을 안내하고 확인을 받습니다.
- 백엔드 변경 후에는 `uvicorn main:app --reload` 기동 여부, `/health`, `/docs`, `/api/convert` 응답을 확인하고, 프론트엔드 변경 후에는 API 연동 및 복사 기능까지 동작을 검증한 뒤 보고합니다.

### 6. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
* 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
* 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
* `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.
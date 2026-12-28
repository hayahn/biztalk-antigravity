# STEP 2. 백엔드 구현 계획 (Plan)

> **기준 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) — `8. 단계별 구현 순서 > STEP 2. 백엔드 구현`  
> **목적**: FastAPI 기반 백엔드 서버와 LangChain(`langchain-upstage`, `solar-pro4`) 연동 말투 변환 API 및 정적 페이지 라우팅을 구현합니다.

---

## 1. 사전 조사 결과 (원칙 2: 조사 먼저, 구현 나중)

Context7 MCP를 통해 최신 공식 문서를 확인한 결과는 다음과 같습니다.

1. **`langchain-upstage` (`0.7.7`) 연동 방식**
   - `from langchain_upstage import ChatUpstage`
   - `from langchain_core.messages import SystemMessage, HumanMessage`
   - 환경 변수 `UPSTAGE_API_KEY`가 로드된 상태에서 `ChatUpstage(model="solar-pro4")`를 생성하고, `chat.invoke([SystemMessage(content=...), HumanMessage(content=...)])`를 호출해 `response.content`를 반환받습니다.
2. **`FastAPI` (`0.168.5`) 라우팅 및 정적 페이지 서빙**
   - `APIRouter`로 `/api/convert`를 분리하고 `app.include_router(convert.router, prefix="/api")`로 등록합니다.
   - `CORSMiddleware`를 적용해 프론트엔드 호출을 허용합니다.
   - 정적 파일(`frontend/`)은 API 라우트(`/health`, `/api/*`, `/docs`) 등록 후 `StaticFiles(directory=FRONTEND_DIR, html=True)`로 마운트해 `index.html`과 `css/`, `js/`를 함께 서빙합니다. (`STEP 3` 전까지는 `index.html`이 없으므로 서버 기동 시 오류가 나지 않도록 처리)

---

## 2. 구현 대상 파일 및 상세 설계

| 순서 | 파일 경로 | 역할 및 구현 내용 |
|---|---|---|
| 1 | `backend/models/schemas.py` | `ConvertRequest`(`text`: 공백 제외 1자 이상 검증, `target_audience`: `Literal["boss", "colleague", "client", "team"]`), `ConvertResponse`(`converted_text`, `target_audience`, `original_text`) 정의 |
| 2 | `backend/prompts/templates.py` | 수신 대상 4종(`boss`, `colleague`, `client`, `team`)별 시스템 프롬프트 `PROMPTS` 딕셔너리 정의 |
| 3 | `backend/services/tone_converter.py` | `load_dotenv()`로 루트 `.env` 로드, `ChatUpstage(model="solar-pro4")` 호출하여 변환된 문자열 반환 |
| 4 | `backend/routers/convert.py` | `POST /api/convert` 엔드포인트 구현 (요청 검증 및 LLM 호출 실패 시 HTTP 500 반환) |
| 5 | `backend/main.py` | FastAPI 앱 생성, `CORSMiddleware` 설정, `GET /health` (`{"status": "ok"}`), `/api` 라우터 연결, `frontend/` 정적 페이지(`index.html`) 라우팅 |

> 참고: `cd backend && uvicorn main:app --reload` 실행 방식 기준으로 import 경로(`models`, `prompts`, `services`, `routers`)를 맞춥니다.

---

## 3. 제외 범위 준수 확인

- 로그인/회원 인증, DB 이력 저장, 복잡한 재시도 로직 등 PRD 범위 밖 기능은 구현하지 않습니다.
- `.env` 파일은 절대 읽거나 출력·수정하지 않습니다.

---

## 4. 검증 기준 (Verification)

1. `cd backend` 후 `..\.venv\Scripts\python.exe -m uvicorn main:app --port 8000` 서버 기동 확인
2. `GET /health` → `200 OK` (`{"status": "ok"}`) 확인
3. `GET /docs` → `200 OK` (Swagger UI 접근 확인)
4. `POST /api/convert`:
   - 필수값 누락 / 잘못된 `target_audience` 요청 시 `422` 응답 확인
   - 정상 요청 시 `200 OK` 및 `{converted_text, target_audience, original_text}` 반환 확인 (`.env`에 유효한 `UPSTAGE_API_KEY`가 설정되어 있는 경우 실제 `solar-pro4` 응답 확인)

---

## 5. 완료 후 문서 최신화 계획

- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `2. 완료 체크리스트 > 백엔드` 항목 체크
- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `8. 단계별 구현 순서 > STEP 2. 백엔드 구현` `[x]` 업데이트
- [AGENTS.md](../AGENTS.md) 현재 프로젝트 상태 최신화

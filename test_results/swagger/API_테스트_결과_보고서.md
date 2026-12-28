# Swagger UI API 테스트 결과 보고서

- **테스트 일시**: 2026-12-28
- **테스트 대상 URL**: `http://localhost:8000/docs` (FastAPI Swagger UI)
- **테스트 도구**: Playwright MCP (Chromium headless)

---

## 1. 테스트 요약

| 번호 | 엔드포인트 | 메서드 | 기대 결과 | 실제 응답 코드 | 결과 |
|---|---|---|---|---|---|
| 1 | `/health` | `GET` | `200 OK` 및 `{"status": "ok"}` | `200` | ✅ 통과 |
| 2 | `/api/convert` | `POST` | `200 OK` 및 `converted_text`, `target_audience`, `original_text` 반환 | `200` | ✅ 통과 |

---

## 2. 상세 테스트 결과

### 2-1. `GET /health`

- **요청 URL**: `http://localhost:8000/health`
- **응답 상태 코드**: `200`
- **응답 헤더**:
  - `content-type: application/json`
  - `server: uvicorn`
- **응답 본문**:
  ```json
  {
    "status": "ok"
  }
  ```

#### 화면 캡처
![GET /health 테스트 결과](./swagger_health_test-2026-12-28T06-46-24-642Z.png)

---

### 2-2. `POST /api/convert`

- **요청 URL**: `http://localhost:8000/api/convert`
- **요청 본문**:
  ```json
  {
    "text": "내일까지 보고서 제출 어려울 것 같음",
    "target_audience": "boss"
  }
  ```
- **응답 상태 코드**: `200`
- **응답 헤더**:
  - `access-control-allow-origin: *`
  - `content-type: application/json`
  - `server: uvicorn`
- **응답 본문**:
  ```json
  {
    "converted_text": "안녕하세요. 말씀하신 보고서 제출 건에 대해 안내 말씀드립니다. 현재 일정상 검토 및 정리 작업이 다소 지연되어, 부득이하게 내일 마감 시한 내 제출이 어려울 것으로 예상됩니다. 최대한 신속하게 마무리하여 가능한 빠른 시일 내에 제출드릴 수 있도록 하겠습니다. 양해 부탁드리며, 진행에 참고 부탁드립니다.",
    "target_audience": "boss",
    "original_text": "내일까지 보고서 제출 어려울 것 같음"
  }
  ```

#### 화면 캡처
![POST /api/convert 테스트 결과](./swagger_convert_test-2026-12-28T06-47-07-511Z.png)

---

## 3. 결론

- Swagger UI(`/docs`)를 통해 `GET /health` 및 `POST /api/convert`(Upstage `solar-pro4` 연동) 모두 정상 동작함을 확인했습니다.
- CORS 허용 헤더(`access-control-allow-origin: *`)가 정상적으로 응답됨을 확인했습니다.

# STEP 1. 환경 준비 계획 (Plan)

> **기준 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) — `8. 단계별 구현 순서 > STEP 1. 환경 준비`  
> **목적**: 백엔드 및 프론트엔드 구현을 시작하기 위한 저장소, 디렉토리, 환경 변수, Python 가상환경 및 의존성 구성을 완료합니다.

---

## 1. 작업 범위 및 세부 단계

| 순서 | 항목 | 세부 내용 | 현재 상태 |
|---|---|---|---|
| 1 | GitHub 레포지토리 확인 | 원격 저장소(`origin`: `hayahn/biztalk-antigravity`) 연결 확인 | 확인 완료 |
| 2 | 디렉토리 구조 생성 | `backend/{routers,services,prompts,models}`, `frontend/{css,js}` 생성 | 생성 완료 |
| 3 | `.gitignore` 작성 | `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 포함 | 작성 완료 |
| 4 | Upstage API 키 및 `.env` 확인 | 루트 `.env` 내 `UPSTAGE_API_KEY` 설정 여부 확인 (파일 직접 조회/출력 금지) | 사용자 확인 필요 |
| 5 | `backend/requirements.txt` 작성 | Context7 및 PyPI 최신 버전 기준으로 의존성 명시 (`fastapi`, `uvicorn`, `langchain`, `langchain-upstage`, `python-dotenv`, `pydantic`) | 작성 완료 |
| 6 | `.venv` 생성 및 의존성 설치 | `python -m venv .venv` 생성 후 `.venv\Scripts\pip install -r backend\requirements.txt` 실행 | `.venv` 생성 완료 / **패키지 설치 승인 대기** |

---

## 2. `backend/requirements.txt` 명시 버전

```text
fastapi==0.168.5
uvicorn==0.58.0
langchain==1.7.1
langchain-upstage==0.7.7
python-dotenv==1.2.4
pydantic==2.14.4
```

> 참고: 설치 과정에서 패키지 간 하위 의존성 충돌이나 버전 해석 문제가 발생하면 원인 분석 후 버전을 조정합니다.

---

## 3. 검증 기준 (Verification)

1. `.venv\Scripts\python -c "import fastapi, uvicorn, langchain, langchain_upstage, dotenv, pydantic; print('OK')"` 실행 시 오류 없이 `OK` 출력
2. `git status`에서 `.env` 및 `.venv/`가 추적되지 않음(`.gitignore` 정상 적용)
3. 사용자 확인 기준 `.env`에 `UPSTAGE_API_KEY` 설정 완료

---

## 4. 완료 후 문서 최신화 계획

- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `2. 완료 체크리스트`의 `.env` / `.gitignore` 관련 항목 체크
- [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `8. 단계별 구현 순서`의 `STEP 1. 환경 준비`를 `[x]`로 업데이트
- 필요 시 [AGENTS.md](../AGENTS.md)의 현재 프로젝트 상태 최신화

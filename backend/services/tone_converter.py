import os
from pathlib import Path

from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_upstage import ChatUpstage

from prompts.templates import get_system_prompt

ROOT_ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(dotenv_path=ROOT_ENV_PATH)


def convert_tone(text: str, target_audience: str) -> str:
    """Upstage solar-pro4 모델을 호출해 업무 말투를 변환합니다."""
    if not os.getenv("UPSTAGE_API_KEY"):
        raise RuntimeError("UPSTAGE_API_KEY 환경 변수가 설정되어 있지 않습니다.")

    system_prompt = get_system_prompt(target_audience)
    chat = ChatUpstage(model="solar-pro4")
    response = chat.invoke(
        [
            SystemMessage(content=system_prompt),
            HumanMessage(content=text),
        ]
    )

    content = response.content
    if isinstance(content, str):
        return content.strip()
    return str(content).strip()

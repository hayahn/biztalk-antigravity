from typing import Literal

from pydantic import BaseModel, Field, field_validator

TargetAudience = Literal["boss", "colleague", "client", "team"]


class ConvertRequest(BaseModel):
    """말투 변환 요청 스키마."""

    text: str = Field(..., min_length=1, description="변환할 원문 텍스트")
    target_audience: TargetAudience = Field(
        ..., description="수신 대상 (boss, colleague, client, team)"
    )

    @field_validator("text")
    @classmethod
    def validate_non_blank_text(cls, value: str) -> str:
        """공백만 입력된 경우를 거부합니다."""
        if not value.strip():
            raise ValueError("변환할 내용을 입력해 주세요.")
        return value


class ConvertResponse(BaseModel):
    """말투 변환 응답 스키마."""

    converted_text: str
    target_audience: TargetAudience
    original_text: str

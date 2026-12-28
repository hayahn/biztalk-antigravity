const API_BASE = window.location.protocol === "file:" ? "http://localhost:8000" : "";

const targetButtons = document.querySelectorAll(".target-btn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const statusMessage = document.getElementById("statusMessage");
const copyFeedback = document.getElementById("copyFeedback");
const loadingIndicator = document.getElementById("loadingIndicator");

function selectTarget(selectedBtn) {
  targetButtons.forEach((btn) => {
    const isSelected = btn === selectedBtn;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });
  statusMessage.textContent = "";
}

function setLoading(isLoading) {
  loadingIndicator.hidden = !isLoading;
  convertBtn.disabled = isLoading;
  convertBtn.textContent = isLoading ? "변환 중..." : "변환하기";
}

async function convertTone() {
  const text = inputText.value.trim();
  const activeBtn = document.querySelector(".target-btn.active");
  const targetAudience = activeBtn?.dataset.target;

  statusMessage.textContent = "";
  copyFeedback.textContent = "";

  if (!targetAudience) {
    statusMessage.textContent = "수신 대상을 선택해 주세요.";
    return;
  }

  if (!text) {
    statusMessage.textContent = "변환할 원문을 입력해 주세요.";
    inputText.focus();
    return;
  }

  setLoading(true);
  outputText.value = "";
  copyBtn.disabled = true;

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target_audience: targetAudience }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "변환 요청 처리에 실패했습니다.");
    }

    outputText.value = data.converted_text || "";
    copyBtn.disabled = !outputText.value;
  } catch (error) {
    statusMessage.textContent =
      error.message || "변환 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  if (!outputText.value) {
    return;
  }

  try {
    await navigator.clipboard.writeText(outputText.value);
    copyFeedback.textContent = "복사했습니다.";
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 2000);
  } catch {
    statusMessage.textContent = "클립보드 복사에 실패했습니다. 직접 선택해 복사해 주세요.";
  }
}

targetButtons.forEach((btn) => {
  btn.addEventListener("click", () => selectTarget(btn));
});

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);

const questionInput = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const responseCard = document.getElementById("response-card");
const responseBody = document.getElementById("response-body");
const errorAlert = document.getElementById("error-alert");

function hideError() {
  errorAlert.classList.add("d-none");
  errorAlert.textContent = "";
}

function showError(message) {
  errorAlert.textContent = message;
  errorAlert.classList.remove("d-none");
}

function formatResponse(data) {
  return [
    `Summary: ${data.summary}`,
    `Recommended Exercises: ${data.recommendedExercises}`,
    `Red Flags: ${data.redFlags}`,
    `Sources: ${data.sources}`,
    `Confidence: ${data.confidence}`,
  ].join("\n\n");
}

askBtn.addEventListener("click", async () => {
  hideError();
  responseCard.classList.add("d-none");

  const question = questionInput.value;

  askBtn.disabled = true;
  askBtn.textContent = "Loading...";

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });

    const data = await response.json();

    if (!response.ok) {
      showError(data.error || "Request failed.");
      return;
    }

    responseBody.textContent = formatResponse(data);
    responseCard.classList.remove("d-none");
  } catch {
    showError("Could not connect to the server.");
  } finally {
    askBtn.disabled = false;
    askBtn.textContent = "Ask";
  }
});

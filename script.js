const speakBtn = document.getElementById("speak-btn");
const textInput = document.getElementById("text-input");
const statusEl = document.getElementById("status");

speakBtn.addEventListener("click", () => {
    const text = textInput.value.trim();

    if (!text) {
        alert("🚨 Please enter some text first!");
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);

    speech.onstart = () => {
        statusEl.textContent = "🎶 Speaking...";
    };

    speech.onend = () => {
        statusEl.textContent = "✅ Done!";
    };

   
    window.speechSynthesis.speak(speech);
});

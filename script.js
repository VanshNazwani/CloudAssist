
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(text, className) {
    const message = document.createElement("div");

    message.classList.add("message", className);
    message.textContent = text;

    chatMessages.appendChild(message);
}

function sendSuggestion(button) {
    userInput.value = button.textContent.trim();
    sendMessage();
}

function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user-message");

    userInput.value = "";

    // Temporary response until AWS Bedrock is connected.
    addMessage(
        "CloudAssist AI will be connected to Amazon Bedrock in the next step.",
        "bot-message"
    );
}

userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

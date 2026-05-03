function sendMessage() {
    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user-message");

    let botReply = getBotResponse(message);
    
    setTimeout(function() {
        addMessage(botReply, "bot-message");
    }, 500);

    input.value = "";
}

function addMessage(text, className) {
    let chatBox = document.getElementById("chatBox");

    let messageDiv = document.createElement("div");
    messageDiv.className = className;
    messageDiv.innerHTML = text;

    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(userMessage) {
    let msg = userMessage.toLowerCase();

    if (msg === "hi" || msg === "hello" || msg === "hey") {
        return "Hello! 😊 How can I help you today?";
    }
    else if (msg.includes("how are you")) {
        return "I am doing great! Thanks for asking.";
    }
    else if (msg.includes("your name")) {
        return "My name is Smart RuleBot 🤖.";
    }
    else if (msg.includes("help")) {
        return "You can ask me:<br>✅ hi<br>✅ how are you<br>✅ your name<br>✅ time<br>✅ course<br>✅ bye";
    }
    else if (msg.includes("time")) {
        let time = new Date().toLocaleTimeString();
        return "Current time is: " + time;
    }
    else if (msg.includes("course")) {
        return "This chatbot is created for the Rule-Based Chatbot task using HTML, CSS, and JavaScript.";
    }
    else if (msg === "bye" || msg === "goodbye") {
        return "Goodbye! Have a nice day 👋";
    }
    else {
        return "Sorry, I don't understand that. Type <b>help</b> to see what I can answer.";
    }
}
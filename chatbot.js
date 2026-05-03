const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=================================");
console.log(" Welcome to Rule-Based Chatbot ");
console.log(" Type 'bye' to exit");
console.log("=================================");

rl.setPrompt("You: ");
rl.prompt();

rl.on("line", function (input) {
    const userInput = input.toLowerCase().trim();

    if (userInput === "hi" || userInput === "hello" || userInput === "hey") {
        console.log("Bot: Hello! How can I help you?");
    }
    else if (userInput === "how are you") {
        console.log("Bot: I am fine. Thank you for asking!");
    }
    else if (userInput === "what is your name") {
        console.log("Bot: My name is RuleBot.");
    }
    else if (userInput === "what can you do") {
        console.log("Bot: I can answer simple questions using predefined rules.");
    }
    else if (userInput === "help") {
        console.log("Bot: You can ask me: hi, how are you, what is your name, what can you do, bye.");
    }
    else if (userInput === "bye" || userInput === "goodbye") {
        console.log("Bot: Goodbye! Have a nice day.");
        rl.close();
        return;
    }
    else {
        console.log("Bot: Sorry, I do not understand your question.");
    }

    rl.prompt();
});2
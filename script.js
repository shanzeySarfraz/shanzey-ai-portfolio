function sendMessage() {

    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const userMessage = input.value.trim();

    if (userMessage === "") {
        return;
    }

    // Show user's message
    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.textContent = userMessage;

    chatBox.appendChild(userDiv);

    // Generate response
    const response = getAIResponse(userMessage);

    // Show assistant response
    const botDiv = document.createElement("div");
    botDiv.className = "bot-message";
    botDiv.textContent = response;

    chatBox.appendChild(botDiv);

    // Clear input
    input.value = "";

    // Scroll to latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}


function getAIResponse(message) {

    const question = message.toLowerCase();


    if (
        question.includes("who are you") ||
        question.includes("who is shanzey") ||
        question.includes("about shanzey")
    ) {
        return "I'm Shanzey's AI Assistant. Shanzey Sarfraz is an Electrical Engineering student at FAST-NUCES, Islamabad, interested in AI engineering, automation, software development, and intelligent systems.";
    }


    if (
        question.includes("project") ||
        question.includes("projects")
    ) {
        return "Shanzey has worked on projects including Movie Matcher AI, PromptSmith DSPy Optimizer, and QueryMind Text-to-SQL.";
    }


    if (
        question.includes("skill") ||
        question.includes("skills")
    ) {
        return "Shanzey's skills include Python, AI Engineering, Prompt Engineering, DSPy, FastAPI, Git & GitHub, HTML, CSS, and JavaScript.";
    }


    if (
        question.includes("education") ||
        question.includes("study") ||
        question.includes("university")
    ) {
        return "Shanzey is studying Electrical Engineering at FAST-NUCES, Islamabad.";
    }


    if (
        question.includes("ai") ||
        question.includes("artificial intelligence")
    ) {
        return "Shanzey is particularly interested in AI engineering, AI agents, automation, prompt engineering, and intelligent systems.";
    }


    return "I can tell you about Shanzey's education, skills, projects, and AI engineering interests. Try asking me one of those!";
}
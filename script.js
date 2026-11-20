// HTML elements gannawa
const userinput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatArea = document.querySelector(".chat-area");

// Send message function
async function sendMessage() {

    let message = userinput.value.trim();

    // Empty message check
    if (message === "") {
        return;
    }

    // Welcome message remove
    const welcome = document.querySelector(".welcome");

    if (welcome) {
        welcome.remove();
    }

    // User message
    let userMessage = document.createElement("div");

    userMessage.classList.add("user-message");
    userMessage.textContent = message;

    chatArea.appendChild(userMessage);

    // AI message
    let aiMessage = document.createElement("div");

    aiMessage.classList.add("ai-message");
    aiMessage.textContent = "Thinking...";

    chatArea.appendChild(aiMessage);

    // Clear input
    userinput.value = "";

    chatArea.scrollTop = chatArea.scrollHeight;

    // Get AI response
    try {

        let reply = await getAIResponse(message);

        // Markdown format
        let formattedReply = marked.parse(reply);

        // Clean HTML
        aiMessage.innerHTML = DOMPurify.sanitize(formattedReply);

    } catch (error) {

        aiMessage.textContent = "Sorry! Something went wrong.";

        console.error(error);

    }

    chatArea.scrollTop = chatArea.scrollHeight;
}


// Send button
sendBtn.addEventListener("click", sendMessage);


// Enter key
userinput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
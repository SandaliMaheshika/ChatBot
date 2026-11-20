// html elements gannwa...
const userinput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatArea = document.querySelector(".chat-area");
const welcome = document.querySelector(".welcome");

//send message...
function sendMessage() {
    let message = userinput.value.trim();

    //check empty message...
    if (message === "") {
        return;
    }

    // remove welcome message...
    if (welcome) {
        welcome.remove();
    }

    //create user message...
    let userMessage = document.createElement("div");

    userMessage.classList.add("user-message");
    userMessage.textContent = message;
    chatArea.appendChild(userMessage);
    chatArea.scrollTop = chatArea.scrollHeight;

    //clear input...
    userinput.value = "";

}


// Send Button Click karnwa...
sendBtn.addEventListener("click", sendMessage);


// Enter Key eken click wenwa...
userinput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});




// Send message function
async function sendMessage() {

    let message = userinput.value.trim();

    // Empty message check
    if (message === "") {
        return;
    }

    // Remove welcome message
    if (welcome) {
        welcome.remove();
    }

    // User message display
    let userMessage = document.createElement("div");

    userMessage.classList.add("user-message");
    userMessage.textContent = message;

    chatArea.appendChild(userMessage);

    // AI message container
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

        aiMessage.textContent = reply;

    } catch (error) {

        aiMessage.textContent = "Sorry! Something went wrong.";

    }

    chatArea.scrollTop = chatArea.scrollHeight;
}
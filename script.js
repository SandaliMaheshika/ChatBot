// HTML elements gannawa
const userinput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatArea = document.querySelector(".chat-area");

// Chat History Elements
const newChatBtn = document.getElementById("newChatBtn");
const chatHistoryList = document.getElementById("chatHistoryList");

// Chat data load karanawa
let chats = JSON.parse(localStorage.getItem("myChats")) || [];

// Current chat ID
let currentChatId = null;


// Chats save karana function
function saveChats() {

    localStorage.setItem("myChats", JSON.stringify(chats));

}


// Recent Chats display karana function
// Recent Chats Display
function renderChatHistory() {

    chatHistoryList.innerHTML = "";

    // Messages thiyena chats witharak gannawa
    let savedChats = chats.filter(function(chat) {
        return chat.messages.length > 0;
    });

    savedChats.forEach(function(chat) {

        let chatItem = document.createElement("button");

        chatItem.classList.add("history-item");
        chatItem.textContent = chat.title;

        // Active chat eka highlight karanawa
        if (chat.id === currentChatId) {
            chatItem.classList.add("active");
        }

        chatItem.addEventListener("click", function() {
            openChat(chat.id);
            renderChatHistory();
        });

        chatHistoryList.appendChild(chatItem);

    });

}


// New Chat create karana function
function createNewChat() {

    currentChatId = Date.now();

    let newChat = {
        id: currentChatId,
        title: "New Chat",
        messages: []
    };

    chats.unshift(newChat);

    saveChats();
    renderChatHistory();

    chatArea.innerHTML = `
        <div class="welcome">
            <h1>How can I help you?</h1>
            <p>Ask me anything. I'm here to help.</p>
        </div>
    `;

}

// New Chat Button Click
newChatBtn.addEventListener("click", function() {

    createNewChat();

});



// Send Message Function
async function sendMessage() {

    let message = userinput.value.trim();

    if (message === "") {
        return;
    }

    // Current chat ekak nathnam aluth chat ekak hadanawa
    if (currentChatId === null) {
        createNewChat();
    }

    // Current chat eka hoyanawa
    let currentChat = chats.find(function(chat) {
        return chat.id === currentChatId;
    });

    // Welcome message remove
    const welcome = document.querySelector(".welcome");

    if (welcome) {
        welcome.remove();
    }

    // User message display
    let userMessage = document.createElement("div");

    userMessage.classList.add("user-message");
    userMessage.textContent = message;

    chatArea.appendChild(userMessage);

    // User message save
    currentChat.messages.push({
        role: "user",
        text: message
    });

    // First message eka chat title ekata gannawa
    if (currentChat.messages.length === 1) {
        currentChat.title = message.substring(0, 30);
        renderChatHistory();
    }

    saveChats();

    // AI message display
    let aiMessage = document.createElement("div");

    aiMessage.classList.add("ai-message");
    aiMessage.textContent = "Thinking...";

    chatArea.appendChild(aiMessage);

    userinput.value = "";

    chatArea.scrollTop = chatArea.scrollHeight;

    // Gemini AI response
    try {

        let reply = await getAIResponse(message);

        let formattedReply = marked.parse(reply);

        aiMessage.innerHTML = DOMPurify.sanitize(formattedReply);

        // AI response save
        currentChat.messages.push({
            role: "ai",
            text: reply
        });

        saveChats();

    } catch (error) {

        aiMessage.textContent = "Sorry! Something went wrong.";

        console.error(error);

    }

    chatArea.scrollTop = chatArea.scrollHeight;
}



// Send button
sendBtn.addEventListener("click", sendMessage);


// Enter key
userinput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});


// Old Chat Open Karana Function
function openChat(chatId) {

    // Select karapu chat eka hoyanawa
    let selectedChat = chats.find(function(chat) {
        return chat.id === chatId;
    });

    if (!selectedChat) {
        return;
    }

    // Current chat ID update karanawa
    currentChatId = chatId;

    // Chat area clear karanawa
    chatArea.innerHTML = "";

    // Old messages display karanawa
    selectedChat.messages.forEach(function(message) {

        let messageDiv = document.createElement("div");

        if (message.role === "user") {

            messageDiv.classList.add("user-message");
            messageDiv.textContent = message.text;

        } else {

            messageDiv.classList.add("ai-message");

            let formattedReply = marked.parse(message.text);

            messageDiv.innerHTML =
                DOMPurify.sanitize(formattedReply);

        }

        chatArea.appendChild(messageDiv);

    });

    // Scroll to bottom
    chatArea.scrollTop = chatArea.scrollHeight;

}

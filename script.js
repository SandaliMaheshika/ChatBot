// html elements gannwa...
const userinput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatArea = document.getElementById(".chat-area");
const welcome = document.getElementById(".welcome");

//send message...
function sendMessage(){
    let message = userinput.value.trim();

    //check empty message...
    if(message === ""){
        return;
    }

    // remove welcome message...
    if(welcome){
        welcome.remove();
    }

    //create user message...
    let userMessage = document.createElement("div");

    userMessage.classList.add("user-message");
    userMessage.textContent = message;
    chatArea.appendChild(userMessage);

    //clear input...
    userinput.value = "";

}

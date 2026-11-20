// html elements gannwa...
const userinput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatArea = document.querySelector(".chat-area");
const welcome = document.querySelector(".welcome");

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
    chatArea.scrollTop = chatArea.scrollHeight;

    //clear input...
    userinput.value = "";

}


// Send Button Click karnwa...
sendBtn.addEventListener("click", sendMessage);


// Enter Key eken click wenwa...
userinput.addEventListener("keydown", function(event){

    if(event.key === "Enter"){
        sendMessage();
    }

});

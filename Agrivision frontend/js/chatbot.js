const chatMessages =
document.getElementById("chatMessages");

const userInput =
document.getElementById("userInput");

const sendBtn =
document.getElementById("sendBtn");

const voiceBtn =
document.getElementById("voiceBtn");

const speakerBtn =
document.getElementById("speakerBtn");

const clearChatBtn =
document.getElementById("clearChatBtn");

const downloadChatBtn =
document.getElementById("downloadChatBtn");

const imageUpload =
document.getElementById("imageUpload");

const typingBox =
document.getElementById("typingBox");

const toast =
document.getElementById("toast");

const toastMessage =
document.getElementById("toastMessage");

const pageLoader =
document.getElementById("pageLoader");

const scrollTopBtn =
document.getElementById("scrollTopBtn");

let totalChats = 0;

let totalQuestions = 0;

let imagesAnalyzed = 0;

let selectedRating = 0;

window.addEventListener("load", () => {

    const loader = document.getElementById("pageLoader");

    if (loader) {

        loader.style.display = "none";

    }

});

function showToast(message){

    toastMessage.textContent = message;

    toast.classList.remove("hidden");

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

        toast.classList.add("hidden");

    },3000);

}

sendBtn.addEventListener("click",sendMessage);

userInput.addEventListener("keydown",(event)=>{

    if(event.key==="Enter" && !event.shiftKey){

        event.preventDefault();

        sendMessage();

    }

});

function sendMessage(){

    const text = userInput.value.trim();

    if(text===""){

        showToast("Please enter your question.");

        return;

    }

    addUserMessage(text);

    userInput.value="";

    typingBox.classList.remove("hidden");

    setTimeout(()=>{

        typingBox.classList.add("hidden");

        generateAIResponse(text);

    },1800);

}
function addUserMessage(message){

    const div =

    document.createElement("div");

    div.className =

    "message user-message fade-in";

    div.innerHTML = `

    <div class="message-avatar">

        <i class="fa-solid fa-user"></i>

    </div>

    <div class="message-content">

        <h4>You</h4>

        <p>${message}</p>

        <span class="message-time">

            ${new Date().toLocaleTimeString([],{

                hour:"2-digit",

                minute:"2-digit"

            })}

        </span>

    </div>

    `;

    chatMessages.appendChild(div);

    chatMessages.scrollTop =

    chatMessages.scrollHeight;

    totalQuestions++;

    updateStatistics();

}

function generateAIResponse(question){

    let response =

    "I can help you with crop recommendations, fertilizer guidance, irrigation planning, disease detection, weather forecasting and market price analysis.";

    const q =

    question.toLowerCase();

    if(q.includes("crop")){

        response =

        "Based on soil, weather and season analysis, I can recommend suitable crops. After backend integration, recommendations will be generated using AI models.";

    }

    else if(

        q.includes("fertilizer")

    ){

        response =

        "Balanced fertilizer application depends on soil nutrients and crop stage. The backend AI engine will recommend the optimal fertilizer and dosage.";

    }

    else if(

        q.includes("disease") ||

        q.includes("leaf")

    ){

        response =

        "Upload a crop image to identify diseases. Once connected to the backend, AgriVision AI will analyze the image and suggest treatment.";

    }

    else if(

        q.includes("weather")

    ){

        response =

        "Weather forecasts will be fetched from live APIs to provide irrigation schedules and farming recommendations.";

    }

    else if(

        q.includes("market") ||

        q.includes("price")

    ){

        response =

        "Market Intelligence will provide live mandi prices, AI price prediction and the best market to sell your crops.";

    }

    else if(

        q.includes("irrigation") ||

        q.includes("water")

    ){

        response =

        "Smart Irrigation uses soil moisture, weather and crop information to calculate water requirements and irrigation timing.";

    }

    setTimeout(()=>{

        addAIMessage(response);

    },400);

}

function addAIMessage(message){

    const div =

    document.createElement("div");

    div.className =

    "message ai-message fade-in";

    div.innerHTML = `

    <div class="message-avatar">

        <i class="fa-solid fa-robot"></i>

    </div>

    <div class="message-content">

        <h4>AgriVision AI</h4>

        <p>${message}</p>

        <span class="message-time">

            ${new Date().toLocaleTimeString([],{

                hour:"2-digit",

                minute:"2-digit"

            })}

        </span>

    </div>

    `;

    chatMessages.appendChild(div);

    chatMessages.scrollTop =

    chatMessages.scrollHeight;

    totalChats++;

    updateHistory(message);

    updateStatistics();

}
function updateStatistics(){

    document.getElementById("totalChats").textContent =

    totalChats;

    document.getElementById("totalQuestions").textContent =

    totalQuestions;

    document.getElementById("imagesAnalyzed").textContent =

    imagesAnalyzed;

}

function updateHistory(message){

    const history =

    document.getElementById("historyList");

    const item =

    document.createElement("div");

    item.className =

    "history-item fade-in";

    item.innerHTML = `

    <div class="history-icon">

        <i class="fa-solid fa-comments"></i>

    </div>

    <div class="history-info">

        <h4>AI Conversation</h4>

        <p>${message.substring(0,60)}...</p>

    </div>

    <span>

        ${new Date().toLocaleDateString()}

    </span>

    `;

    history.prepend(item);

    while(history.children.length>5){

        history.removeChild(

            history.lastElementChild

        );

    }

}

imageUpload.addEventListener("change",(event)=>{

    const file =

    event.target.files[0];

    if(!file){

        return;

    }

    imagesAnalyzed++;

    updateStatistics();

    addUserMessage(

        "📷 Uploaded image: " +

        file.name

    );

    typingBox.classList.remove("hidden");

    setTimeout(()=>{

        typingBox.classList.add("hidden");

        addAIMessage(

            "Image received successfully. After backend integration, I will identify crop diseases, nutrient deficiencies and recommend appropriate treatments."

        );

        showToast(

            "Image uploaded successfully."

        );

    },1800);

});

voiceBtn.addEventListener("click",()=>{

    showToast(

        "Voice input will be available after Speech Recognition integration."

    );

});

speakerBtn.addEventListener("click",()=>{

    const messages =

    document.querySelectorAll(

        ".ai-message .message-content p"

    );

    if(messages.length===0){

        showToast(

            "No AI response available."

        );

        return;

    }

    const lastText =

    messages[messages.length-1]

    .textContent;

    if("speechSynthesis" in window){

        const speech =

        new SpeechSynthesisUtterance(

            lastText

        );

        speech.lang="en-US";

        window.speechSynthesis.speak(speech);

    }

    else{

        showToast(

            "Speech synthesis is not supported."

        );

    }

});
clearChatBtn.addEventListener("click",()=>{

    chatMessages.innerHTML = `

    <div class="message ai-message fade-in">

        <div class="message-avatar">

            <i class="fa-solid fa-robot"></i>

        </div>

        <div class="message-content">

            <h4>AgriVision AI</h4>

            <p>

                Chat cleared successfully. Ask me anything about crops, diseases, fertilizers, irrigation, weather or market prices.

            </p>

            <span class="message-time">

                Just Now

            </span>

        </div>

    </div>

    `;

    showToast(

        "Chat history cleared."

    );

});


downloadChatBtn.addEventListener("click",()=>{

    const messages =

    document.querySelectorAll(

        ".message"

    );

    let report =

    "AGRIVISION AI CHAT EXPORT\n\n";

    messages.forEach(message=>{

        const sender =

        message.querySelector("h4").textContent;

        const text =

        message.querySelector("p").textContent;

        report +=

        sender +

        ":\n" +

        text +

        "\n\n";

    });

    const blob =

    new Blob(

        [report],

        {

            type:"text/plain"

        }

    );

    const url =

    URL.createObjectURL(blob);

    const link =

    document.createElement("a");

    link.href = url;

    link.download =

    "AgriVision_AI_Chat.txt";

    link.click();

    URL.revokeObjectURL(url);

    showToast(

        "Chat exported successfully."

    );

});

document.querySelectorAll(".quick-btn")

.forEach(button=>{

    button.addEventListener("click",()=>{

        userInput.value =

        button.textContent.trim();

        sendMessage();

    });

});

document.querySelectorAll(".rating-btn")

.forEach(button=>{

    button.addEventListener("click",()=>{

        document

        .querySelectorAll(".rating-btn")

        .forEach(btn=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        selectedRating =

        button.dataset.rating;

    });

});

document

.getElementById("submitFeedback")

.addEventListener("click",()=>{

    const feedback =

    document

    .getElementById("feedbackText")

    .value

    .trim();

    if(

        selectedRating===0

    ){

        showToast(

            "Please select a rating."

        );

        return;

    }

    showToast(

        "Thank you for your feedback."

    );

    document

    .getElementById("feedbackText")

    .value="";

    document

    .querySelectorAll(".rating-btn")

    .forEach(btn=>{

        btn.classList.remove("active");

    });

    selectedRating = 0;

});
window.addEventListener("scroll",()=>{

    if(window.scrollY>250){

        scrollTopBtn.classList.add("show");

    }

    else{

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

window.addEventListener("online",()=>{

    showToast("Internet Connected");

});

window.addEventListener("offline",()=>{

    showToast("Internet Disconnected");

});

document.addEventListener("keydown",(event)=>{

    if(event.ctrlKey && event.key==="Enter"){

        event.preventDefault();

        sendMessage();

    }

    if(event.key==="Escape"){

        userInput.value="";

    }

});

const chatbotSettings={

    voice:true,

    imageUpload:true,

    exportChat:true,

    notifications:true,

    aiAssistant:true

};

localStorage.setItem(

    "chatbotSettings",

    JSON.stringify(chatbotSettings)

);

window.addEventListener("beforeunload",()=>{

    localStorage.setItem(

        "lastChatSession",

        new Date().toLocaleString()

    );

});

console.table({

    module:"AI Agriculture Assistant",

    version:"1.0",

    frontend:"Ready",

    backend:"Pending",

    aiModel:"Gemini/OpenAI",

    status:"Running"

});

/*

Future Backend APIs

POST /api/chat

POST /api/chat/image

POST /api/chat/voice

GET  /api/chat/history

POST /api/chat/export

POST /api/chat/feedback

*/

window.addEventListener("error",(event)=>{

    console.error(

        "Chatbot Module Error:",

        event.message

    );

});

console.log("--------------------------------");

console.log("AgriVision AI");

console.log("Agriculture Chatbot Loaded");

console.log("Frontend Version : 1.0");

console.log("AI Assistant : Ready");

console.log("Status : Running");

console.log("--------------------------------");
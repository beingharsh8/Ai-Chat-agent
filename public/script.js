// JavaScript for Ai-chat agent//

const input = document.querySelector("input");
const button = document.querySelector("#sendb");
const chatbox = document.querySelector(".reply-box");
const aibox = document.querySelector(".ai-reply");
const userbox = document.querySelector(".user-reply");

async function process() {
    const message = input.value;
    if (message.trim() === "") {
        return;
    }
    input.value = "";
    console.log(message);
    const div = document.createElement("div")
    div.className = "user-reply";

    chatbox.appendChild(div);

    div.innerText = 'You: ' + message;

    const aidiv = document.createElement("div")
    aidiv.className = "ai-reply";
    chatbox.appendChild(aidiv);
    aidiv.innerText = 'AI: ' + "Thinking...";

    const response = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    })
    const data = await response.json();
    aidiv.innerText = 'AI: ' + data;
    console.log(data);
};

button.addEventListener("click", () => {
    process();
});

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        process();
    }
});
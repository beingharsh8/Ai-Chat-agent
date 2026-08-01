const input = document.querySelector("input");
const button = document.querySelector(".sendb");
const chatBox = document.getElementById("chat-box");

button.addEventListener("click", async() => {
    const message = input.value;

    console.log(message);

    const div = document.createElement("div");
    chatBox.innerHTML += `You: ${message}`;

    div.innerText = "AI: Thinking...";
    chatBox.appendChild(div);
    input.value = "";

    const response = await
    fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message

        })
    });
    const reply = await response.text();

    div.innerText = "AI: " + reply;
});




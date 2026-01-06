function send() {
    let input = document.getElementById("input");
    let msg = input.value;
    if (msg === "") return;

    addMessage(msg, "user");

    fetch("/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({message: msg})
    })
    .then(res => res.json())
    .then(data => addMessage(data.reply, "bot"));

    input.value = "";
}

function addMessage(text, sender) {
    let div = document.createElement("div");
    div.className = sender;
    div.innerText = text;
    document.getElementById("messages").appendChild(div);
}

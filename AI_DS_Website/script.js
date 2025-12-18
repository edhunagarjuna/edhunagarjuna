// Welcome message
function showMessage() {
    alert("Welcome to AI & DS Department Website!");
}

// Contact form submit
function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let msg = document.getElementById("msg").value;
    if(name && email && msg){
        alert("Thanks " + name + ", we received your message!");
    } else {
        alert("Please fill all fields!");
    }
    return false;
}

// Simple AI Chatbot
function chat() {
    let input = document.getElementById("userInput").value.toLowerCase();
    let reply = "Sorry, I don't understand.";

    if (input.includes("hod")) {
        reply = "The HOD is Dr. A. Kumar.";
    } else if (input.includes("ai")) {
        reply = "AI stands for Artificial Intelligence.";
    } else if (input.includes("department")) {
        reply = "This is the AI & DS Department of Indra Ganesan College.";
    } else if (input.includes("program")) {
        reply = "We offer B.Tech in AI & Data Science, 4-year duration.";
    } else if (input.includes("projects")) {
        reply = "We have AI chatbots, attendance prediction, sentiment analysis, etc.";
    } else if (input.includes("research")) {
        reply = "Our faculty publishes papers on ML, Deep Learning, Data Mining.";
    }

    document.getElementById("botReply").innerText = reply;
}

console.log("JS loaded!");

const data = [
    {name:"Alice", year:"II Year", batch:"AI & DS"},
    {name:"Bob", year:"III Year", batch:"AI & DS"}
];

const list = document.getElementById('studentList');
data.forEach(student => {
    const li = document.createElement('li');
    li.textContent = `${student.name} - ${student.year}`;
    list.appendChild(li);
});

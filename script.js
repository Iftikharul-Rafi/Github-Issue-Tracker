function login() {

    let user = document.getElementById("username").value
    let pass = document.getElementById("password").value

    if (user === "admin" && pass === "admin123") {
        window.location = "issues.html"
    } else {
        alert("Wrong credentials")
    }

}

let allIssues = []

function loadIssues() {

    fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")

        .then(res => res.json())

        .then(data => {

            allIssues = data.data

            displayIssues(allIssues)

        })

}



if (document.getElementById("issues-container")) {
    loadIssues()
}
let searchInput = document.getElementById("search");

if (searchInput) {
    searchInput.addEventListener("keypress", function (event) {

        if (event.key === "Enter") {
            searchIssue();
        }

    });
}

function displayIssues(list) {

    let container = document.getElementById("issues-container")

    container.innerHTML = ""

    document.getElementById("count").innerText = list.length + " Issues"

    list.forEach(issue => {

        let card = document.createElement("div")

        card.className = "card " + issue.status.toLowerCase()

        let statusIcon = "";

        if (issue.status.toLowerCase() === "open") {
            statusIcon = `<img src="assets/Open-Status.png" alt="">`
        } else {
            statusIcon = `<img src="assets/closed.png" alt="">`
        }

        let assignee = issue.assignee ? issue.assignee : "Unassigned";
        let date = new Date(issue.createdAt).toLocaleDateString()

        card.innerHTML = `

<div class="card-top">

<span class="status-icon">
${statusIcon}
</span>

<span class="priority ${issue.priority.toLowerCase()}">${issue.priority}</span>

</div>

<h3 class="title">${issue.title}</h3>

<p class="desc">${issue.description}</p>

<div class="tags">
<span class="tag bug"> <img src="assets/BugDroid.png" alt="">BUG</span>
<span class="tag help"> <img src="assets/Lifebuoy.png" alt="">HELP WANTED</span>
</div>

<div class="card-footer">
<p>#${issue.id} by ${issue.author}</p>
<p>Assignee: ${assignee}</p>
<p>${date}</p>
</div>

`

        card.onclick = function () {
            openModal(issue)
        }

        container.appendChild(card)

    })

}


function setActive(button) {

    let tabs = document.querySelectorAll(".tab")

    tabs.forEach(tab => {
        tab.classList.remove("active")
    })

    button.classList.add("active")

}

function showAll(button) {

    setActive(button)

    displayIssues(allIssues)

}

function showOpen(button) {

    setActive(button)

    let open = allIssues.filter(i => i.status.toLowerCase() == "open")

    displayIssues(open)

}

function showClosed(button) {

    setActive(button)

    let closed = allIssues.filter(i => i.status.toLowerCase() == "closed")

    displayIssues(closed)

}

function searchIssue() {

    let text = document.getElementById("search").value

    fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=" + text)

        .then(res => res.json())

        .then(data => {

            displayIssues(data.data)

        })

}

function openModal(issue) {

    document.getElementById("modal").style.display = "flex"

    document.getElementById("modal-title").innerText = issue.title

    let statusText = issue.status === "closed" ? "Closed" : "Opened";

    document.getElementById("modal-status").innerText = statusText;

    document.getElementById("modal-desc").innerText = issue.description

    document.getElementById("modal-author").innerText = issue.author

    document.getElementById("modal-priority").innerText = issue.priority

    let date = new Date(issue.createdAt).toLocaleDateString()

    document.getElementById("modal-date").innerText = date

    let assignee = issue.assignee ? issue.assignee : "Unassigned";

    document.getElementById("modal-assignee").innerText = assignee;

}

function closeModal() {

    document.getElementById("modal").style.display = "none"

}
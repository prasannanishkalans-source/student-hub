function addNote() {

    let title = document.getElementById("noteTitle").value;
    let content = document.getElementById("noteContent").value;

    if (title === "" || content === "") {
        alert("Please enter title and notes!");
        return;
    }

    let note = document.createElement("div");

    note.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
    `;

    document.getElementById("notesList").appendChild(note);

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";

}
function addTask() {

    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value;

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.textContent = task;

    document.getElementById("tasksList").appendChild(li);

    taskInput.value = "";

}

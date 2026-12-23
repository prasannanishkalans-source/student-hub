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
function addSchedule() {
    alert("Timetable function is working!");

    let day = document.getElementById("dayInput").value;
    let subject = document.getElementById("subjectInput").value;
    let time = document.getElementById("timeInput").value;

    if (day === "" || subject === "" || time === "") {
        alert("Please fill all fields!");
        return;
    }

    let schedule = document.createElement("div");

    schedule.textContent = day + " | " + time + " | " + subject;

    document.getElementById("scheduleList").appendChild(schedule);

    document.getElementById("dayInput").value = "";
    document.getElementById("subjectInput").value = "";
    document.getElementById("timeInput").value = "";

}

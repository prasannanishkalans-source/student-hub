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

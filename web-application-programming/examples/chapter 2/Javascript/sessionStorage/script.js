const note = document.getElementById("note");

// 1. Load saved text if the page was refreshed
note.value = sessionStorage.getItem("draft") || "";

// 2. Save text every time you type
note.addEventListener("input", () => {
  sessionStorage.setItem("draft", note.value);
});

// 3. Clear note and delete from sessionStorage
function clearNote() {
  note.value = "";
  sessionStorage.removeItem("draft");
}
// ================== DATA ==================
let task = JSON.parse(localStorage.getItem("tasks")) || [];

// ================== DOM ==================
const taskInput = document.getElementById("taskinp");
const taskList = document.querySelector(".task-list");
const newTaskBtn = document.getElementById("newTask");
const progress = document.getElementById("progress");
const number = document.getElementById("number");

// ================== ADD TASK ==================
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") return;

    task.push({
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveAndUpdate();
}

// ================== UPDATE TASK UI ==================
function updateTask() {
    taskList.innerHTML = "";

    task.forEach((item, index) => {
        const li = document.createElement("li");
        li.className = "task-item";
        if (item.completed) li.classList.add("completed");

        // checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.completed;
        checkbox.addEventListener("change", () => toggleTask(index));

        // text
        const span = document.createElement("span");
        span.textContent = item.text;

        // delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "✖";
        delBtn.className = "delete-btn";
        delBtn.addEventListener("click", () => removeTask(index));

        li.append(checkbox, span, delBtn);
        taskList.appendChild(li);
    });

    updateProgress();
}

// ================== TOGGLE COMPLETE ==================
function toggleTask(index) {
    task[index].completed = !task[index].completed;
    saveAndUpdate();
}

// ================== REMOVE TASK ==================
function removeTask(index) {
    task.splice(index, 1);
    saveAndUpdate();
}

// ================== PROGRESS BAR ==================
function updateProgress() {
    const completed = task.filter(t => t.completed).length;
    const total = task.length;

    number.textContent = `${completed} / ${total}`;

    const percent = total === 0 ? 0 : (completed / total) * 100;
    progress.style.width = percent + "%";

    if (total > 0 && completed === total) {
        celebrate(); // 🎉 crackers animation
    }
}

// ================== LOCAL STORAGE ==================
function saveAndUpdate() {
    localStorage.setItem("tasks", JSON.stringify(task));
    updateTask();
}

// ================== EVENT ==================
newTaskBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addTask();
});

// ================== CONFETTI / CRACKERS ==================
function celebrate() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            `hsl(${Math.random() * 360}, 100%, 50%)`;

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 3000);
    }
}

// ================== INIT ==================
updateTask();

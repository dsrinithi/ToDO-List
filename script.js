// =============================
// Load Tasks
// =============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// =============================
// Initial Load
// =============================

displayTasks();
updateCounter();

// =============================
// Add Task
// =============================

function addTask() {

    let input = document.getElementById("taskInput");
    let category = document.getElementById("category");
    let priority = document.getElementById("priority");
    let dueDate = document.getElementById("dueDate");

    let text = input.value.trim();

    if (text === "") {

        showToast("Please Enter a Task");

        return;

    }

    let task = {

        id: Date.now(),

        text: text,

        category: category.value,

        priority: priority.value,

        dueDate: dueDate.value,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    updateCounter();

    showToast("Task Added Successfully");

    input.value = "";

    dueDate.value = "";

}

// =============================
// Display Tasks
// =============================

function displayTasks() {

    let list = document.getElementById("taskList");

    let empty = document.getElementById("emptyState");

    let search = document.getElementById("searchInput").value.toLowerCase();

    list.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        let matchSearch = task.text.toLowerCase().includes(search);

        if (currentFilter === "completed") {

            return task.completed && matchSearch;

        }

        if (currentFilter === "pending") {

            return !task.completed && matchSearch;

        }

        return matchSearch;

    });

    if (filteredTasks.length === 0) {

        empty.style.display = "block";

    } else {

        empty.style.display = "none";

    }

    filteredTasks.forEach(task => {

        let li = document.createElement("li");

        if (task.completed) {

            li.classList.add("completed");

        }

        let priorityColor = "";

        if (task.priority === "High") {

            priorityColor = "priority-high";

        } else if (task.priority === "Medium") {

            priorityColor = "priority-medium";

        } else {

            priorityColor = "priority-low";

        }

        li.innerHTML = `

        <div class="task-details">

            <div class="task-title">

                ${task.text}

            </div>

            <div class="task-info">

                <span>📂 ${task.category}</span>

                <span class="${priorityColor}">

                    ${task.priority}

                </span>

                <span>

                    📅 ${task.dueDate || "No Date"}

                </span>

            </div>

        </div>

        <div class="actions">

            <button class="edit-btn" onclick="editTask(${task.id})">
    ✏
                </button>

                <button class="complete-btn" onclick="toggleTask(${task.id})">
                    ✔
                </button>

                <button class="delete-btn" onclick="deleteTask(${task.id})">
                    🗑
                </button>

        </div>

        `;

        list.appendChild(li);

    });

}

// =============================
// Search
// =============================

document

.getElementById("searchInput")

.addEventListener("keyup", displayTasks);

// =============================
// Filter
// =============================

function setFilter(filter) {

    currentFilter = filter;

    displayTasks();

}

// =============================
// Save Local Storage
// =============================

function saveTasks() {

    localStorage.setItem(

        "tasks",

        JSON.stringify(tasks)

    );

}

// =============================
// Edit Task
// =============================
function editTask(id) {

    let task = tasks.find(task => task.id === id);

    let newTask = prompt("Edit Task", task.text);

    if (newTask === null) return;

    newTask = newTask.trim();

    if (newTask === "") {

        showToast("Task Cannot Be Empty");

        return;

    }

    task.text = newTask;

    saveTasks();

    displayTasks();

    showToast("Task Updated Successfully");

}

// =============================
// Complete / Pending
// =============================
function toggleTask(id) {

    tasks.forEach(task => {

        if (task.id === id) {

            task.completed = !task.completed;

        }

    });

    saveTasks();

    updateCounter();

    displayTasks();

}

// =============================
// Delete Task
// =============================
function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {

        return;

    }

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    updateCounter();

    displayTasks();

    showToast("Task Deleted");

}

// =============================
// Counter
// =============================
function updateCounter() {

    let total = tasks.length;

    let completed = tasks.filter(task => task.completed).length;

    let pending = total - completed;

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;

    document.getElementById("pendingTasks").innerText = pending;

}

// =============================
// Toast Notification
// =============================
function showToast(message) {

    let toast = document.getElementById("toast");

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}

// =============================
// Dark Mode
// =============================
function toggleDarkMode() {

    document.body.classList.toggle("dark");

    localStorage.setItem(

        "darkMode",

        document.body.classList.contains("dark")

    );

}

if (localStorage.getItem("darkMode") === "true") {

    document.body.classList.add("dark");

}

// =============================
// Enter Key Support
// =============================
document.getElementById("taskInput")

.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTask();

    }

});
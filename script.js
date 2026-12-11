
// Select HTML elements for accesing in js
const taskInput = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");

const totalCount = document.querySelector("#total-count");
const completedCount = document.querySelector("#completed-count");
const pendingCount = document.querySelector("#pending-count");

const emptyMessage = document.querySelector("#empty-message");

const filterButtons = document.querySelectorAll(".filter-btn");

// Application data
let tasks = [];
let currentFilter = "all";


// Add a task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter any task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    saveTasks();
    renderTasks();
}


// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }
    else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-left">

                <input
                    type="checkbox"
                    class="task-checkbox"
                    ${task.completed ? "checked" : ""}
                    aria-label="Mark task completed"
                >

                <span class="task-text"></span>

            </div>

            <button class="delete-btn">Delete</button>
        `;

        // Add task text safely
        li.querySelector(".task-text").textContent = task.text;

        // Select checkbox and delete button
        const checkbox = li.querySelector(".task-checkbox");
        const deleteBtn = li.querySelector(".delete-btn");

        // Checkbox event
        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        // Delete event
        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskList.appendChild(li);
    });

    // Show or hide empty message
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    updateStats();
}


// Complete or uncomplete a task
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
    renderTasks();
}


// Delete a task
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}


// Update statistics
function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;
}


// Filter tasks
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        renderTasks();
    });
});


// Save tasks in localStorage
function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// Load tasks from localStorage
function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {

        try {
            const parsedTasks = JSON.parse(savedTasks);

            tasks = Array.isArray(parsedTasks)
                ? parsedTasks
                : [];
        }
        catch (error) {
            console.error("Could not load tasks:", error);
            tasks = [];
        }
    }
}


// Add button event
addBtn.addEventListener("click", addTask);


// Enter key event
taskInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        addTask();
    }
});


// Initialize application
loadTasks();
renderTasks();

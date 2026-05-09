let allTasks = [];
let currentFilter = "all";

window.onload = function () {
    loadTasks();
    
    // Auto-resize textarea
    const textarea = document.getElementById("description");
    textarea.addEventListener("input", function() {
        this.style.height = "auto";
        this.style.height = (this.scrollHeight) + "px";
    });
    
    // Allow 'Enter' to submit task
    document.getElementById("title").addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            addTask();
        }
    });
};

async function loadTasks() {
    try {
        const response = await fetch("/tasks");
        allTasks = await response.json();
        applyCurrentFilter();
        updateStats();
    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

function updateStats() {
    const total = allTasks.length;
    const completed = allTasks.filter(t => t.completed).length;
    const pending = total - completed;
    
    document.getElementById("task-stats").textContent = 
        `${completed} completed \u2022 ${pending} pending`;
}

function displayTasks(tasks) {
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <i class="ph ph-clipboard-text empty-icon"></i>
                <h3>No tasks found</h3>
                <p>You're all caught up! Enjoy your day or add a new task above.</p>
            </div>
        `;
        return;
    }

    // Process tasks in reverse to show latest added first visually if desired
    // Here we stick to chronological as backend returns, but can easily be reversed via slice().reverse() if needed.
    
    tasks.forEach(task => {
        const isCompleted = task.completed;
        const checkIcon = isCompleted ? '<i class="ph-bold ph-check"></i>' : '';
        
        taskList.innerHTML += `
            <div class="task-card ${isCompleted ? "completed" : ""}" id="task-${task.id}">
                <div class="task-checkbox">
                    <button class="check-btn" onclick="toggleComplete(${task.id})" title="${isCompleted ? 'Mark as pending' : 'Mark as completed'}">
                        ${checkIcon}
                    </button>
                </div>
                <div class="task-content">
                    <h3 class="task-title">${escapeHTML(task.title)}</h3>
                    ${task.description ? `<p class="task-desc">${escapeHTML(task.description)}</p>` : ''}
                </div>
                <div class="task-actions">
                    <button class="icon-btn edit" onclick="editTask(${task.id})" title="Edit Task">
                        <i class="ph ph-pencil-simple"></i>
                    </button>
                    <button class="icon-btn delete" onclick="deleteTask(${task.id})" title="Delete Task">
                        <i class="ph ph-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
}

// Utility to prevent XSS
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag])
    );
}

async function addTask() {
    const titleInput = document.getElementById("title");
    const descInput = document.getElementById("description");
    const title = titleInput.value.trim();
    const description = descInput.value.trim();

    if (!title) {
        titleInput.focus();
        titleInput.parentElement.parentElement.style.borderColor = "var(--danger)";
        setTimeout(() => {
            titleInput.parentElement.parentElement.style.borderColor = "var(--border-color)";
        }, 1500);
        return;
    }

    try {
        await fetch("/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                description
            })
        });

        titleInput.value = "";
        descInput.value = "";
        descInput.style.height = "auto";
        titleInput.focus();

        loadTasks();
    } catch (error) {
        console.error("Error adding task:", error);
    }
}

async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const taskElement = document.getElementById(`task-${id}`);
        if (taskElement) {
            taskElement.style.opacity = '0';
            taskElement.style.transform = 'scale(0.95)';
            taskElement.style.transition = 'all 0.2s ease-out';
        }
        
        await fetch(`/tasks/${id}`, {
            method: "DELETE"
        });

        setTimeout(loadTasks, 200);
    } catch (error) {
        console.error("Error deleting task:", error);
    }
}

async function toggleComplete(id) {
    try {
        await fetch(`/tasks/${id}/complete`, {
            method: "PATCH"
        });

        loadTasks();
    } catch (error) {
        console.error("Error toggling task completion:", error);
    }
}

async function editTask(id) {
    const task = allTasks.find(t => t.id === id);
    if (!task) return;

    const newTitle = prompt("Edit title:", task.title);
    if (newTitle === null || newTitle.trim() === "") return;

    const newDescription = prompt("Edit description:", task.description);
    if (newDescription === null) return;

    try {
        await fetch(`/tasks/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: newTitle.trim(),
                description: newDescription.trim()
            })
        });

        loadTasks();
    } catch (error) {
        console.error("Error editing task:", error);
    }
}

function filterTasks(filter) {
    currentFilter = filter;
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`filter-${filter}`).classList.add('active');
    
    applyCurrentFilter();
}

function applyCurrentFilter() {
    if (currentFilter === "all") {
        displayTasks(allTasks);
    } else if (currentFilter === "completed") {
        displayTasks(allTasks.filter(task => task.completed));
    } else {
        displayTasks(allTasks.filter(task => !task.completed));
    }
}
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

function renderTask(text) {
    if (!text) return;

    const li = document.createElement('li');
    
    li.innerHTML = `
        <div class="task-main">
            <input type="checkbox" class="toggle-check">
            <span class="task-text">${text}</span>
        </div>
        <div class="actions">
            <button class="btn-action update-btn">Update</button>
            <button class="btn-action delete-btn">Delete</button>
        </div>
    `;

    const checkbox = li.querySelector('.toggle-check');
    const taskText = li.querySelector('.task-text');
    const updateBtn = li.querySelector('.update-btn');
    const deleteBtn = li.querySelector('.delete-btn');

    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed');
    });

    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    updateBtn.addEventListener('click', () => {
        if (updateBtn.innerText === "Update") {
            const currentVal = taskText.innerText;
            taskText.innerHTML = `<input type="text" class="edit-input" value="${currentVal}">`;
            updateBtn.innerText = "Save";
            updateBtn.style.background = "#d1fae5";
            updateBtn.style.color = "#065f46";
            
            const editField = taskText.querySelector('.edit-input');
            editField.focus();
        } else {
            const newVal = taskText.querySelector('.edit-input').value.trim();
            if (newVal !== "") {
                taskText.innerText = newVal;
                updateBtn.innerText = "Update";
                updateBtn.style.background = "#fff3cd";
                updateBtn.style.color = "#856404";
            }
        }
    });

    taskList.appendChild(li);
}

addBtn.addEventListener('click', () => {
    renderTask(taskInput.value.trim());
    taskInput.value = ""; 
});

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
});

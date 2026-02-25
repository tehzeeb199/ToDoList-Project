const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

let editTodo = null;

// Add / Update Todo
const addTodo = () => {

    const inputText = inputBox.value.trim();

    if (inputText.length <= 0) {
        alert("You must write something in your to do");
        return;
    }

    // ✅ EDIT MODE
    if (editTodo !== null) {
        editTodo.querySelector("p").innerText = inputText;

        editTodo = null;
        addBtn.value = "Add";
        inputBox.value = "";
        return;
    }

    // ✅ CREATE NEW TODO
    const li = document.createElement("li");
    const p = document.createElement("p");

    p.innerText = inputText;
    li.appendChild(p);

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("btn", "editBtn");
    li.appendChild(editBtn);

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.classList.add("btn", "deleteBtn");
    li.appendChild(deleteBtn);

    todoList.appendChild(li);

    inputBox.value = "";
};

// Update (Edit / Delete)
const updateTodo = (e) => {

    if (e.target.classList.contains("deleteBtn")) {
        e.target.parentElement.remove();
    }

    if (e.target.classList.contains("editBtn")) {
        editTodo = e.target.parentElement;
        inputBox.value = editTodo.querySelector("p").innerText;

        addBtn.value = "Update";
        inputBox.focus();
    }
};

addBtn.addEventListener('click', addTodo);
todoList.addEventListener('click', updateTodo);
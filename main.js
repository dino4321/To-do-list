const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

 // Add Task
addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();

   
    if (taskText === "") {
        alert('Please enter a task!');
        return;
    }

    // create Li
    const li = document.createElement('li');
    li.textContent = taskText;

    // create complete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✔';
    completeBtn.style.marginRight = '5px';
    
    // create Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'x';

    // add event to the complete button
    completeBtn.addEventListener('click', () => {
    li.classList.toggle('completed');
    });

    // add event to the delete button
    deleteBtn.addEventListener('click', () => {
    li.remove();
    });

    // add button inside the li
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    // add li to ui
    taskList.appendChild(li); 

    // clear input field
    taskInput.value = '';
});
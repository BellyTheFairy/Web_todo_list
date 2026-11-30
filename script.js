let addButton = document.querySelector("#button")
let input = document.querySelector("#input1")
let tasks = document.getElementById("tasks")
let compTasks = document.getElementById("complited-task")
let uncompTasks = document.getElementById("uncomplited-task")
let counter_complited = 0;
let counter_uncomplited = 0;
let currentEditingRow = null;

function closeEdit(rowElement) {
    if (!rowElement) return;

    let taskText = rowElement.querySelector('.task-text');
    let checkMark = rowElement.querySelector('.check-mark');
    let editButton = rowElement.querySelector('.edit-btn');
    let delButton = rowElement.querySelector('.del-btn');
    let inputEdit = rowElement.querySelector('.edit-input');
    let buttonSave = rowElement.querySelector('.save-btn');

    if (taskText && inputEdit) taskText.innerText = inputEdit.value;
    if (checkMark) checkMark.style.display = 'inline';
    if (editButton) editButton.style.display = 'inline';
    if (delButton) delButton.style.display = 'inline';
    if (buttonSave) buttonSave.remove();
    if (inputEdit) inputEdit.remove();

    currentEditingRow = null;
}

function showText(){
    let task = document.createElement('div')
    task.className = 'task-row'
    tasks.append(task)

    let checkMark = document.createElement('input')
    checkMark.type = 'checkbox'
    checkMark.className = 'check-mark'
    task.append(checkMark)
    
    checkMark.addEventListener('click', function(){
        taskText.classList.toggle('checked')
        if (checkMark.checked){
            compTasks.innerText = ++counter_complited
            uncompTasks.innerText = --counter_uncomplited
        }
        else{
            compTasks.innerText = --counter_complited
            uncompTasks.innerText = ++counter_uncomplited
        }
    })

    let taskText = document.createElement('p')
    taskText.className = 'task-text'
    taskText.innerText = input.value
    task.append(taskText)
    
    ++counter_uncomplited 
    uncompTasks.innerText = counter_uncomplited

    let delButton = document.createElement('button')
    delButton.innerText = 'Delete'
    delButton.className = 'del-btn'
    task.append(delButton)
    
    delButton.addEventListener('click', function(){
        task.style.display = 'None';
        
        if (currentEditingRow === task) {
            currentEditingRow = null;
        }

        if(taskText.classList.contains("checked")){
            compTasks.innerText = --counter_complited
        }
        else{
            uncompTasks.innerText = --counter_uncomplited
        }
    })

    let editButton = document.createElement('button')
    editButton.innerText = 'Edit'
    editButton.className = 'edit-btn'
    task.append(editButton)

    editButton.addEventListener('click', function(){
        if (currentEditingRow && currentEditingRow !== task) {
            closeEdit(currentEditingRow);
        }

        if (currentEditingRow === task) return;

        currentEditingRow = task;

        checkMark.style.display = 'None';
        editButton.style.display = 'None';
        delButton.style.display = 'None';

        let inputEdit = document.createElement('input')
        inputEdit.className = 'edit-input'
        inputEdit.value = taskText.innerText;
        task.append(inputEdit)

        let buttonSave = document.createElement('button')
        buttonSave.innerText = "Save"
        buttonSave.className = 'save-btn'
        task.append(buttonSave)

        buttonSave.addEventListener('click', function(){
            taskText.innerText = inputEdit.value
            checkMark.style.display = 'inline';
            editButton.style.display = 'inline';
            delButton.style.display = 'inline';
            buttonSave.style.display = 'None';
            inputEdit.style.display = 'None'
            
            currentEditingRow = null;
        })

    })

    input.value = ''
}

addButton.addEventListener("click", showText) 

input.addEventListener('keydown', function(event) {
    if(event.key === 'Enter'){
        showText();
    }
})

const form = document.querySelector('#form');
const taskInput = document.querySelector('#taskInput');
const tasksList = document.querySelector('#tasksList');
const emptyList =document.querySelector('#emptyList');

let tasks = [];

if(localStorage.getItem('tasks')){
   tasks = JSON.parse(localStorage.getItem('tasks'));
   tasks.forEach((task) => renderTask(task));
}



checkEmptyList();

form.addEventListener('submit', addTask);
tasksList.addEventListener('click', deleteTask)
tasksList.addEventListener('click', doneTask);

 function addTask(event) {
   //Отменяем отправку формы, методом preventDefault который позволяет отменить дефолтное поведение элемента
    event.preventDefault();
    // Достаем текст из поля ввода
    const taskText = taskInput.value;

    const newTask = {
        id: Date.now(),
        text: taskText,
        done: false 
    };

    tasks.push(newTask);
    saveToLocalStorage();

    renderTask(newTask);

    // Очищаем поле ввода и возвращаем на него фокус
    taskInput.value = '';
    taskInput.focus();

    checkEmptyList();
}

function deleteTask(event) {

    if(event.target.dataset.action !== 'delete') return;

        const parrentNode = event.target.closest('.list-group-item');

        const id  = Number(parrentNode.id);

        //Находим индекс задачи в массиве
        //const index = tasks.findIndex((task) =>  task.id === id);
        //Удаляем задачу через splice - как по мне легче осуществить
        //tasks.splice(index, 1);

        //Удаляем задачу из localeStorage через фильтрацию массива метод filter работает как forEach проверяя каждый элемент
        tasks = tasks.filter((task) => task.id !== id)

        saveToLocalStorage();

         
        //Удаляем задачу из разметки 
        parrentNode.remove();

        checkEmptyList();
}

function doneTask(event) {
    //Проверяем что клик был по кнопке "задача выполнена"
    if(event.target.dataset.action !== 'done') return;

        const parrentNodeDone = event.target.closest('.list-group-item');

        //Определяем id задачи 
        const id = Number(parrentNodeDone.id);
    
        const task = tasks.find((task) => task.id === id)

        task.done = !task.done;

        saveToLocalStorage();


        const taskTitle = parrentNodeDone.querySelector('.task-title');
        taskTitle.classList.toggle('task-title--done');
    
}

function checkEmptyList() {
    if(tasks.length === 0){
        const emptyListHTML = `<li id="emptyList" class="list-group-item empty-list">
					<img src="./img/leaf.svg" alt="Empty" width="48" class="mt-3">
					<div class="empty-list__title">Список дел пуст</div>
				</li>`;
        tasksList.insertAdjacentHTML('afterbegin', emptyListHTML);
    }

    if(tasks.length > 0){
        const emptyListEl = document.querySelector('#emptyList');
        emptyListEl ? emptyListEl.remove() : null;
    }
}

function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTask(task){
    const cssClass = task.done ? 'task-title task-title--done' : 'task-title';

    // формируем разметку задачи
    const taskHTML = `
                <li id = "${task.id}" class="list-group-item d-flex justify-content-between task-item">
					<span class="${cssClass}">${task.text}</span>
					<div class="task-item__buttons">
						<button type="button" data-action="done" class="btn-action">
							<img src="./img/tick.svg" alt="Done" width="18" height="18">
						</button>
						<button type="button" data-action="delete" class="btn-action">
							<img src="./img/cross.svg" alt="Done" width="18" height="18">
						</button>
					</div>
				</li>`;

    //Добавить разметку на стр 
    tasksList.insertAdjacentHTML('beforeend', taskHTML);
}
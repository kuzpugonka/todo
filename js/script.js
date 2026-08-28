const todoControl = document.querySelector(".todo-control");
const headerInput = document.querySelector(".header-input");
const todoList = document.querySelector(".todo-list");
const todoCompleted = document.querySelector(".todo-completed");

// Ключ для localStorage
const STORAGE_KEY = "todo-data";

// Загружаем данные из localStorage или создаём пустой массив
let toDoData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const saveToStorage = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(toDoData));
};

const render = () => {
  //отрисует блок-массив
  todoList.innerHTML = "";
  todoCompleted.innerHTML = "";

  toDoData.forEach((item) => {
    const li = document.createElement("li");

    li.classList.add("todo-item");
    li.innerHTML =
      '<span class="text-todo">' +
      item.text +
      "</span>" +
      '<div class="todo-buttons">' +
      '	<button class="todo-remove"></button>' +
      '	<button class="todo-complete"></button>' +
      "</div>";

    if (item.completed) {
      todoCompleted.append(li);
    } else {
      todoList.append(li);
    }

    li.querySelector(".todo-complete").addEventListener("click", () => {
      item.completed = !item.completed;
      saveToStorage();
      render();
    });

    li.querySelector(".todo-remove").addEventListener("click", () => {
      toDoData = toDoData.filter((task) => task.id !== item.id);
      saveToStorage();
      render(); // перерисовываем, чтобы всё было согласовано
    });
  });
};

todoControl.addEventListener("submit", (e) => {
  // отмена стандарного поведения
  e.preventDefault();

  const text = headerInput.value.trim();
  if (text !== "") {
    const newToDo = {
      id: Date.now(), // уникальный идентификатор
      text: text,
      completed: false,
    };

    toDoData.push(newToDo);
    saveToStorage();
    headerInput.value = ""; // очищение поля ввода

    render();
  } else {
    headerInput.placeholder = "Заполните название задачи";
  }
});
// Первоначальная отрисовка
render();

const items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
	const savedTasks = localStorage.getItem("tasks");

	if (!savedTasks) {
		return [...items];
	}

	try {
		const parsedTasks = JSON.parse(savedTasks);
		return Array.isArray(parsedTasks) ? parsedTasks : [...items];
	} catch {
		return [...items];
	}
}

function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	let previousText = item;
	textElement.textContent = item;

	deleteButton.addEventListener("click", () => {
		clone.remove();
		saveTasks(getTasksFromDOM());
	});

	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent.trim();
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		saveTasks(getTasksFromDOM());
	});

	editButton.addEventListener("click", () => {
		previousText = textElement.textContent;
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("keydown", (event) => {
		if (event.key === "Enter") {
			event.preventDefault();
			textElement.blur();
		}
	});

	textElement.addEventListener("blur", () => {
		const updatedText = textElement.textContent.replace(/\s+/g, " ").trim();

		if (!updatedText) {
			textElement.textContent = previousText;
		} else {
			textElement.textContent = updatedText;
			previousText = updatedText;
		}

		textElement.setAttribute("contenteditable", "false");
		saveTasks(getTasksFromDOM());
	});

	return clone;
}

function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemsNamesElements.forEach((element) => {
		tasks.push(element.textContent);
	});

	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

const initialTasks = loadTasks();

initialTasks.forEach((item) => {
	const newItem = createItem(item);
	listElement.append(newItem);
});

formElement.addEventListener("submit", (event) => {
	event.preventDefault();

	const taskText = inputElement.value.trim();

	if (!taskText) {
		inputElement.value = "";
		return;
	}

	const newItem = createItem(taskText);
	listElement.prepend(newItem);

	saveTasks(getTasksFromDOM());
	inputElement.value = "";
});

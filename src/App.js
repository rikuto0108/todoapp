import { TodoItemModel } from "./model/TodoItemModel.js";
import { TodoListModel } from "./model/TodoListModel.js";
import { element, render } from "./view/html-util.js";
import { TodoListView } from "./view/TodoListView.js";

console.log("App.js: loaded");
export class App {
  #todoListView = new TodoListView();
  #todoListModel = new TodoListModel([]);

  #formSubmitHandler;
  #modelChangeHandler;

  handleAdd(title) {
    this.#todoListModel.addTodo(new TodoItemModel({title, completed: false}));
  }

  handleUpdate({ id, completed }) {
    this.#todoListModel.updateTodo({ id, completed });
  }

  handleDelete({ id }) {
    this.#todoListModel.deleteTodo({ id });
  }
  mount() {
    const formElement = document.getElementById('js-form');
    const inputElement = document.getElementById('js-form-input');
    const containerElement = document.getElementById('js-todo-list');
    const jsTodoCountElement = document.getElementById('js-todo-count');
    this.#modelChangeHandler = () => {
      const todoItems = this.#todoListModel.getTodoItems();
      const todoListElement = this.#todoListView.createElement(todoItems, {
        onUpdateTodo: ({ id, completed }) => {
          this.handleUpdate({ id, completed })
        },
        onDeleteTodo: ({ id }) => {
          this.handleDelete({ id })
        }
      })
      render(todoListElement, containerElement);
      const todoItemCount = this.#todoListModel.getTotalCount();
      jsTodoCountElement.textContent = `Todoアイテム数：${todoItemCount}`;
    }
    this.#todoListModel.onChange(this.#modelChangeHandler);
    this.#formSubmitHandler = (e) => {
      e.preventDefault();
      if (!inputElement.value) return;
      this.handleAdd(inputElement.value);
      inputElement.value = "";
    }
    formElement.addEventListener('submit', this.#formSubmitHandler);
  }

  unmount() {
    const formElement = document.getElementById('js-form');
    if (this.#formSubmitHandler) {
      formElement.removeEventListener("submit", this.#formSubmitHandler);
    }
    if (this.#modelChangeHandler) {
      this.#todoListModel.offChange(this.#modelChangeHandler);
    }
  }
}
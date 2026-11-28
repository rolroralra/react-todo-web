export class Todo {
  constructor({ id, content = "", isDone = false, date = Date.now() }) {
    this.id = id;
    this.content = content;
    this.isDone = isDone;
    this.date = date;
  }

  isEqualTo(otherTodo) {
    return (
      this.id === otherTodo.id &&
      this.content === otherTodo.content &&
      this.isDone === otherTodo.isDone &&
      this.date === otherTodo.date
    );
  }

  static equal(todo1, todo2) {
    return (
      todo1.id === todo2.id &&
      todo1.content === todo2.content &&
      todo1.isDone === todo2.isDone &&
      todo1.date === todo2.date
    );
  }
}

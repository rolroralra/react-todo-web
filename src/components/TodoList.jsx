import "./TodoList.css";
import TodoItem from "./TodoItem";
import { useContext, useMemo, useState } from "react";
import TodoStats from "./TodoStats";
import { TodoStateContext } from "../App";

const TodoList = () => {
  const todos = useContext(TodoStateContext);
  const [searchInput, setSearchInput] = useState("");

  const onChangeSearchInput = (e) => {
    setSearchInput(e.target.value);
  };

  const filteredTodos = useMemo(() => {
    const keyword = searchInput.trim().toLowerCase();
    if (!keyword) {
      return todos;
    }
    return todos.filter((todo) => todo.content.toLowerCase().includes(keyword));
  }, [todos, searchInput]);

  return (
    <div className="TodoList">
      <h3>Todo List ✅</h3>
      <TodoStats todos={todos} />
      <input
        placeholder="검색어를 입력하세요..."
        onChange={onChangeSearchInput}
      />
      <div className="todos_wrapper">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  );
};

TodoList.propTypes = {};

export default TodoList;

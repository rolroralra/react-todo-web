import "./TodoList.css";
import TodoItem from "./TodoItem.jsx";
import { useMemo, useState } from "react";
import PropTypes from "prop-types";

const TodoList = ({ todos, onUpdateTodo, onDeleteTodo }) => {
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
      <h4>Todo List ✅</h4>
      <input
        placeholder="검색어를 입력하세요..."
        onChange={onChangeSearchInput}
      />
      <div className="todos_wrapper">
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onUpdateTodo={onUpdateTodo}
            onDeleteTodo={onDeleteTodo}
          />
        ))}
      </div>
    </div>
  );
};

TodoList.defaultProps = {
  todos: [],
};

TodoList.propTypes = {
  todos: PropTypes.array,
  onUpdateTodo: PropTypes.func.isRequired,
  onDeleteTodo: PropTypes.func.isRequired,
};

export default TodoList;

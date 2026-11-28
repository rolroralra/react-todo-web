import "./TodoItem.css";
import PropTypes from "prop-types";
import { toLocalDateTimeString } from "../utils/DateUtils";
import { memo } from "react";

const TodoItem = ({ todo, onUpdateTodo, onDeleteTodo }) => {
  const onCheckboxChange = (todoId, updateProps) => {
    onUpdateTodo(todoId, updateProps);
  };

  const onDeleteButtonClick = (todoId) => {
    onDeleteTodo(todoId);
  };

  return (
    <div className="TodoItem">
      <input
        type="checkbox"
        checked={todo.isDone}
        onChange={() => onCheckboxChange(todo.id, { isDone: !todo.isDone })}
      />
      <div className="content">{todo.content}</div>
      <div className="date">{toLocalDateTimeString(todo.date)}</div>
      <button onClick={() => onDeleteButtonClick(todo.id)}>삭제</button>
    </div>
  );
};

TodoItem.propTypes = {
  todo: PropTypes.object.isRequired,
  onUpdateTodo: PropTypes.func.isRequired,
  onDeleteTodo: PropTypes.func.isRequired,
};

export default memo(TodoItem);

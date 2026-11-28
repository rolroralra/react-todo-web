import "./TodoInput.css";
import { memo, useRef, useState } from "react";
import PropTypes from "prop-types";

const TodoInput = ({ onCreateTodo }) => {
  const [content, setContent] = useState("");

  const contentInputRef = useRef();

  const onChangeContent = (e) => {
    setContent(e.target.value);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  };

  const onSubmit = () => {
    if (!content.trim()) {
      alert("내용을 입력해주세요.");
      contentInputRef.current.focus();
      return;
    }

    onCreateTodo(content);

    setContent("");
  };

  return (
    <div className="TodoInput">
      <input
        ref={contentInputRef}
        value={content}
        placeholder="새로운 Todo..."
        onChange={onChangeContent}
        onKeyDown={onKeyDown}
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  );
};

TodoInput.propTypes = {
  onCreateTodo: PropTypes.func.isRequired,
};

export default memo(TodoInput, () => {
  return true;
});

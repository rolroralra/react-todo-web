import "./TodoInput.css";
import { memo, useRef, useState, useContext } from "react";
import { TodoDispatchContext } from "../App";

const TodoInput = () => {
  const { onCreateTodo } = useContext(TodoDispatchContext);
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

TodoInput.propTypes = {};

export default memo(TodoInput);

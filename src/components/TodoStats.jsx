import "./TodoStats.css";
import PropTypes from "prop-types";
import { useMemo } from "react";

const STAT_ITEMS = [
  { key: "total", label: "전체" },
  { key: "done", label: "완료" },
  { key: "notDone", label: "남음" },
];

const TodoStats = ({ todos = [] }) => {
  const { totalCount, doneCount, notDoneCount } = useMemo(() => {
    console.log("todo statistics calculation");
    const totalCount = todos.length;
    const doneCount = todos.filter((todo) => todo.isDone).length;
    const notDoneCount = totalCount - doneCount;

    return {
      totalCount,
      doneCount,
      notDoneCount,
    };
  }, [todos]);

  const counts = {
    total: totalCount,
    done: doneCount,
    notDone: notDoneCount,
  };
  const progress =
    totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  return (
    <div className="TodoStats">
      <div className="progress_header">
        <span>진행률</span>
        <span>
          {doneCount} / {totalCount} ({progress}%)
        </span>
      </div>
      <div className="progress_bar">
        <div className="progress_fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="stat_cards">
        {STAT_ITEMS.map(({ key, label }) => (
          <div key={key} className={`stat_card stat_card_${key}`}>
            <div className="stat_value">{counts[key]}</div>
            <div className="stat_label">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

TodoStats.propTypes = {
  todos: PropTypes.array,
};

export default TodoStats;

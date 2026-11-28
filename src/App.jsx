import "./App.css";
import Header from "./components/Header.jsx";
import TodoInput from "./components/TodoInput.jsx";
import TodoList from "./components/TodoList.jsx";
import { useReducer, useRef, useCallback, createContext, useMemo } from "react";

const mockDatas = [
  {
    id: 1,
    isDone: false,
    content: "리액트 공부하기",
    date: Date.now(),
  },
  {
    id: 2,
    isDone: false,
    content: "점심 먹기",
    date: Date.now(),
  },
  {
    id: 3,
    isDone: false,
    content: "운동하기",
    date: Date.now(),
  },
];

// eslint-disable-next-line react-refresh/only-export-components
export const TodoStateContext = createContext([]);
// eslint-disable-next-line react-refresh/only-export-components
export const TodoDispatchContext = createContext({});

class ActionType {
  static CREATE = Symbol("CREATE");
  static UPDATE = Symbol("UPDATE");
  static DELETE = Symbol("DELETE");
}

function reducer(state, action) {
  switch (action.type) {
    case ActionType.CREATE:
      return [action.data, ...state];
    case ActionType.UPDATE:
      return state.map((todo) =>
        todo.id === action.data.id ? { ...todo, ...action.data } : todo,
      );
    case ActionType.DELETE:
      return state.filter((todo) => todo.id !== action.data.id);
    default:
      return state;
  }
}

function App() {
  const [todos, dispatch] = useReducer(reducer, mockDatas);

  const idRef = useRef(todos.length + 1);

  const onCreateTodo = useCallback((content) => {
    dispatch({
      type: ActionType.CREATE,
      data: {
        id: idRef.current++,
        isDone: false,
        content: content,
        date: new Date().toUTCString(),
      },
    });
  }, []);

  const onUpdateTodo = useCallback((todoId, updateProps) => {
    dispatch({
      type: ActionType.UPDATE,
      data: {
        id: todoId,
        ...updateProps,
      },
    });
  }, []);

  const onDeleteTodo = useCallback((todoId) => {
    dispatch({
      type: ActionType.DELETE,
      data: {
        id: todoId,
      },
    });
  }, []);

  const memoizedDispatch = useMemo(() => {
    return { onCreateTodo, onUpdateTodo, onDeleteTodo };
  }, []);

  return (
    <div className="App">
      <Header />
      <TodoStateContext.Provider value={todos}>
        <TodoDispatchContext.Provider value={memoizedDispatch}>
          <TodoInput />
          <TodoList />
        </TodoDispatchContext.Provider>
      </TodoStateContext.Provider>
    </div>
  );
}

export default App;

App.defaultProps = {};

App.propTypes = {};

# react-todo-web

React와 Vite로 만든 간단한 Todo List 웹 애플리케이션입니다.
`useReducer`를 이용한 상태 관리와 컴포넌트 분리를 연습하기 위한 프로젝트입니다.

## 주요 기능

- Todo 추가: 입력 후 Enter 또는 `추가` 버튼 클릭 (빈 내용은 입력 불가)
- Todo 완료 처리: 체크박스로 완료 여부 토글
- Todo 삭제: `삭제` 버튼으로 항목 제거
- Todo 검색: 키워드로 대소문자 구분 없이 필터링

## 기술 스택

- React 19
- Vite 8
- ESLint

## 시작하기

```bash
npm install     # 의존성 설치
npm run dev     # 개발 서버 실행
npm run build   # 프로덕션 빌드 (dist/)
npm run preview # 빌드 결과 미리보기
npm run lint    # ESLint 검사
```

## 프로젝트 구조

```
src/
├── main.jsx              # 앱 진입점
├── App.jsx               # 전체 레이아웃 및 Todo 상태 관리 (useReducer)
└── components/
    ├── Header.jsx        # 오늘 날짜 표시
    ├── TodoInput.jsx     # 새 Todo 입력
    ├── TodoList.jsx      # Todo 목록 및 검색 (useMemo)
    └── TodoItem.jsx      # 개별 Todo 항목 (완료/삭제)
```

## 상태 관리

Todo 목록은 `App`에서 `useReducer`로 관리하며, 다음 세 가지 액션을 처리합니다.

| 액션 | 설명 |
| --- | --- |
| `CREATE` | 새 Todo를 목록 맨 앞에 추가 |
| `UPDATE` | `id`가 일치하는 Todo의 속성 변경 (예: `isDone`) |
| `DELETE` | `id`가 일치하는 Todo 삭제 |

하위 컴포넌트에는 `onCreateTodo`, `onUpdateTodo`, `onDeleteTodo` 콜백을 props로 전달합니다.

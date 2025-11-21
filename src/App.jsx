import './App.css'
import TodoTemplate from "./TodoTemplate.jsx";
import TodoInsert from "./TodoInsert.jsx";
import TodoList from "./TodoList.jsx";
import {useCallback, useRef, useState} from "react";

function App() {

    const [todos, setTodos] = useState([
        {
            id: 1,
            text: '리액트 스터디',
            checked: true,
        },
        {
            id: 2,
            text: 'TDD 스터디',
            checked: true,
        },
        {
            id: 3,
            text: '일정관리 앱만들기',
            checked: true,
        },
    ]);

    const nextId = useRef(4);

    const onInsert = useCallback(
        text => {
            setTodos(prevTodos =>
                prevTodos.concat({
                    id: nextId.current++,
                    text,
                    checked: false,
                })
            );
        }, []);

    const onRemove = useCallback(id => {
        setTodos(prevTodos =>
            prevTodos.filter((item) => item.id !== id));
    }, []);

    const onToggle = useCallback(id => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id ? {...todo, checked: !todo.checked} : todo
            )
        );
    }, []);

    return (
        <TodoTemplate>
            <TodoInsert onInsert={onInsert}/>
            <TodoList todos={todos} onRemove={onRemove} onToggle={onToggle}/>
        </TodoTemplate>
    )
}

export default App

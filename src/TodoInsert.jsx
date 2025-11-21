import {MdAdd} from 'react-icons/md';
import './TodoInsert.css'
import {useState} from "react";

const TodoInsert = ({onInsert}) => {

    const [value, setValue] = useState('');

    const onChange = (e) => {
        setValue(e.target.value);
    }

    const onSubmit = (e) => {
        onInsert(value);
        setValue('');
        e.preventDefault();
    }

    return (
        <form className="TodoInsert" onSubmit={onSubmit}>
            <input placeholder="할 일을 입력하세요" onChange={onChange} value={value}/>
            <button type="submit">
                <MdAdd/>
            </button>
        </form>
    );
}

export default TodoInsert;
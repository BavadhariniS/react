import React, { useState } from 'react'
import Input from './utils/Input'
export default function TodoList() {
    const [todo,setTodo]=useState([
        "swimming", "running"
    ])
    const [todoName,setTodoName]=useState("")
    function handleChange(e){
        setTodoName(e.target.value)
    }
    function handleAddTodo(){
        if(todoName.length>=1){
            setTodo(
                (prev)=>([...prev,todoName])
            )
            setTodoName("")
        }
    }

    function handleDelete(val){
        setTodo((prev)=>{
            const balTodo=prev.filter(item=>item!== val)
            return balTodo;
        })
    }

  return (
    <div className='todo-list'>
        {todo.map((val)=>(
            <button id="todo">
            <span>{val}</span>
            <span onClick={()=>handleDelete(val)}>
                <svg id='del' xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3-fill" viewBox="0 0 16 16">
                    <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
                </svg>
            </span>
            </button>
        ))}
        <div className='todo-form'>
            <label htmlFor="">To do</label>
            <input type="text" 
            value={todoName}
            onChange={handleChange}
            placeholder='enter todo'/>
            <button id='btn' onClick={handleAddTodo}>Add Todo</button>
        </div>
    </div>
  )
}

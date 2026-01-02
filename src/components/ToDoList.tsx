import React, { useState } from 'react'
const ToDoList = () => {
    const [count, setCount]=useState(0)as any
  return (
    <div>
      <h1>welcome to todolist</h1>
      <div>
        <h1>{count}</h1>
        <button onClick={()=>{setCount(count+1)}}>increase</button>
        <button onClick={()=>{setCount(0)}}>reset</button>
        <button onClick={()=>{setCount(count-1)}}>decrease</button>
      </div>
    </div>
  )
}

export default ToDoList


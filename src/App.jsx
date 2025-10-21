import { useState } from 'react';
import React from 'react';
import './App.css';

function App() {
  const [tasks,setTasks]=useState([]);
  const [news,setNews]=useState("");

  const addHandle=()=>{
    const trimmed=news.trim();
    if(trimmed){
      setTasks([...tasks,trimmed]);
      setNews("")
    }
  }
  const removeHandle=(indexRemove)=>{
    const result=tasks.filter((tasks,index)=>index !== indexRemove )
    setTasks(result)
  }
  const delAll=()=>{
    setTasks([])
  }
  return (
    <>
    <h1 className="five">To-Do-list</h1>
      <input type="text"  placeholder="Enter a list" onChange={(e)=>setNews(e.target.value)} className="three"></input>
   <button onClick={addHandle}className="one">Add</button>
   <button onClick={delAll} className="two">Delete</button>
   {tasks.map((task,index)=>(
    <div key={index}>
    {task}
    <button onClick={()=>removeHandle(index)} className="four">remove</button>
   </div>
   ))}
   
    </>
  );
}

export default App;

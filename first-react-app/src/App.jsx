import { useState } from 'react'

import './App.css'

function App() {
  const DATA = [
    { id: 1, title: "Learn React", done: false },
    { id: 2, title: "Read documentation", done: true },
    { id: 3, title: "Build a small project", done: false },
    { id: 4, title: "Push code to GitHub", done: true },
  ];
  const [tasks, setTasks] = useState(DATA);

  const [showAll, setShowAll] = useState(true);

  const filtreTasks = tasks.filter((task)=>{
    return !showAll || task.done
  });

  const counter = filtreTasks.length;
  
  const listTasks = filtreTasks.map((task)=>(
    <TaskItem key={task.id} task={task} toggleTask= {toggleTask} /> 
    
  ));

  function toggleTask(id){
    const updateTask = tasks.map((task)=>{
      if(task.id===id){
            return {
            ...task,
            done: !task.done,
        };
      }
      return task;
    });
    setTasks(updateTask);
  }

  function resetAll(){
    
    const resetTask = tasks.map((task)=>(
      {...task, done:false}
    ));
    setTasks(resetTask);
    setShowAll(false);
    
  }

  function TaskItem({task, toggleTask}){
    return <li key={ task.id } 
              style={{ color: task.done && 'green' , fontStyle: task.done && 'italic' }}
              onClick={()=>toggleTask(task.id)}>
      { task.title }</li>
  }

  return (
  <>
    <ul>
      {listTasks}
    </ul>
    <p>{counter} Items </p>

    <button onClick={()=>setShowAll(!showAll)}>{ showAll ? 'Show All' : 'Show only completed' }</button>

    <button onClick={()=>resetAll()} >Reset</button>
  </>
  )
}


export default App

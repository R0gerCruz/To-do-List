import Task from "./components/Task";
import AddTask from "./components/AddTask";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [tasks, setTask] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  function onClickTask(taskid) {
    const newTask = tasks.map((task) => {
      if (task.id === taskid) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTask(newTask);
  }
  
  function onDeleteTask(taskid) {
    const newTask = tasks.filter((task) => task.id != taskid);
    setTask(newTask);
  }

  function onAddTask(title, description) {
    const newTask = {
      id: uuidv4(),
      title,
      description,
      isCompleted: false,
    };
    setTask([...tasks, newTask]);
  }

  return (
    <div className="flex justify-center">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl font-bold text-center text-green-100">
          Gerenciador de Tarefas
        </h1>
        <AddTask onAddTask={onAddTask} tasks={tasks} />
        <Task
          tasks={tasks}
          onClickTask={onClickTask}
          onDeleteTask={onDeleteTask}
        />
      </div>
    </div>
  );
}

export default App;





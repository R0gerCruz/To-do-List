import { CheckIcon, ChevronRight, Trash2Icon } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import Seach from "./Seach";
import Filter from "./Filter";
   
const Task = ({ tasks, onClickTask, onDeleteTask }) => {
  const navigate = useNavigate();
  const [seach, setSeach] = useState("");
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("");

  function onSeeDetails(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/details?${query.toString()}`);
  }

  return (
    <>
      <ul className="space-y-4 bg-green-100 p-6 rounded-md">
        <Seach seach={seach} setSeach={setSeach} />
        <Filter
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
        />
        {tasks
          .filter((task) =>
            filter === "All"
              ? true
              : filter === "Completed"
              ? task.isCompleted
              : !task.isCompleted
          )
          .filter((task) =>
            task.title.toLowerCase().includes(seach.toLowerCase())
          )

          .sort((a, b) =>
            sort === "Asc"
              ? a.title.localeCompare(b.title)
              : b.title.localeCompare(a.title)
          )
          .map((task) => (
            <li key={task.id} className="flex gap-2">
              <button
                onClick={() => onClickTask(task.id)}
                className={`bg-green-600 w-full p-2 rounded-md text-left flex gap-2
             text-white`}
              >
                {task.title}
                {task.isCompleted && <CheckIcon />}
              </button>
              <button
                onClick={() => onSeeDetails(task)}
                className="bg-blue-600 p-2 rounded-md text-left text-white"
              >
                <ChevronRight />
              </button>
              <button
                onClick={() => onDeleteTask(task.id)}
                className="bg-red-600 p-2 rounded-md text-left text-white"
              >
                <Trash2Icon />
              </button>
            </li>
          ))}
      </ul>
    </>
  );
};

export default Task;

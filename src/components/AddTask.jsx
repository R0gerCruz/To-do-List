import React, { useState } from "react";
import InputAddTask from "./InputAddTask";

const AddTask = ({ onAddTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  return (
    <div className="bg-green-100 space-y-4 rounded-md flex flex-col p-6">
      <InputAddTask
        placeholder="Digete o titulo da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <InputAddTask
        placeholder="Digite a descrição da tarefa"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        onClick={() => {
          if (!title.trim() || !description.trim()) {
            return alert("Digite o titulo e a descrição da tarefa");
          }
          onAddTask(title, description);
          setTitle("");
          setDescription("");
        }}
        className="bg-green-800 rounded-md font-bold text-white p-2"
      >
        Adicionar Tarefa
      </button>
    </div>
  );
};

export default AddTask;

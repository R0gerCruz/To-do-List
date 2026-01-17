import React from "react";

const InputAddTask = (props) => {
  return (
    <input
      {...props}
      type="text"
      className="border rounded-md p-2 border-green-800"
    ></input>
  );
};

export default InputAddTask;

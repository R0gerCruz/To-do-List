import React from "react";
import ButtonFilter from "./ButtonFilter";

const Filter = ({ filter, setFilter, sort, setSort }) => {
  return (
    <div className="space-y-4 bg-green-100 rounded-md">
      <select
        className="w-full rounded-md border p-2 border-green-700 text-green-900 "
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      >
        <option value="All">Todas</option>
        <option value="Completed">Completas</option>
        <option value="Incompleted">Incompletas</option>
      </select>
      <div className="flex gap-2">
        <ButtonFilter onClick={() => setSort("Asc")}>
          Crescente
        </ButtonFilter>
        <ButtonFilter onClick={() => setSort("Des")}>Decrecente</ButtonFilter>
      </div>
    </div>
  );
};

export default Filter;

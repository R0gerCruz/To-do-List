const Seach = ({ seach, setSeach}) => {
  return (
    <div className=" gap-2 flex rounded-md w-full bg-green-100">
      <input
        type="text"
        value={seach}
        onChange={(event) => setSeach(event.target.value)}
        placeholder="Buscar tarefa"
        className="border w-full h-[50px] rounded-md p-1 border-green-800"
      />
    </div>
  );
};

export default Seach;

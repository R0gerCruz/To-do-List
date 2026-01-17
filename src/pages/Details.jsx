import { ChevronLeft } from "lucide-react";
import React from "react";
import { useNavigate, useSearchParams } from "react-router";

const Details = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="bg-green-700 w-screen h-screen flex justify-center">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-center relative">
          <h1 className="text-3xl font-bold text-center text-green-200">
            Detalhes de Tarefas
          </h1>
          <button
            onClick={() => navigate(-1)}
            className="text-white absolute left-0 top-0 bottom-0"
          >
            <ChevronLeft />
          </button>
        </div>
        <div className="bg-green-100 rounded-md p-6 ">
          <h2 className="text-green-700"> {title} </h2>
          <p className="text-green-700"> {description} </p>
        </div>
      </div>
    </div>
  );
};

export default Details;

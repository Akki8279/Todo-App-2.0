import { useEffect, useState } from "react";

function App() {
  const arr = JSON.parse(localStorage.getItem("alltodos")) || [];
  const [alltodo, setAlltodo] = useState(arr);
  const [todo, setTodo] = useState({ title: "", desc: "" });

  function addTodo() {
    if(!todo.title || !todo.desc){
      alert("Bhai kuch likh to phle.....");
      return
    }
    setAlltodo((prevVal) => [...prevVal, todo]);
  }
  useEffect(() => {
    localStorage.setItem("alltodos", JSON.stringify(alltodo));
  }, [alltodo]);

  function removeTodo(i) {
    const updatedTodos = alltodo.filter((_, index) => index !== i);
    setAlltodo(updatedTodos);
  }

  function clearAll() {
    localStorage.clear();
    setAlltodo([]);
  }

  return (
    <div className="bg-sky-400 w-screen h-screen overflow-x-hidden">
      <div className="m-2 flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bolder">Todo App</h1>
        <input
          onChange={(e) => {
            setTodo((prevVal) => ({ ...prevVal, title: e.target.value }));
          }}
          className="border py-1 px-4 rounded-2xl"
          type="text"
          placeholder="Enter todo title"
        />
        <input
          onChange={(e) => {
            setTodo((prevVal) => ({ ...prevVal, desc: e.target.value }));
          }}
          className="border py-1 px-4 rounded-2xl"
          type="text"
          placeholder="Enter todo description"
        />
        <div className="flex gap-2">
          <button
            onClick={addTodo}
            className="bg-amber-300 py-1 px-4 rounded-2xl cursor-pointer"
          >
            Add todo
          </button>
          <button
            onClick={clearAll}
            className="bg-amber-300 py-1 px-4 rounded-2xl cursor-pointer"
          >
            Clear All
          </button>
        </div>
      </div>
      <div className="w-full flex flex-col items-center">
        {alltodo.map((data, i) => (
          <div
            key={i}
            className="bg-sky-500 m-2 flex items-center justify-between gap-2 px-5 py-2 w-[80%] max-md:w-[90%]  rounded-2xl"
          >
            <div className="w-[80%] max-md:w-[50%]  break-words">
              <h1 className="text-2xl">{data.title}</h1>
              <p className="font-light">{data.desc}</p>
            </div>
            <button
              className="bg-amber-300 py-1 px-3 rounded-2xl cursor-pointer"
              onClick={() => {
                removeTodo(i);
              }}
            >
              Remove Todo
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

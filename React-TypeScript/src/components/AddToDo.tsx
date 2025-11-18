import { useState, type ChangeEvent, type FormEvent } from "react";
import { useTodos } from "../store/todos";

const AddToDo = () => {
  const [todo, setTodo] = useState("");

  const { handleAddTodo } = useTodos();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTodo(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleAddTodo(todo);
    setTodo("");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <input id="form-input" type="text" value={todo} onChange={(e) => handleChange(e)} />
      <button>Add</button>
    </form>
  );
};

export default AddToDo;

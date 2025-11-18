import { useTodos } from "../store/todos";

const ToDo = () => {
  const { todos } = useTodos();
  console.log(todos);

  const {toggleCheckbox, handleDelete} = useTodos();

  return (
    <div>
      <ul>
        {todos.map((todo) => {
          return (
            <li>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <input
                  className="checkbox"
                  type="checkbox"
                  id=""
                  checked={todo.completed}
                  onChange={() => toggleCheckbox(todo.id)}
                />
                <p className="todo" >{todo.task}</p>
              </div>
              {todo.completed && <button onClick={() => handleDelete(todo.id)}>Delete</button>}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ToDo;

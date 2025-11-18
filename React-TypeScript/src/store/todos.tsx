import { createContext, useContext, useState, type ReactNode } from "react";

type TodosProviderProps = {
  children: ReactNode;
};

type Todo = {
  id: string;
  task: string;
  completed: boolean;
  createdAt: Date;
};

type TodosContext = {
  todos: Todo[];
  handleAddTodo: (task: string) => void;
  toggleCheckbox: (id: string) => void;
  handleDelete: (id: string) => void;
};

export const todosContext = createContext<TodosContext | null>(null);

export const TodosProvider = ({ children }: TodosProviderProps) => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAddTodo = (task: string) => {
    setTodos((prev) => {
      const newTodos: Todo[] = [
        {
          id: crypto.randomUUID().slice(0, 8),
          task: task,
          completed: false,
          createdAt: new Date(),
        },
        ...prev,
      ];

      return newTodos;
    });
  };

  const toggleCheckbox = (id: string) => {
    setTodos((prev) => {
      let newTodos = prev.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            completed: !todo.completed,
          };
        }
        return todo;
      });
      return newTodos;
    });
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => {
      let filteredTodos = prev.filter((todo) => todo.id !== id);
      return filteredTodos;
    });
  };

  return (
    <todosContext.Provider
      value={{ todos, handleAddTodo, toggleCheckbox, handleDelete }}
    >
      {children}
    </todosContext.Provider>
  );
};

export const useTodos = () => {
  const todosConsumer = useContext(todosContext);

  if (!todosConsumer) {
    throw new Error("useTodos used outside the provider");
  }

  return todosConsumer;
};

/* ReactNode is a generic type that covers a wide range of possible children types, including JSX elements, strings, and other React components. */

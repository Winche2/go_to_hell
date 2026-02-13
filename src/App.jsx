import { useState } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState(""); // состояние для сообщения

  function addTask() {
    if (input.trim() === "") return;

    const newTask = { id: Date.now(), text: input, done: false };
    setTasks([...tasks, newTask]);
    setInput("");
  }

  function toggleTask(id) {
    setTasks(tasks.map(task => task.id === id ? {...task, done: !task.done} : task));
  }

  function deleteTask(id) {
    const taskToDelete = tasks.find(task => task.id === id);
    
    if (taskToDelete.done) {
      setTasks(tasks.filter((task) => task.id !== id));
      setMessage("Задача удалена");
    } else {
      setMessage("Пока не сделал, удалять не дам");
    }
    
    // сбрасываем сообщение через 3 секунды
    setTimeout(() => setMessage(""), 3000);
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1> Мой список задач</h1>

      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Введите задачу"
        />
        <button onClick={addTask}>Добавить</button>
      </div>

      {/* Вывод сообщения */}
      {message && (
        <div style={{ marginTop: 10, color: "red" }}>
          {message}
        </div>
      )}
      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: 5 }}>
            <span
              onClick={() => toggleTask(task.id)}
              style={{
                textDecoration: task.done ? "line-through" : "none",
                color: task.done ? 'green' : 'orange',
                cursor: "pointer"
              }}
            >
              {task.text}
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: 10 }}
            >
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
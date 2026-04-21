import { useEffect, useState } from "react";

function ToDo() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState("");
  function handleAddTask() {
    if (newTask.trim() === "") return;
    const newT = {
      text: newTask,
      completed: false,
    };
    const updatedTasks = [newT, ...tasks];

    setTasks(updatedTasks);
    setNewTask("");
  }
  function handleDeleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }
  function moveUp(index) {
    if (index === 0) return;
    if(tasks[index-1].completed !== tasks[index].completed) return;
    const updatedTasks = [...tasks];
    [updatedTasks[index], updatedTasks[index - 1]] = [
      updatedTasks[index - 1],
      updatedTasks[index],
    ];
    setTasks(updatedTasks);
  }
  function moveDown(index) {
    if (index === tasks.length - 1) return;
    if(tasks[index+1].completed !== tasks[index].completed) return;
    const updatedTasks = [...tasks];
    [updatedTasks[index], updatedTasks[index + 1]] = [
      updatedTasks[index + 1],
      updatedTasks[index],
    ];
    setTasks(updatedTasks);
  }
  function markCompleted(index) {
    const toggled = tasks.map((task, i) => {
        if (i === index) {
          return {
            ...task,
            completed: !task.completed,
          };
        }
        return task;
      })
    const incompleteT = toggled.filter((task) => !task.completed);
    const completedT = toggled.filter((task) => task.completed);
    const updatedTasks = [...incompleteT, ...completedT];
    setTasks(updatedTasks);
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="app-container">
      <h1>To-Do-App</h1>
      <div>
        <input
          type="text"
          placeholder="Enter New Task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />

        <button className="add-btn" onClick={handleAddTask}>
          Add
        </button>
      </div>
      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <div>
              <input
                type="checkbox"
                id="mark-completed"
                checked={task.completed}
                onChange={() => markCompleted(index)}
              />
              {/* <label htmlFor="completed">Mark Completed</label> */}
            </div>

            <span
              className={`text ${task.completed ? "completedText" : "incompleteText"}`}
            >
              {task.text}
            </span>
            <div className="btns">
              <button className="move-btn" 
                      onClick={() => moveUp(index)}
                      disabled={
                        index === 0 ||
                        tasks[index - 1]?.completed !== tasks[index].completed
                      }>
                👆
              </button>
              <button className="move-btn" 
                      onClick={() => moveDown(index)}
                      disabled={index === tasks.length-1 ||
                        tasks[index + 1]?.completed !== task.completed
                      }>
                👇
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDeleteTask(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
export default ToDo;

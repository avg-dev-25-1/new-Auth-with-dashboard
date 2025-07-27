import axios from "axios";
import useTaskContext from "./context/useTaskContext";
import ProgressBar from "./ProgressBar";
import { useEffect, useState } from "react";

const ListItem = ({ task }) => {
  const { state, dispatch } = useTaskContext();
  const [progress, setProgress] = useState(task.progress);
  useEffect(() => {
    setProgress(task.progress);
  }, [task.progress]);

  //handleCheckbox without deletion
  const handleCheckbox = async (e) => {
    const newProgress = e.target.checked ? 100 : 0;
    setProgress(newProgress);

    try {
      await axios.put(`http://localhost:5000/todos/${task.id}`, {
        ...task,
        progress: newProgress,
      });
    } catch (error) {
      console.error("Failed to update the task progress:", error);
    }
  };
  const deleteTask = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.delete(
        `http://localhost:5000/todos/${task.id}`
      );
      if (response.status === 200) {
        console.log(`Task with ${task.id} deleted successfully`);
        dispatch({ type: "TRIGGER_REFRESH" }); //refresh task list
      }
    } catch (error) {
      console.error("Error deleting the task:", error);
    }
  };
  return (
    <div className="list-item">
      <div className="info-container">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={progress === 100}
          onChange={handleCheckbox}
          aria-label="Toggle task completion"
        />
        <p className={`task-title ${progress === 100 ? "completed" : ""}`}>
          {task.title}
        </p>{" "}
        {/*conditional styling*/}
        <ProgressBar progress={progress} />
      </div>

      <div className="list-button">
        <button
          className="edit"
          onClick={() =>
            dispatch({ type: "OPEN_MODAL", payload: { mode: "edit", task } })
          }
        >
          edit
        </button>
        <button className="delete" onClick={(e) => deleteTask(e)}>
          delete
        </button>
      </div>
    </div>
  );
};

export default ListItem;

import axios from "axios";
import useTaskContext from "./context/useTaskContext";
import TickIcon from "./TickIcon";
import ProgressBar from "./ProgressBar";

const ListItem = ({ task }) => {
  const { state, dispatch } = useTaskContext();

  const deleteTask = async () => {
    try {
      const response = await axios.delete(
        `http://localhost:5000/todos/${task.id}`
      );
      if (response.status === 200) {
        console.log(`Task with ${task.id} deleted successfully`);
        window.location.reload();
      }
    } catch (error) {
      console.error("Error deleting the task:", error);
    }
  };
  return (
    <div className="list-item">
      <div className="info-container">
        <TickIcon />
        <p className={`task-title ${task.progress === 100 ? "completed" : ""}`}>
          {task.title}
        </p>{" "}
        {/*conditional styling*/}
        <ProgressBar progress={task.progress} />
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
        <button className="delete" onClick={deleteTask}>
          delete
        </button>
      </div>
    </div>
  );
};

export default ListItem;

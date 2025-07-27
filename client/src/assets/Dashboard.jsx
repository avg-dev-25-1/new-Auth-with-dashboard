import axios from "axios";
import { useCallback, useEffect } from "react";
import { useCookies } from "react-cookie";
import ListHeader from "./ListHeader";
import useTaskContext from "./context/useTaskContext";
import ListItem from "./ListItem";
import Modal from "./Modal";

const Dashboard = () => {
  const [cookies] = useCookies(null);
  const authToken = cookies.AuthToken;
  const userEmail = cookies.Email;
  const { state, dispatch } = useTaskContext();

  const getData = useCallback(async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/todos/${userEmail}`
      );
      dispatch({ type: "SET_TASKS", payload: response.data });
      console.log("Data recieved from server", response.data);
    } catch (error) {
      console.error("Error fetching the todos:", error);
    }
  }, [userEmail, dispatch]);

  useEffect(() => {
    if (authToken) getData();
  }, [authToken, getData]);

  useEffect(() => {
    if (state.refreshTasks) {
      getData();
      dispatch({ type: "RESET_REFRESH" });
    }
  }, [state.refreshTasks, getData, dispatch]);

  const sortedTasks = [...state.tasks].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
  return (
    <div className="app">
      <ListHeader listName="To do list 📝" />
      <p className="user-email">Welcome back {userEmail}</p>

      {sortedTasks
        .filter(
          //filter says render the tasks if and only if the tasks are real
          (task) =>
            task.id &&
            task.user_email &&
            typeof task.title === "string" &&
            task.title.trim() !== ""
        )
        .map((task) => (
          <ListItem key={task.id} task={task} />
        ))}

      {/* Modal rendered once based on context state */}

      {state.showModal && (
        <Modal mode={state.modalMode} task={state.currentTask} />
      )}

      <p className="copyright">
        © Creative coding by <i>SPB</i>
      </p>
    </div>
  );
};

export default Dashboard;

import axios from "axios";
import useTaskContext from "./context/useTaskContext";

const ListItem = ({ task }) => {
  const { state, dispatch } = useTaskContext();

  const deleteTask = async () => {
    try {
      const response = await axios.delete(
        `http://localhost:5000/todos/${task}`
      );
    } catch (error) {}
  };
  return <div>ListItem</div>;
};

export default ListItem;

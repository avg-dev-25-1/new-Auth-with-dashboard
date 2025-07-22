import axios from "axios";
import { useCallback, useEffect } from "react";
import { useCookies } from "react-cookie";
import ListHeader from "./ListHeader";

const Dashboard = () => {
  const [cookies] = useCookies(null);
  const authToken = cookies.AuthToken;
  const userEmail = cookies.Email;

  const getData = useCallback(async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/todos/${userEmail}`
      );
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching the todos:", error);
    }
  }, [userEmail]);

  useEffect(() => {
    if (authToken) getData();
  }, [authToken, getData]);

  return (
    <div className="app">
      <ListHeader listName="To do list 📝" />
    </div>
  );
};

export default Dashboard;

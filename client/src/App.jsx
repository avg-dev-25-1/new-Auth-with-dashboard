import { useCookies } from "react-cookie";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Auth from "./assets/Auth";
import Dashboard from "./assets/Dashboard";

const App = () => {
  const [cookies] = useCookies(null);
  const authToken = cookies.AuthToken;

  return (
    <Router>
      <Routes>
        <Route path="/" element={authToken ? <Dashboard /> : <Auth />} />
        <Route
          path="/dashboard"
          element={authToken ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;

import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import useTaskContext from "./context/useTaskContext";
import Modal from "./Modal";

const ListHeader = ({ listName }) => {
  const [cookies, setCookie, removeCookie] = useCookies(); //remove user info on clean out
  const navigate = useNavigate();
  const { state, dispatch } = useTaskContext();

  const signOut = () => {
    console.log("Signed out");
    removeCookie("Email");
    removeCookie("AuthToken");
    navigate("/");
  };
  return (
    <div className="list-header">
      <h1>{listName}</h1>
      <div className="button-container">
        <button
          onClick={() =>
            dispatch({ type: "OPEN_MODAL", payload: { mode: "create" } })
          }
        >
          add new
        </button>
        <button onClick={signOut}>sign out</button>

        {state.showModal && state.modalMode === "create" && (
          <Modal mode="create" />
        )}
      </div>
    </div>
  );
};
export default ListHeader;

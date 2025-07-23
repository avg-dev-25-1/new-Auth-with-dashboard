import { createContext, useReducer } from "react";

//✅ Initial state for tasks and modal UI
const initialState = {
  tasks: [],
  showModal: false,
  modalMode: "create",
  currentTask: null,
};

//✅ Reducer function to manage state updates
const taskReducer = (state, action) => {
  switch (action.type) {
    case "SET_TASKS": //updates the list of tasks
      return { ...state, tasks: action.payload };

    case "OPEN_MODAL":
      return {
        ...state,
        showModal: true,
        modalMode: action.payload.mode,
        currentTask: action.payload.task || null,
      };

    case "CLOSE_MODAL":
      return { ...state, showModal: false, currentTask: null };

    case "RESET_REFRESH":
      return { ...state, refreshTasks: false };

    case "TRIGGER_REFRESH":
      return { ...state, refreshTasks: true };

    default:
      return state; //return unchanged state for the unknown action
  }
};

const TaskContext = createContext();

//Provider component to wrap up the children and provide the state/context
export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};

export default TaskContext;

import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useForm } from "react-hook-form";
import React from "react";
import useTaskContext from "./context/useTaskContext";
import ProgressBar from "./ProgressBar";

const schema = yup.object().shape({
  title: yup.string().required("Task title is required").max(100),
  progress: yup.number().min(0).max(100),
});

const Modal = ({ task, mode }) => {
  //mode destructured after passed in DashBoard's <Modal.../>
  const { dispatch } = useTaskContext();
  const editMode = mode === "edit";
  const [cookies, setCookie, removeCookie] = useCookies(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      progress: 50,
    },
  });

  const liveProgress = watch("progress") || 50; //to observe the live changes in progress

  //Pre fill form in edit mode
  React.useEffect(() => {
    if (editMode && task) {
      setValue("title", task.title);
      setValue("progress", task.progress);
    }
  }, [editMode, task, setValue]);

  const onSubmit = async (data) => {
    const payload = {
      userEmail: editMode ? task.user_email : cookies.Email,
      title: data.title,
      progress: data.progress,
      date: editMode ? task.date : new Date(),
    };

    try {
      const url = editMode
        ? `http://localhost:5000/todos/${task.id}`
        : "http://localhost:5000/todos";

      const method = editMode ? axios.put : axios.post;

      const res = await method(url, payload); //payload defined in line 42

      if (res.status === 200) {
        dispatch({ type: "TRIGGER_REFRESH" });
        dispatch({ type: "CLOSE_MODAL" });
      }
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  return (
    <>
      <div className="overlay">
        <div className="modal">
          <div className="form-title-container">
            <h3>Let's {mode} your task</h3>
            <button onClick={() => dispatch({ type: "CLOSE_MODAL" })}>X</button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("title")} placeholder="Type your task here" />
            {errors.progress && <p>{errors.title.message}</p>}
            <label htmlFor="range">Select progress</label>
            <input {...register("progress")} type="range" min="0" max="100" />
            <button type="submit" className={mode}>
              {mode}
            </button>{" "}
            {/*value refers to the label of the button. Instead of submit it is kept "create" if create mode or "edit" if were to edit mode*/}
          </form>
        </div>
      </div>
      <ProgressBar liveProgress={liveProgress} />
    </>
  );
};

export default Modal;

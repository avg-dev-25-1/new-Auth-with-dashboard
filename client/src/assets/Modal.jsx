import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useForm } from "react-hook-form";
import React from "react";

const schema = yup.object().shape({
  title: yup.string().required("Task title is required").max(100),
  progress: yup.number().min(0).max(100),
});

const Modal = ({}) => {
  const editMode = mode === "edit";
  const [cookies, setCookie, removeCookie] = useCookies(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      progress: 50,
    },
  });
};

export default Modal;

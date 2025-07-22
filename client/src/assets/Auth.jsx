import { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup"; //connects the yup with react-hook-form
import { useCookies } from "react-cookie";
import axios from "axios";
import { useNavigate } from "react-router-dom";

//Schema for form validation using yup
const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),
  confirmPassword: yup.string().when("isSignUp", {
    is: true,
    then: yup
      .string()
      .required("Please confirm your password")
      .oneOf([yup.ref("password")], "Passwords must match"),
  }),
});

const Auth = () => {
  const navigate = useNavigate();
  const [cookies, setCookie] = useCookies(null); //To share AuthToken and email
  const [isLogin, setIsLogin] = useState(true); //Toggle between Login and signup
  const [error, setError] = useState(null); //To display backend error messages

  //Set up form methods and default values using useForm and schema
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      isSignUp: false,
    },
  });

  //Function runs when form is submitted
  const onSubmit = async (data) => {
    const endpoint = isLogin ? "login" : "signup";
    try {
      const response = await axios.post(`http://localhost:5000/${endpoint}`, {
        email: data.email,
        password: data.password,
      });
      const result = response.data;

      if (result.detail) {
        setError(result.detail);
      } else {
        setCookie("Email", result.email);
        setCookie("AuthToken", result.token);
        navigate("/dashboard");
      }
    } catch (error) {
      setError(error.response?.data?.detail || "Request Failed");
      console.error("Auth error:", error);
    }
  };

  //Change view between login and signup
  const viewLogin = (status) => {
    setError(null);
    setIsLogin(status);
  };

  const isSignUp = !isLogin; //Reverse of login state

  return (
    <div className="auth-container">
      <div className="auth-container-box">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h2>{isLogin ? "Please log in" : "Please sign up"}</h2>

          {/*Hidden field below to indicate whether it's sign-up mode (for validation)*/}

          <input type="hidden" value={isSignUp} {...register("isSignUp")} />

          {/*Email input*/}
          <input type="email" placeholder="email" {...register("email")} />
          {errors.email && <p>{errors.email.message}</p>}

          {/*Password Input*/}
          <input
            type="password"
            placeholder="password"
            {...register("password")}
          />
          {errors.password && <p>{errors.password.message}</p>}

          {/*Confirm password input - showm only in sign up */}
          {!isLogin && (
            <>
              <input
                type="password"
                placeholder="confirm password"
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p>{errors.confirmPassword.message}</p>
              )}
            </>
          )}

          {/*Submit form*/}
          <input
            type="submit"
            className="create"
            value={isLogin ? "Log In" : "Sign up"}
          />
          {/*Show backend error if any*/}
          {error && <p>{error}</p>}
        </form>

        {/*Tggle buttons to switch between login/signup views*/}
        <p className="auth-options">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span onClick={() => viewLogin(!isLogin)}>
            {isLogin ? "Sign up" : "Log in"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Auth;

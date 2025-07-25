## Understanding the schema
👉<!-- const schema = yup.object().shape({ }) -->
You're creating a new Yup object schema.
object() defines that you're validating an object (like a form with multiple fields).
.shape({}) lets you describe the shape and rules for that object.

👉 <!-- email: yup.string() -->
The email field should be a string.

  <!-- .email("Invalid email") -->
It must follow email format (e.g., test@example.com).

If not, it shows the message "Invalid email".

  <!-- .required("Email is required"), -->
It is a required field.
If left blank, it shows: *"Email is required"*.

👉  <!-- password: yup.string() -->
The password field should also be a string.

   <!-- .min(6, "Minimum 6 characters") -->
It must be at least 6 characters long.
Otherwise, shows: *"Minimum 6 characters"*.

<!-- .required("Password is required"), -->
Field cannot be empty. Shows: "Password is required" if blank.

👉 <!-- confirmPassword: yup.string().when("isSignUp", {...}) -->
The confirmPassword field depends on another field named isSignUp.
when("isSignUp", {...}) means:

Only validate confirmPassword if isSignUp is true.

 <!-- is: true, -->
If isSignUp === true, then apply these validation rules:
<!--
    then: yup
      .string()
 -->
confirmPassword should be a string (if isSignUp is true).

👉  <!-- .required("Please confirm your password") -->
It is required in signup mode.
If blank, shows: *"Please confirm your password"*.

👉 <!-- .oneOf([yup.ref("password")], "Passwords must match"), -->
It must be equal to the password field.
Used with .oneOf([ ... ])	- Enforces that two fields match exactly

👉 <!-- yup.ref("password") -->
references the value of password.
If it doesn't match, it shows: *"Passwords must match"*.

## useForm({resolver: yupResolver(schema...)})
useForm() from react-hook-form returns a bunch of utilities, and the 4 you're referring to are:
<!--
const {
  register,
  handleSubmit,
  watch,
  formState: { errors },
} = useForm(...);
-->
Let's clarify each:
✅ 1. register
This is a function you call on each input field to:
✔ Link it to the form system
✔ Track its value
✔ Track its validation status

Example:
<input {...register("email")} />
Now:
The field is tracked as email
Validation is handled automatically
Its value goes into the final form data

✅ 2. handleSubmit
This is a wrapper function for your onSubmit handler.
Example:
<form onSubmit={handleSubmit(onSubmit)}>

What it does ?
✔ Validates the entire form (based on your Yup schema or rules)
✔ If no errors → calls your onSubmit(data)
✔ If errors → fills the errors object

✅ 3. watch
This lets you observe the live value of form inputs.
Example:
<!-- const passwordValue = watch("password"); -->
Useful if you want to react to field changes without manually storing state.
*Especially handy for showing live password strength, character counts, etc.*

✅ 4. formState: { errors }
This is the object that holds validation errors, keyed by field name.

Example:
{errors.email && <p>{errors.email.message}</p>}

If email is invalid:
<!--
errors.email.message === "Invalid email"
-->

## yupResolver Syntax
<!--
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
 -->

1. Define a Yup schema
<!--
const schema = yup.object().shape({
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
});
-->

1. Pass it to useForm via yupResolver
<!--
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: yupResolver(schema),
});
-->

✅ What is yupResolver(schema)?
✔ It's a function that takes your Yup schema as an argument
✔ It returns a resolver that tells react-hook-form how to validate fields using that schema
✔ Think of it as a bridge between two libraries:
✔ Yup = your validation rules
✔ React Hook Form = your form logic

✅ Type Signature
In TypeScript or plain JS, you can think of:

yupResolver(schema: YupSchema): ResolverFunction
So it produces something like:
<!--
{
  values: { ...validData },
  errors: { ...ifInvalid }
}
-->
Which react-hook-form consumes internally.

## Route
✅ Route path="/" ...
<Route path="/" element={authToken ? <Dashboard /> : <Auth />} />
If the user has an authToken (i.e., is logged in), show <Dashboard />
Otherwise, show the login/signup form: <Auth />
This is your default route (homepage).

✅ Route path="/dashboard" ...
<Route path="/dashboard" element={authToken ? <Dashboard /> : <Navigate to="/" />} />
   ✔ If they are logged in (authToken exists), show the dashboard.
   ✔ If not logged in, redirect them to /, where they can log in via <Auth />.

🛡️ This is a protected route — only accessible when authenticated.

✅ Route path="*" (catch-all)
<Route path="*" element={<Navigate to="/" />} />
✔ This is a fallback route.
✔ If the user enters a non-existent/undefined path (like /random or /abc), they are redirected to /.
🚫 Helps prevent "Page Not Found" (404) errors.

## refreshTasks mechanism
🔍 How ` "RESET_REFRESH" ` works step by step:
🔁 A component triggers a refresh:
dispatch({ type: "TRIGGER_REFRESH" });
This updates state.refreshTasks to true.

📦 This triggers the useEffect:
The effect watches state.refreshTasks. When it turns true, this block executes.
🔄 Data is fetched again:
getData() re-fetches the latest tasks from the server (useful after adding, editing, or deleting a task).

✅ Reset the flag:
After fetching, dispatch({ type: "RESET_REFRESH" }) sets refreshTasks back to false so the effect doesn’t keep running.

## Modal in Dashboard and its role in ListItem.jsx & ListHeader.jsx
✅ How Modal and TaskContext work together across the app:
User clicks edit on a task inside ListItem.jsx:
`dispatch({ type: "OPEN_MODAL", payload: { mode: "edit", task } });`
This updates the TaskContext:
<!--
{
  showModal: true,
  modalMode: "edit", <-----
  currentTask: task <-----
}
 -->
In Dashboard.jsx, this triggers rendering of the modal:

`{state.showModal && (
  <Modal mode={state.modalMode} task={state.currentTask} />
)}`
👉 The Modal opens in edit mode, pre-filled with task data.
👉 On submit or cancel, the modal is closed via:

`dispatch({ type: "CLOSE_MODAL" });`

✅ 6. User clicks "Add New" from the ListHeader.jsx:
`dispatch({ type: "OPEN_MODAL", payload: { mode: "create" } });`
This sets:
<!--
{
  showModal: true,
  modalMode: "create", <-----
  currentTask: null <-----
}
 -->
Dashboard again renders:
<Modal mode="create" task={null} />
Modal opens in create mode with empty fields.
## sign up records user cred on db but fails to lead to listheader page: error description below
Auth.jsx:54  POST http://localhost:5000/login 500 (Internal Server Error)
dispatchXhrRequest @ axios.js?v=d193828b:1651
xhr @ axios.js?v=d193828b:1531
dispatchRequest @ axios.js?v=d193828b:2006
_request @ axios.js?v=d193828b:2227
request @ axios.js?v=d193828b:2118
httpMethod @ axios.js?v=d193828b:2256
wrap @ axios.js?v=d193828b:8
onSubmit @ Auth.jsx:54
(anonymous) @ chunk-GWSGDLHV.js?v=d193828b:1485
await in (anonymous)
executeDispatch @ react-dom_client.js?v=d193828b:11736
runWithFiberInDEV @ react-dom_client.js?v=d193828b:1485
processDispatchQueue @ react-dom_client.js?v=d193828b:11772
(anonymous) @ react-dom_client.js?v=d193828b:12182
batchedUpdates$1 @ react-dom_client.js?v=d193828b:2628
dispatchEventForPluginEventSystem @ react-dom_client.js?v=d193828b:11877
dispatchEvent @ react-dom_client.js?v=d193828b:14792
dispatchDiscreteEvent @ react-dom_client.js?v=d193828b:14773
Auth.jsx:68 Auth error: AxiosError {message: 'Request failed with status code 500', name: 'AxiosError', code: 'ERR_BAD_RESPONSE', config: {…}, request: XMLHttpRequest, …}
overrideMethod @ hook.js:608
onSubmit @ Auth.jsx:68
await in onSubmit
(anonymous) @ chunk-GWSGDLHV.js?v=d193828b:1485
await in (anonymous)
executeDispatch @ react-dom_client.js?v=d193828b:11736
runWithFiberInDEV @ react-dom_client.js?v=d193828b:1485
processDispatchQueue @ react-dom_client.js?v=d193828b:11772
(anonymous) @ react-dom_client.js?v=d193828b:12182
batchedUpdates$1 @ react-dom_client.js?v=d193828b:2628
dispatchEventForPluginEventSystem @ react-dom_client.js?v=d193828b:11877
dispatchEvent @ react-dom_client.js?v=d193828b:14792
dispatchDiscreteEvent @ react-dom_client.js?v=d193828b:14773
content-all.js:1 Uncaught (in promise) Error: Could not establish connection. Receiving end does not exist.
    at y (content-all.js:1:49937)
y @ content-all.js:1
Auth.jsx:54  POST http://localhost:5000/signup 500 (Internal Server Error)
dispatchXhrRequest @ axios.js?v=d193828b:1651
xhr @ axios.js?v=d193828b:1531
dispatchRequest @ axios.js?v=d193828b:2006
_request @ axios.js?v=d193828b:2227
request @ axios.js?v=d193828b:2118
httpMethod @ axios.js?v=d193828b:2256
wrap @ axios.js?v=d193828b:8
onSubmit @ Auth.jsx:54
(anonymous) @ chunk-GWSGDLHV.js?v=d193828b:1485
await in (anonymous)
executeDispatch @ react-dom_client.js?v=d193828b:11736
runWithFiberInDEV @ react-dom_client.js?v=d193828b:1485
processDispatchQueue @ react-dom_client.js?v=d193828b:11772
(anonymous) @ react-dom_client.js?v=d193828b:12182
batchedUpdates$1 @ react-dom_client.js?v=d193828b:2628
dispatchEventForPluginEventSystem @ react-dom_client.js?v=d193828b:11877
dispatchEvent @ react-dom_client.js?v=d193828b:14792
dispatchDiscreteEvent @ react-dom_client.js?v=d193828b:14773
Auth.jsx:68 Auth error: AxiosError {message: 'Request failed with status code 500', name: 'AxiosError', code: 'ERR_BAD_RESPONSE', config: {…}, request: XMLHttpRequest, …}
overrideMethod @ hook.js:608
onSubmit @ Auth.jsx:68
await in onSubmit
(anonymous) @ chunk-GWSGDLHV.js?v=d193828b:1485
await in (anonymous)
executeDispatch @ react-dom_client.js?v=d193828b:11736
runWithFiberInDEV @ react-dom_client.js?v=d193828b:1485
processDispatchQueue @ react-dom_client.js?v=d193828b:11772
(anonymous) @ react-dom_client.js?v=d193828b:12182
batchedUpdates$1 @ react-dom_client.js?v=d193828b:2628
dispatchEventForPluginEventSystem @ react-dom_client.js?v=d193828b:11877
dispatchEvent @ react-dom_client.js?v=d193828b:14792
dispatchDiscreteEvent @ react-dom_client.js?v=d193828b:14773

solution code mainly:
import useNavigate from React Router.
const navigate = useNavigate();
Replace window.location.reload() with navigate("/dashboard").

## Login error : Login error: secretOrPrivateKey must have a value
solution: `JWT_SECRET` must be defined in .env, hence update it as below
<!--
pg_user=postgres
pg_password =123456
pg_database=project_db
pg_host=localhost
pg_port=5432
JWT_SECRET=supersecret123
-->


## auto login error
use all three elements of cookie such as
  <!-- const [cookies, setCookie, removeCookie] = useCookies(); -->
  missing any one out the above can cause login to account with refresh but without creds
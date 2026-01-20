import App from "./App";
import Login from "./components/Login/Login";
import Signup from "./components/Signup/Signup";

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { path: "signup", element: <Signup /> },
      { path: "login", element: <Login /> },
    ],
  },
];

export default routes;

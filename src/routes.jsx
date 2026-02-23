import App from "./App";
import Login from "./components/Login/Login";
import Signup from "./components/Signup/Signup";
import RequireAuth from "./components/RequireAuth";
import ChatList from "./components/ChatList/ChatList";
import EmptyChat from "./components/EmptyChat/EmptyChat";
import Chat from "./components/Chat/Chat";
import MyProfile from "./components/MyProfile/MyProfile";
import UserProfile from "./components/UserProfile/UserProfile";
import FriendsList from "./components/FriendsList/FriendsList";

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { path: "signup", element: <Signup /> },
      { path: "login", element: <Login /> },
      {
        element: <RequireAuth />,
        children: [
          {
            path: "chats",
            element: <ChatList />,
            children: [
              { index: true, element: <EmptyChat /> },
              { path: ":chatUuid", element: <Chat /> },
            ],
          },
          { path: "profile", element: <MyProfile /> },
          {
            path: "users",
            children: [{ path: ":username", element: <UserProfile /> }],
          },
          { path: "friends", element: <FriendsList /> },
        ],
      },
    ],
  },
];

export default routes;

import { useDispatch, useSelector } from "react-redux";
import Profile from "./components/Profile";
import { type RootState } from "./store";
import ListUser from "./components/ListUser";
import RandomNumber from "./components/RandomNumber";
import ChangeState from "./components/ChangeState";
import ThemeSwitcher from "./components/ThemeSwitcher";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";

function App() {
  const counterState = useSelector((state: RootState) => state.counter);
  const dispatch = useDispatch();
  return (
    <>
      <h3>Number : {counterState}</h3>
      <button
        onClick={() => {
          dispatch({ type: "INCREASE" });
        }}
      >
        Tăng
      </button>
      <button
        onClick={() => {
          dispatch({ type: "DECREASE" });
        }}
      >
        Giảm
      </button>
      <Profile></Profile>
      <ListUser></ListUser>
      <RandomNumber></RandomNumber>
      <ChangeState></ChangeState>
      <ThemeSwitcher></ThemeSwitcher>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

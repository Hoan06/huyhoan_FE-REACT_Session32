import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../store";

function ThemeSwitcher() {
  const theme = useSelector((state: RootState) => state.theme);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch({ type: "TOGGLE_THEME" });
  };

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        minHeight: "100vh",
        padding: "20px",
        transition: "all 0.3s ease",
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={handleToggle}
        />{" "}
        Dark mode
      </label>
      <h2>Chế độ hiện tại: {theme === "light" ? "Sáng" : "Tối"}</h2>
      <p>
        Đây là ví dụ nội dung trong giao diện{" "}
        {theme === "light" ? "sáng" : "tối"}.
      </p>
    </div>
  );
}

export default ThemeSwitcher;

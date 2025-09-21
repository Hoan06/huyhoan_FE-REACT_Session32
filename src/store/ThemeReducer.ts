const initTheme = localStorage.getItem("theme") || "light";

type Action = { type: "TOGGLE_THEME" };

function themeReducer(state = initTheme, action: Action) {
  switch (action.type) {
    case "TOGGLE_THEME": {
      const newTheme = state === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      return newTheme;
    }
    default:
      return state;
  }
}

export default themeReducer;

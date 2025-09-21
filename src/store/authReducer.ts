interface User {
  email: string;
  password: string;
}

const initState: User = {
  email: "",
  password: "",
};

type Action = {
  type: "REGISTER";
  payload: User;
};

function authReducer(state = initState, action: Action): User {
  switch (action.type) {
    case "REGISTER":
      return {
        ...state,
        email: action.payload.email,
        password: action.payload.password,
      };
    default:
      return state;
  }
}

export default authReducer;

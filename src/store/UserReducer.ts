export interface User {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
}

const initUsers: User[] = [
  {
    id: 1,
    userName: "Nguyen Van A",
    gender: "Male",
    dateBirth: "2000-01-01",
    address: "Hà Nội",
  },
  {
    id: 2,
    userName: "Tran Thi B",
    gender: "Female",
    dateBirth: "1999-05-12",
    address: "Đà Nẵng",
  },
];

type Action =
  | { type: "ADD_USER"; payload: User }
  | { type: "REMOVE_USER"; payload: number }
  | { type: "UPDATE_USER"; payload: User };

function userReducer(state: User[] = initUsers, action: Action): User[] {
  switch (action.type) {
    case "ADD_USER":
      return [...state, action.payload];
    case "REMOVE_USER":
      return state.filter((u) => u.id !== action.payload);
    case "UPDATE_USER":
      return state.map((u) =>
        u.id === action.payload.id ? { ...u, ...action.payload } : u
      );
    default:
      return state;
  }
}

export default userReducer;

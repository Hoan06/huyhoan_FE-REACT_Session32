import { createStore, combineReducers } from "redux";
import reducer from "./CountReducer";
import userReducer from "./UserReducer";
import randomReducer from "./RandomReducer";
import companyReducer from "./CompanyReducer";
import themeReducer from "./ThemeReducer";
import authReducer from "./authReducer";

const rootReducer = combineReducers({
  counter: reducer,
  user: userReducer,
  randomNumbers: randomReducer,
  company: companyReducer,
  theme: themeReducer,
  auth: authReducer,
});

const store = createStore(rootReducer);

export type RootState = ReturnType<typeof rootReducer>;
export default store;

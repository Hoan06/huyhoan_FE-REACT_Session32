import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../store";

function ChangeState() {
  const company = useSelector((state: RootState) => state.company);
  const dispatch = useDispatch();

  const handleChange = () => {
    dispatch({ type: "CHANGE_COMPANY", payload: "RikkeiSoft" });
  };

  return (
    <div>
      <h2>Company: {company}</h2>
      <button onClick={handleChange}>Change state</button>
    </div>
  );
}

export default ChangeState;

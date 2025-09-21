import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../store";

function RandomNumber() {
  const numbers = useSelector((state: RootState) => state.randomNumbers);
  const dispatch = useDispatch();

  const generateRandom = () => {
    const num = Math.floor(Math.random() * 100);
    dispatch({ type: "ADD_RANDOM", payload: num });
  };

  return (
    <div>
      <h2>Random Number Generator</h2>
      <button onClick={generateRandom}>Generate Random Number</button>

      <h3>Danh sách số đã tạo:</h3>
      {numbers.length === 0 ? (
        <p>Chưa có số nào được tạo</p>
      ) : (
        <ul>
          {numbers.map((n, index) => (
            <li key={index}>{n}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RandomNumber;

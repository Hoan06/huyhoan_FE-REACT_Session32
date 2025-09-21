import { useSelector } from "react-redux";
import type { RootState } from "../store";

function Profile() {
  const user = useSelector((state: RootState) => state.user[0]);

  return (
    <div>
      <h2>Thông tin User</h2>
      <p>
        <b>ID:</b> {user.id}
      </p>
      <p>
        <b>Username:</b> {user.userName}
      </p>
      <p>
        <b>Gender:</b> {user.gender}
      </p>
      <p>
        <b>Date of Birth:</b> {user.dateBirth}
      </p>
      <p>
        <b>Address:</b> {user.address}
      </p>
    </div>
  );
}

export default Profile;

import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../store";
import { type User } from "../store/UserReducer";

function ListUser() {
  const users = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Danh sách User</h2>
      <table
        border={1}
        cellPadding={8}
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user: User) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.userName}</td>
              <td>{user.gender}</td>
              <td>{user.dateBirth}</td>
              <td>{user.address}</td>
              <td>
                <button
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_USER",
                      payload: {
                        ...user,
                        userName: user.userName + " (Edited)",
                      },
                    })
                  }
                >
                  Sửa
                </button>
                <button
                  onClick={() =>
                    dispatch({ type: "REMOVE_USER", payload: user.id })
                  }
                  style={{ marginLeft: "8px" }}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListUser;

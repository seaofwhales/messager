import { useState } from "react";
import { users } from "../storage/data.jsx";

function Loggin({ openChats }) {
  const [login, getLogin] = useState("");
  const [password, getPassword] = useState("");

  const loginChange = (event) => {
    getLogin(event.target.value);
  };
  const passwordChange = (event) => {
    getPassword(event.target.value);
  };

  function checkLogin() {
    users.map(function (element) {
      if (element.login == login) {
        // console.log("Существует пользователь ", login);
        if (element.password == password) {
          // console.log("Пароли совпали");
          openChats(element);
        } else {
          // console.log("Неверный пароль");
        }
      }
    });
  }

  return (
    <>
      <div className="login-div">
        <form>
          <div data-mdb-input-init className="form-outline mb-4">
            <label className="form-label" htmlFor="loginInput">
              Login
            </label>
            <input
              type="text"
              id="loginInput"
              className="form-control"
              onChange={loginChange}
            />
          </div>

          <div data-mdb-input-init className="form-outline mb-4">
            <label className="form-label" htmlFor="passwordInput">
              Password
            </label>
            <input
              type="password"
              id="passwordInput"
              className="form-control"
              onChange={passwordChange}
            />
          </div>
          <button
            onClick={checkLogin}
            type="button"
            data-mdb-button-init
            data-mdb-ripple-init
            className="btn btn-primary btn-block mb-4"
          >
            Sign in
          </button>
        </form>
      </div>
    </>
  );
}
export default Loggin;

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { http } from "../utils";
import Aos from "aos";

import "../../css/background.css";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    Aos.init(Aos.init({ duration: 1000 }));
  }, []);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await http.post("login", {
        username: username,
        password: password,
      });
      const userRole = response.data[0].role;
      const userId = response.data[0].id;
      console.log(userRole);
      sessionStorage.setItem("userId", userId);

      if (userRole === "admin") {
        await Swal.fire({
          icon: "success",
          title: "Login successful!",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/admin");
        sessionStorage.setItem("userId", userId);
        sessionStorage.setItem("status", "admin");
      } else if (userRole === "user") {
        await Swal.fire({
          icon: "success",
          title: "Login successful!",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
        sessionStorage.setItem("userId", userId);
        sessionStorage.removeItem("status");
      }
    } catch (error) {
      setError("การเข้าใช้งาน กรุณาลองใหม่");
      Swal.fire({
        icon: "error",
        title: "Login failed",
        text: "Please try again.",
      });
    }
  };

  return (
    <>
      <div className="container-fluid pt-5 mt-5">
        <div className="row">
          <div className="col-md-6 colimages ">
            <div className="about_img text_align_center" data-aos="flip-down">
              <figure className=" align-middle text-center">
                <img src="images/logo1.png" alt="#" className="img-fluid" />
              </figure>
            </div>
          </div>
          <div className="col-md-6 collogin ">
            <form onSubmit={handleSubmit}>
              {/* Email input */}
              <div className="form-outline ">
                <input
                  type="username"
                  id="form2Example1"
                  className="form-control"
                  onChange={(event) => setUsername(event.target.value)}
                />
                <label className="form-label" htmlFor="form2Example1">
                  User Name
                </label>
              </div>

              {/* Password input */}
              <div className="form-outline mb-4">
                <input
                  type="password"
                  id="form2Example2"
                  className="form-control"
                  onChange={(event) => setPassword(event.target.value)}
                />
                <label className="form-label" htmlFor="form2Example2">
                  Password
                </label>
              </div>

              {/* 2 column grid layout for inline styling */}
              <div className="row mb-4">
                {/*<div className="col d-flex justify-content-center">
                  {/* Checkbox */}
                {/*} <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      value=""
                      id="form2Example31"
                    />
                    <label
                      className="form-check-label"
                      htmlFor="form2Example31"
                    >
                      {" "}
                      Remember me{" "}
                    </label>
                  </div>
  </div>*/}

                <div className="text-center">
                  <button type="submit" className=" btn-block mb-4 costombtn">
                    Sign in
                  </button>
                  <div className="col text-center">
                    {/* Simple link */}
                    <Link to="/forgot-password">Forgot password?</Link>
                  </div>
                </div>
              </div>

              {/* Submit button 
              <button type="submit" className="btn btn-primary btn-block mb-4">
                Sign in
              </button>*/}

              {/* Register buttons */}
              <div className="text-center ">
                <p>
                  Not a member? <Link to="/register">Register</Link>
                </p>
                <p>or sign up with:</p>
                <button
                  type="button"
                  className="btn btn-link btn-floating mx-1"
                >
                  <i className="bi bi-facebook"></i>
                </button>

                <button
                  type="button"
                  className="btn btn-link btn-floating mx-1"
                >
                  <i className="bi bi-google"></i>
                </button>

                <button
                  type="button"
                  className="btn btn-link btn-floating mx-1"
                >
                  <i className="bi bi-twitter"></i>
                </button>

                <button
                  type="button"
                  className="btn btn-link btn-floating mx-1"
                >
                  <i className="bi bi-github"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;

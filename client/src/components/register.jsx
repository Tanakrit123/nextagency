import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { http } from "../utils";
import Swal from "sweetalert2";
const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [conpassword, setConPassword] = useState("");
  const [error, setError] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password !== conpassword) {
      setError("รหัสผ่านไม่ตรงกัน");
      return;
    }

    http
      .post("register", {
        username: username,
        email: email,
        password: password,
      })
      .then((response) => {
        console.log(response);
        navigate("/loginpage");
      })
      .catch((error) => {
        if (error.response && error.response.status === 400) {
          Swal.fire({
            icon: "error",
            title: "username หรือ email ซํ้า",
            showConfirmButton: false,
            timer: 1500,
          });
          return;
        } else {
          Swal.fire({
            icon: "error",
            title: "Registration failed. Please try again.",
            showConfirmButton: false,
            timer: 1500,
          });
          return;
        }
      });
  };

  return (
    <div
      className="register container"
      style={{
        paddingTop: "200px",
        opacity: isMounted ? 1 : 0, // Apply fade effect on mount
        transition: "opacity 0.3s ease-in-out", // Set transition duration and easing
      }}
    >
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">Register {error}</div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <input
                    type="text"
                    className="form-control"
                    onChange={(event) => setUsername(event.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    onChange={(event) => setConPassword(event.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Register
                </button>
              </form>
              <div className="mt-3">
                Already have an account? <Link to="/login">Login here</Link>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

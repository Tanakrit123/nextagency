import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { http } from "../utils";
import Swal from "sweetalert2";

function ResetPassword() {
  const location = useLocation();
  const otpValue = location.state.otpValue;
  const [password, setPassword] = useState("");
  const [conpassword, setConPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConPassword, setShowConPassword] = useState(false);

  const navigate = useNavigate();

  const togglePasswordVisibility = (passwordType) => {
    if (passwordType === "password") {
      setShowPassword(!showPassword);
    } else if (passwordType === "conpassword") {
      setShowConPassword(!showConPassword);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (password !== conpassword) {
      await Swal.fire({
        icon: "error",
        title: "รหัสไม่ตรงกัน!",
        showConfirmButton: false,
        timer: 1500,
      });
      return;
    }

    try {
      const response = await http.post("updatepassword", {
        password: password,
        otp: otpValue,
      });

      console.log(response);

      await Swal.fire({
        icon: "success",
        title: "Reset password successful!",
        showConfirmButton: false,
        timer: 1500,
      });

      navigate("/loginpage");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-6">
        <div className="card-header">Reset Password </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <div className="input-group-append">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => togglePasswordVisibility("password")}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-group">
                <input
                  type={showConPassword ? "text" : "password"}
                  className="form-control"
                  onChange={(event) => setConPassword(event.target.value)}
                  required
                />
                <div className="input-group-append">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => togglePasswordVisibility("conpassword")}
                  >
                    {showConPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary m-2">
              send
            </button>
            <Link to="/loginpage" className="btn btn-warning m-2">
              ออก
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { http } from "../utils";
import Swal from "sweetalert2";
function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await http.post("forgot-password", { email });
      await Swal.fire({
        icon: "success",
        title: "อีเมลถูกต้อง!",
        showConfirmButton: false,
        timer: 1500,
      });
      navigate("/verify-otp");
    } catch (error) {
      setError("Invalid email. Please try again.");
    }
  };

  return (
    <div className="container pt-5 w-25">
      <form onSubmit={handleSubmit}>
        {/* Email input */}
        <div className="form-outline mb-4">
          <input
            type="email"
            id="form2Example1"
            className="form-control"
            onChange={(event) => setEmail(event.target.value)}
          />
          <label className="form-label" htmlFor="form2Example1">
            Email
          </label>
        </div>

        {/* Error message */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Submit button */}
        <button type="submit" className="btn btn-primary btn-block mb-4">
          Send OTP
        </button>

        {/* Back to login link */}
        <p>
          Back to{" "}
          <Link to="/loginpage">
            <u>Login</u>
          </Link>
        </p>
      </form>
    </div>
  );
}

export default ForgotPassword;

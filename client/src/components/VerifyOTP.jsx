import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { http } from "../utils";
import Swal from "sweetalert2";
function VerifyOTP() {
  const [otp, setOTP] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await http.post("verify-otp", {
        otp: otp,
      });
      await Swal.fire({
        icon: "success",
        title: "OTP ถูกต้อง!",
        showConfirmButton: false,
        timer: 1500,
      });
      navigate("/reset-password", { state: { otpValue: otp } });
      setError(null);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "ใส่รหัสOTPใหม่!",
        showConfirmButton: false,
        timer: 1500,
      });
      setError("Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="container pt-5 w-25">
      <form onSubmit={handleSubmit}>
        {/* OTP input */}
        <div className="form-outline mb-4">
          <input
            type="text"
            id="form2Example1"
            className="form-control"
            onChange={(event) => setOTP(event.target.value)}
          />
          <label className="form-label" htmlFor="form2Example1">
            OTP
          </label>
        </div>

        {/* Error message */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Submit button */}
        <button type="submit" className="btn btn-primary btn-block mb-4">
          Verify OTP
        </button>
        <p>
          Back to
          <Link to="/loginpages">
            <u>Login</u>
          </Link>
        </p>
      </form>
    </div>
  );
}

export default VerifyOTP;

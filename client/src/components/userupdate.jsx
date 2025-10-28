import axios from "axios";
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { http } from "../utils";

const Update = () => {
  const { id } = useParams();
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "", // เพิ่มฟิลด์ role
  });
  const location = useLocation();
  const navigate = useNavigate();
  const userId = location.pathname.split("/")[2];

  const handleChange = (e) => {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  useEffect(() => {
    http
      .get("userdetails/" + id)
      .then((res) => {
        console.log(res);
        setUser(res.data[0]);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleClick = async (e) => {
    e.preventDefault();
    try {
      await http.put(`updateuser/${userId}`, user);
      navigate("/admin");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>Edit Form</h1>
      <form>
        <div className="mb-3 mt-3">
          <label className="form-label"> ID:</label>
          <input
            type="text"
            className="form-control"
            id="id"
            placeholder="Enter Your Full Name"
            name="id"
            value={user.id}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3 mt-3">
          <label className="form-label"> username:</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Your Full Name"
            name="username"
            value={user.username}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3 mt-3">
          <label className="form-label">Email:</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter email"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3 mt-3">
          <label className="form-label">Password:</label>
          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="Enter password"
            name="password"
            value={user.password}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3 mt-3">
          <label className="form-label">Role:</label>
          <select
            className="form-select"
            name="role"
            value={user.role}
            onChange={handleChange}
          >
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary" onClick={handleClick}>
          Update
        </button>
      </form>
      <div className="container d-flex justify-content-center">
        <Link to="/admin">See all users</Link>
      </div>
    </div>
  );
};

export default Update;

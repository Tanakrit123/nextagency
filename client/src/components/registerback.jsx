import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { http } from "../utils";
import Sidebar from "./Sidebar";
import "../../css/background.css";
import { Table } from "react-bootstrap";

function Userregister() {
  const [userList, setUserList] = useState([]);

  useEffect(() => {
    // Fetch initial data
    http
      .get("userregister")
      .then((response) => {
        setUserList(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user data:", error);
      });
  }, []);

  const deleteUser = (id) => {
    http.delete(`deleteuser/${id}`).then((response) => {
      setUserList((prevUserList) =>
        prevUserList.filter((val) => val.id !== id)
      );
    });
  };

  return (
    <>
      <div className="gradient">
        <div className="container-fluid">
          <div className="row flex-nowrap">
            <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 ">
              <Sidebar />
            </div>
            <div className="col py-3">
              <div className="container">
                <div className="table-responsive">
                  <Table
                    striped
                    bordered
                    hover
                    className="bg-light shadow text-center"
                  >
                    <thead>
                      <tr>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userList.map((val, key) => (
                        <tr key={key}>
                          <td>{val.username}</td>
                          <td>{val.email}</td>
                          <td>{val.password}</td>
                          <td>
                            <button
                              className="btn btn-danger"
                              onClick={() => deleteUser(val.id)}
                            >
                              Delete
                            </button>
                            <Link
                              to={`/updateuser/${val.id}`}
                              className="btn btn-primary ml-2"
                            >
                              Update
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Userregister;

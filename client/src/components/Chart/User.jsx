import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { http } from "../../utils";
import { Table } from "react-bootstrap";

function User() {
  const [userList, setUserList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1); // หน้าปัจจุบัน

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

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1); // เมื่อมีการค้นหาใหม่ ให้กลับไปที่หน้าแรก
  };

  // กำหนดจำนวนรายการต่อหน้า
  const itemsPerPage = 10;

  // กรองผู้ใช้ตามเงื่อนไขการค้นหา
  const filteredUserList = userList.filter((val) => {
    if (searchTerm === "") {
      return true;
    } else if (
      val.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      val.email.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return true;
    }
    return false;
  });

  // หาจำนวนหน้าทั้งหมด
  const totalPages = Math.ceil(filteredUserList.length / itemsPerPage);

  // หา index เริ่มต้นและสิ้นสุดของผู้ใช้ที่จะแสดงในหน้าปัจจุบัน
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(
    startIndex + itemsPerPage - 1,
    filteredUserList.length - 1
  );

  // ดึงข้อมูลผู้ใช้ที่ต้องแสดงในหน้าปัจจุบัน
  const currentUserList = filteredUserList.slice(startIndex, endIndex + 1);

  return (
    <>
      <div className="container-fluid mt-3">
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Search by Username or Email"
          value={searchTerm}
          onChange={handleSearch}
        />
        <div className="table-responsive">
          <Table
            striped
            bordered
            hover
            className="shadow text-center text-white"
            style={{ backgroundColor: "black" }}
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
              {currentUserList.map((val, key) => (
                <tr key={key}>
                  <td className="text-white">{val.username}</td>
                  <td className="text-white">{val.email}</td>
                  <td className="text-white">{val.password}</td>
                  <td>
                    <button
                      className="btn btn-danger mx-1"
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

      {/* เพิ่มตัวควบคุมในการเปลี่ยนหน้า */}
      <div className="d-flex justify-content-center mb-3">
        <button
          className="btn btn-primary mx-2"
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span className="text-white mx-2">
          {currentPage} of {totalPages}
        </span>
        <button
          className="btn btn-primary mx-2"
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </>
  );
}

export default User;

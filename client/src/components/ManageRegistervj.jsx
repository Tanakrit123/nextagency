import { useState, useEffect } from "react";
import { Table, Modal } from "react-bootstrap";
import { BaseURL, http } from "../utils";
import Sidebar from "./Sidebar";
import Swal from "sweetalert2";
import "../../css/background.css";

function ManageRegistervj() {
  const [userList, setUserList] = useState([]);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState("");
  const [show, setShow] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // State สำหรับคำค้นหา
  const [currentPage, setCurrentPage] = useState(1); // State สำหรับหน้าปัจจุบัน

  useEffect(() => {
    http
      .get("managevj")
      .then((response) => {
        setUserList(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user data:", error);
      });
  }, []);

  const handleShow = (user) => {
    setSelectedUser(user);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedUser(null);
  };

  const handleImageClick = (imageSrc) => {
    setFullscreenImage(imageSrc);
    setFullscreen(true);
  };

  const handleapprovevj = async (id) => {
    const shouldapprove = await Swal.fire({
      title: "ยืนยันการ VJ",
      text: "คุณแน่ใจที่จะรับ VJ คนนี้หรือไม่?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ใช่,รับ!",
      cancelButtonText: "ยกเลิก",
    });

    if (shouldapprove.isConfirmed) {
      try {
        await http.post(`approvevj/${id}`);
        const response = await http.get("managevj");
        setUserList(response.data);
        setShow(false);
        setSelectedUser(null);
        console.log("successfully");
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleRejectVJ = async (id) => {
    const shouldReject = await Swal.fire({
      title: "ยืนยันไม่รับ VJ",
      text: "คุณแน่ใจที่จะไม่รับ VJ คนนี้หรือไม่?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ใช่,ไม่รับ!",
      cancelButtonText: "ยกเลิก",
    });

    if (shouldReject.isConfirmed) {
      try {
        await http.post(`rejectvj/${id}`);
        const response = await http.get("managevj");
        setUserList(response.data);
        setShow(false);
        setSelectedUser(null);
        console.log("Rejected successfully");
      } catch (error) {
        console.error(error);
      }
    }
  };

  // กรองรายการผู้ใช้ตามคำค้นหา
  const filteredUserList = userList.filter((user) => {
    if (
      searchTerm === "" ||
      user.agencyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.bigoId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.nickname.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return true;
    }
    return false;
  });
  const itemsPerPage = 10;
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
    <div className="gradient">
      <div className="container-fluid">
        <div className="row flex-nowrap">
          <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 ">
            <Sidebar />
          </div>
          <div className="col py-3 ">
            <h2 className="text-white m-4 fw-bolder">Manage Registered VJs </h2>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Search by Agency Name, Bigo ID, Full Name, or Nickname"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Table
              striped
              bordered
              hover
              className="table-dark shadow text-center"
            >
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Agency Name</th>
                  <th>Bigo ID</th>
                  <th>Full Name</th>
                  <th>Nickname</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentUserList.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.agencyName}</td>
                    <td>{user.bigoId}</td>
                    <td>{user.fullName}</td>
                    <td>{user.nickname}</td>
                    <td className="  align-middle">
                      <button
                        className="btn btn-success"
                        onClick={() => handleShow(user)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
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
            <Modal
              show={show}
              onHide={handleClose}
              className="text-center modal-dialog-scrollable "
            >
              <Modal.Header closeButton>
                <Modal.Title>ID: {selectedUser?.id}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <p className="m-4">Agency Name: {selectedUser?.agencyName}</p>
                <p className="m-4">Bigo ID: {selectedUser?.bigoId}</p>
                <p className="m-4">Full Name: {selectedUser?.fullName}</p>
                <p className="m-4">Nickname: {selectedUser?.nickname}</p>
                <p className="m-4">Age: {selectedUser?.age}</p>
                <p className="m-4">Line ID: {selectedUser?.lineId}</p>
                <p className="m-4">Gender: {selectedUser?.gender}</p>
                <p className="m-4">Phone Number: {selectedUser?.phoneNumber}</p>
                <p className="m-4">
                  Special Skills: {selectedUser?.specialSkills}
                </p>
                <p className="m-4">Province: {selectedUser?.province}</p>
                <p className="m-4">Images: {selectedUser?.images}</p>
                <img
                  src={`${BaseURL}Images/vj/` + selectedUser?.images}
                  alt={`Image-${selectedUser?.id}`}
                  style={{
                    width: "100px",
                    height: "auto",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    handleImageClick("/Images/vj/" + selectedUser?.images)
                  }
                  className="m-4"
                />
                <p>Video: {selectedUser?.video}</p>
                <video width="320" height="240" controls className="m-4">
                  <source
                    src={`${BaseURL}Videos/vj/` + selectedUser?.video}
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              </Modal.Body>
              <Modal.Footer>
                <button
                  className="btn btn-success"
                  onClick={() => handleapprovevj(selectedUser?.id)}
                >
                  Approve
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleRejectVJ(selectedUser?.id)}
                >
                  Reject
                </button>
                <button className="btn btn-secondary" onClick={handleClose}>
                  Close
                </button>
              </Modal.Footer>
            </Modal>
            {fullscreen && (
              <div
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  backgroundColor: "rgba(0, 0, 0, 0.8)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  zIndex: 2000,
                }}
                onClick={() => setFullscreen(false)}
              >
                <img
                  src={`${BaseURL}` + fullscreenImage}
                  alt="Fullscreen Image"
                  style={{ maxWidth: "90%", maxHeight: "90%", zIndex: 2001 }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageRegistervj;

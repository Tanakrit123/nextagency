import { useEffect, useState } from "react";
import { http, BaseURL } from "../utils";
import { Modal } from "react-bootstrap";

function Myprofile() {
  const [userList, setUserList] = useState([]);
  const [show, setShow] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState("");

  useEffect(() => {
    const fetchUserList = async () => {
      try {
        const response = await http.get(
          `uservj/${sessionStorage.getItem("userId")}`
        );
        setUserList(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserList();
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

  return (
    <div className="container my-5">
      <h1 className="mb-3">ประวัติการสมัครของฉัน</h1>
      <div className="container mb-3">
        <div className="row">
          {userList.map((user) => (
            <div
              className="card sm-3 myprofile"
              style={{ Width: "540px" }}
              key={user.id}
            >
              <div className="row g-0 m-0">
                <div className="col-4">
                  <img
                    src={`${BaseURL}Images/vj/${user.images}`}
                    className="img-fluid rounded-start m-0"
                    alt="..."
                    style={{
                      height: "15rem",
                      width: "20rem",
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                </div>
                <div className="col-8">
                  <div className="card-body">
                    <h5 className="card-title">
                      Agency Name: {user.agencyName}
                    </h5>
                    <h5 className="card-title">Name: {user.fullName}</h5>
                    <p className="card-text">BIGO ID: {user.bigoId}</p>
                    <p className="card-text">
                      ผลการสมัคร:
                      {user.status == "0" && (
                        <h1 className="text-primary"> รอผลการอนุมัติ</h1>
                      )}
                      {user.status == "1" && (
                        <h1 className="text-success">
                          {" "}
                          ผ่าน (รอการติดต่อกลับ)
                        </h1>
                      )}
                      {user.status == "2" && (
                        <h1 className="text-danger"> ไม่ผ่าน</h1>
                      )}
                    </p>
                    <div className="card-footer">
                      <button
                        className="btn btn-primary"
                        onClick={() => handleShow(user)}
                      >
                        แสดงข้อมูลทั้งหมด
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Modal show={show} onHide={handleClose} className="text-center">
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
          <p className="m-4">Special Skills: {selectedUser?.specialSkills}</p>
          <p className="m-4">Province: {selectedUser?.province}</p>
          <p className="m-4">Images: {selectedUser?.images}</p>
          <img
            src={`${BaseURL}Images/vj/` + selectedUser?.images}
            alt={`Image-${selectedUser?.id}`}
            style={{ width: "100px", height: "auto", cursor: "pointer" }}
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
          {selectedUser?.status == "0" && <h1>ผลการสมัคร: รอผลการอนุมัติ</h1>}
          {selectedUser?.status == "1" && (
            <h1>ผลการสมัคร: ผ่าน (รอกลับติดต่อ)</h1>
          )}
          {selectedUser?.status == "2" && <h1>ผลการสมัคร: ไม่ผ่าน</h1>}
          <button className="btn btn-secondary" onClick={handleClose}>
            ปิด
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
            src={`${BaseURL}${fullscreenImage}`}
            alt="Fullscreen Image"
            style={{ maxWidth: "90%", maxHeight: "90%", zIndex: 2001 }}
          />
        </div>
      )}
    </div>
  );
}

export default Myprofile;

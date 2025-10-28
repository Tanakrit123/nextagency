import React, { useEffect, useState } from "react";
import { http } from "../../utils";
import "../../../css/background.css";

function Cardcount() {
  const [count, setCount] = useState({
    total: 0,
    loggedIn: 0,
    registered: 0,
    chat: 0,
  });

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await http.get("countvj");
        setCount(response.data);
      } catch (error) {
        console.error("Error fetching documents:", error);
      }
    };
    fetchDocuments();
  }, []);

  return (
    <div className="container-fluid ">
      <div className="row">
        <div className="col-sm-3">
          <div
            className="card border-primary"
            style={{ width: "16rem", backgroundColor: "black" }}
          >
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h5 className="card-title text-white fw-bold fs-5 text">
                  จำนวน vj ทั้งหมด
                </h5>
                <p className="card-text fw-bold text-white">{count.total} คน</p>
              </div>
              <i className="bi bi-people-fill fs-4 text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-sm-3">
          <div
            className="card border-success"
            style={{ width: "17rem", backgroundColor: "black" }}
          >
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h5 className="card-title text-white fw-bold fs-5 text">
                  จำนวน vj ที่เข้าระบบ
                </h5>
                <p className="card-text fw-bold text-white">
                  {count.loggedIn} คน
                </p>
              </div>
              <i className="bi bi-person-check-fill fs-4 text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-sm-3">
          <div
            className="card border-success"
            style={{ width: "17rem", backgroundColor: "black" }}
          >
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h5 className="card-title  fw-bold fs-5 text text-white">
                  จำนวน vj ที่สมัคร
                </h5>
                <p className="card-text fw-bold text-white">
                  {count.registered} คน
                </p>
              </div>
              <i className="bi bi-person-plus-fill fs-4 text-white"></i>
            </div>
          </div>
        </div>
        <div className="col-sm-3">
          <div
            className="card border-warning"
            style={{ width: "17rem", backgroundColor: "black" }}
          >
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h5 className="card-title text-white fw-bold fs-5 text">
                  จำนวนแชต
                </h5>
                <p className="card-text fw-bold text-white">
                  {count.chat} ข้อความ
                </p>
              </div>
              <i className="bi bi-chat-left-fill fs-4 text-white"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cardcount;

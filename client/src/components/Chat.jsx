import React, { useEffect, useState } from "react";
import { BaseURL, http } from "../utils";
import Sidebar from "./Sidebar";
import axios from "axios";
import Swal from "sweetalert2";

function Chat() {
  const [docList, setDocList] = useState([]);
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await http.get("chatdsee");
        setDocList(response.data);
      } catch (error) {
        console.error("Error fetching documents:", error);
      }
    };
    fetchDocuments();
  }, []);
  const handleDelete = async (id) => {
    const shouldDelete = await Swal.fire({
      title: "ยืนยันการลบ",
      text: "คุณแน่ใจที่จะลบหรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ใช่, ลบ!",
      cancelButtonText: "ยกเลิก",
    });

    if (shouldDelete.isConfirmed) {
      try {
        await axios.delete(`${BaseURL}deletechat/${id}`);
        const response = await http.get("chatdsee");
        setDocList(response.data);
        console.log("Banner deleted successfully");
      } catch (error) {
        console.error("Error deleting banner:", error);
      }
    }
  };
  const handleDoo = async (id) => {
    try {
      await axios.put(`${BaseURL}updatechat/${id}`);
      const response = await http.get("chatdsee");
      setDocList(response.data);
      console.log("Banner deleted successfully");
    } catch (error) {
      console.error("Error deleting banner:", error);
    }
  };
  return (
    <div className="gradient">
      <div className="container-fluid">
        <div className="row flex-nowrap">
          <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 ">
            <Sidebar />
          </div>
          <div className="container">
            <div className="mt-4">
              <h3 className="text-white fw-bold mb-2">
                ข้อความที่ยังไม่ได้อ่าน
              </h3>
              <table className="table table-striped table-dark">
                <thead>
                  <tr>
                    <th scope="col">ลำดับ</th>
                    <th scope="col">เรื่อง</th>
                    <th scope="col">ช่องทางการติดต่อ</th>
                    <th scope="col">ลบ</th>
                    <th scope="col">ดูแล้ว</th>
                  </tr>
                </thead>
                <tbody>
                  {docList.map((doc, index) => (
                    <tr key={doc.id}>
                      <th scope="row">{index + 1}</th>
                      <td>{doc.story}</td>
                      <td>{doc.chatt}</td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => handleDelete(doc.id)}
                        >
                          ลบ
                        </button>
                      </td>
                      <td>
                        <button
                          className="btn btn-success"
                          onClick={() => handleDoo(doc.id)}
                        >
                          ดูแล้ว
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;

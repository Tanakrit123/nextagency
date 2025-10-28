import axios from "axios";
import React, { useState, useEffect } from "react";
import { BaseURL, http } from "../utils";
import Swal from "sweetalert2";
import Sidebar from "./Sidebar";

function Adddocument() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [docList, setDocList] = useState([]);

  // เมื่อคอมโพเนนต์ถูกโหลด
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await http.get("doc");
        setDocList(response.data);
      } catch (error) {
        console.error("Error fetching documents:", error);
      }
    };
    fetchDocuments();
  }, []); // ทำงานครั้งเดียวหลังจากคอมโพเนนต์ถูกโหลด

  const handleUpload = async (event) => {
    event.preventDefault();
    const formFile = new FormData();
    formFile.append("filedocument", selectedFile);
    formFile.append("filename", fileName);

    try {
      await axios.post(`${BaseURL}adddocument`, formFile);
      const response = await http.get("doc");
      setDocList(response.data);
      await Swal.fire({
        icon: "success",
        title: "Add Document successful!",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleDelete = async (id) => {
    const shouldDelete = await Swal.fire({
      title: "ยืนยันการลบ",
      text: "คุณแน่ใจที่จะลบแบนเนอร์นี้หรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ใช่, ลบ!",
      cancelButtonText: "ยกเลิก",
    });

    if (shouldDelete.isConfirmed) {
      try {
        await axios.delete(`${BaseURL}deletedoc/${id}`);
        const response = await http.get("doc");
        setDocList(response.data);
        console.log("Banner deleted successfully");
      } catch (error) {
        console.error("Error deleting banner:", error);
      }
    }
  };
  const handleDownload = async (filename) => {
    try {
      // ส่งคำขอดาวน์โหลดไฟล์
      const response = await axios.get(`${BaseURL}download/${filename}`, {
        responseType: "blob", // ประเภทข้อมูลเป็นไบนารี
      });
      // สร้างลิงก์สำหรับดาวน์โหลดไฟล์
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      // คลิกลิงก์เพื่อดาวน์โหลดไฟล์
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      console.error("Error downloading document:", error);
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
            <h2 className="text-center mb-4 text-white fw-bolder">
              เพิ่มเอกสาร{" "}
            </h2>
            <form onSubmit={handleUpload}>
              <div className="form-group">
                <label htmlFor="fileselect">เลือกไฟล์</label>
                <input
                  type="file"
                  className="form-control"
                  id="fileselect"
                  aria-describedby="emailHelp"
                  placeholder="Enter file"
                  accept=".pdf"
                  onChange={(event) => setSelectedFile(event.target.files[0])}
                />
              </div>
              <div className="form-group mt-2">
                <label htmlFor="filenameInput">ชื่อหัวข้อ</label>
                <input
                  type="text"
                  className="form-control "
                  id="filenameInput"
                  placeholder="Enter file name"
                  value={fileName}
                  onChange={(event) => setFileName(event.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary mt-2">
                Upload
              </button>
            </form>
            <div className="mt-4">
              <h3 className="text-white fw-bold">รายการเอกสาร</h3>
              <table className="table table-striped table-dark">
                <thead>
                  <tr>
                    <th scope="col">ลำดับ</th>
                    <th scope="col">ชื่อไฟล์</th>
                    <th scope="col">หัวข้อ</th>
                    <th scope="col">ลบ</th>
                    <th scope="col">ดาวน์โหลด</th>
                  </tr>
                </thead>
                <tbody>
                  {docList.map((doc, index) => (
                    <tr key={doc.ID}>
                      <th scope="row">{index + 1}</th>
                      <td>{doc.filename}</td>
                      <td>{doc.section}</td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => handleDelete(doc.ID)}
                        >
                          ลบ
                        </button>
                      </td>
                      <td>
                        <button
                          className="btn btn-success"
                          onClick={() => handleDownload(doc.filename)}
                        >
                          ดาวน์โหลด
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

export default Adddocument;

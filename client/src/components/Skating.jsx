import "../../css/style.css";
import "../../css/responsive.css";
import Aos from "aos";
import { useEffect, useState } from "react";
import { BaseURL, http } from "../utils";
import axios from "axios";
function Skating() {
  const [docList, setDocList] = useState([]);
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
  }, []);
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

  // เมื่อคอมโพเนนต์ถูกโหลด
  useEffect(() => {
    Aos.init(Aos.init({ duration: 1000 }));
  }, []);

  return (
    <>
      <style>
        {`
          table {
              font-family: arial, sans-serif;
              border-collapse: collapse;
              width: 100%;
          }

          td, th {
              border: 1px solid #dddddd;
              text-align: left;
              padding: 8px;
          }

          tr:nth-child(even) {
              background-color: #dddddd;
          }
        `}
      </style>
      <section
        className="banner bg-cover position-relative d-flex justify-content-center align-items-center"
        data-background="images/banner/banner2.jpg"
      ></section>

      <br />
      <br />
      <br />
      <br />
      <br />

      <div className="container Skating" data-aos="flip-up">
        <center className="mb-4">
          <h2>เอกสารต่างๆ</h2>
        </center>{" "}
        <table>
          <thead>
            <tr>
              <th>เอการ</th>
              <th>ชื่ออกสาร</th>
              <th>ดาวน์โหลด</th>
            </tr>
          </thead>
          <tbody>
            {docList.map((doc) => (
              <tr key={doc.ID}>
                <td>
                  <a onClick={() => handleDownload(doc.filename)}>
                    <img
                      src="images/filetype-pdf.svg"
                      width="50"
                      height="50"
                      alt="Document"
                    />
                  </a>
                </td>
                <td>
                  <center>{doc.section}</center>
                </td>
                <td>
                  <a
                    className="btn btn-primary"
                    onClick={() => handleDownload(doc.filename)}
                    role="button"
                  >
                    <center>Download</center>
                  </a>
                </td>
              </tr>
            ))}
            {/* Add more DocumentSections as needed */}
          </tbody>
        </table>
      </div>

      <div className="pb-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <ul className="list-inline text-md-right text-center">
                <li className="list-inline-item">
                  <a className="d-block p-3 text-white" href="#">
                    <i className="ti-facebook"></i>
                  </a>
                </li>
                <li className="list-inline-item">
                  <a className="d-block p-3 text-white" href="#">
                    <i className="ti-twitter-alt"></i>
                  </a>
                </li>
                <li className="list-inline-item">
                  <a className="d-block p-3 text-white" href="#">
                    <i className="ti-instagram"></i>
                  </a>
                </li>
                <li className="list-inline-item">
                  <a className="d-block p-3 text-white" href="#">
                    <i className="ti-github"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <br />
      <br />
      <br />
      {/* /footer */}

      {/* jQuery */}
      <script src="plugins/jQuery/jquery.min.js"></script>
      {/* Bootstrap JS */}
      <script src="plugins/bootstrap/bootstrap.min.js"></script>
      {/* slick slider */}
      <script src="plugins/slick/slick.min.js"></script>
      {/* venobox */}
      <script src="plugins/venobox/venobox.min.js"></script>
      {/* shuffle */}
      <script src="plugins/shuffle/shuffle.min.js"></script>
      {/* apear js */}
      <script src="plugins/counto/apear.js"></script>
      {/* counter */}
      <script src="plugins/counto/counTo.js"></script>
      {/* card slider */}
      <script src="plugins/card-slider/js/card-slider-min.js"></script>
      {/* google map */}
      <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places"></script>
      <script src="plugins/google-map/gmap.js"></script>
      {/* Main Script */}
      <script src="js/script.js"></script>
    </>
  );
}

export default Skating;

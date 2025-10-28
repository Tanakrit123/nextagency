import axios from "axios";
import { useState, useEffect } from "react";
import { Table } from "react-bootstrap";
import { BaseURL, http } from "../utils";
import Swal from "sweetalert2";
import Sidebar from "./Sidebar";
import "../../css/background.css";
function Addnews() {
  const [newsList, setNewsList] = useState([]);
  const [header, setHeader] = useState("");
  const [story, setStory] = useState("");
  const [images, setImages] = useState();
  const [preview, setPreview] = useState();
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState("");

  useEffect(() => {
    const fetchnewsList = async () => {
      try {
        const response = await http.get("news");
        setNewsList(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching banner data:", error);
      }
    };

    fetchnewsList();
  }, []);
  useEffect(() => {
    if (!images) {
      setPreview(undefined);
      return;
    }

    const objectUrl = URL.createObjectURL(images);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [images]);

  const onSelectFile = (e) => {
    if (!e.target.files || e.target.files.length === 0) {
      setImages(undefined);
      return;
    }

    setImages(e.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("header", header);
    formData.append("story", story);
    formData.append("imagesnews", images);

    try {
      await axios.post(`${BaseURL}addnews`, formData);
      console.log("Form submitted successfully!");
      setHeader("");
      setStory("");
      setImages(undefined);
      setPreview(undefined);
      const response = await http.get("news");
      await Swal.fire({
        icon: "success",
        title: "Add banner successful!",
        showConfirmButton: false,
        timer: 1500,
      });
      setNewsList(response.data);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };
  const handleImageClick = (imageSrc) => {
    setFullscreenImage(imageSrc);
    setFullscreen(true);
  };
  const handleDeleteNews = async (newsId) => {
    const shouldDelete = await Swal.fire({
      title: "ยืนยันการลบ",
      text: "คุณแน่ใจที่จะลบนี้หรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ใช่, ลบ!",
      cancelButtonText: "ยกเลิก",
    });
    if (shouldDelete.isConfirmed) {
      try {
        await axios.delete(`${BaseURL}deletenews/${newsId}`);
        const response = await http.get("news");
        setNewsList(response.data);
        console.log("News deleted successfully");
      } catch (error) {
        console.error("Error deleting news:", error);
      }
    }
  };
  return (
    <>
      <div className="gradient">
        <div className="container-fluid">
          <div className="row flex-nowrap">
            <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0">
              <Sidebar />
            </div>
            <div className="col py-3">
              <div
                className="container text-center rounded py-4"
                style={{ backgroundColor: "#131212" }}
              >
                <p className="display-6 text-white m-4 fw-bolder">เพิ่มข่าว</p>
                <Table striped bordered hover className="table-dark shadow ">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>หัวข้อ</th>
                      <th>เนื้อเรื่อง</th>
                      <th>รูปภาพ</th>
                      <th>ลบ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newsList.map((news) => (
                      <tr key={news.id}>
                        <td>{news.id}</td>
                        <td
                          style={{
                            whiteSpace: "normal",
                            wordWrap: "break-word",
                            maxWidth: "200px",
                          }}
                        >
                          {news.header}
                        </td>
                        <td
                          style={{
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            maxWidth: "200px", // ความกว้างสูงสุดที่ช่องสามารถขยายได้
                          }}
                        >
                          {news.story}
                        </td>
                        <td>
                          <img
                            src={`${BaseURL}Images/news/` + news.picture}
                            alt={`Image-${news.id}`}
                            style={{
                              width: "100px",
                              height: "auto",
                              cursor: "pointer",
                            }}
                            onClick={() =>
                              handleImageClick("/Images/news/" + news.picture)
                            }
                            className="m-4"
                          />
                        </td>
                        <td className=" align-middle">
                          <button
                            className="btn btn-danger"
                            onClick={() => handleDeleteNews(news.id)}
                          >
                            ลบ
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>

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
                      style={{
                        maxWidth: "90%",
                        maxHeight: "90%",
                        zIndex: 2001,
                      }}
                    />
                  </div>
                )}
              </div>
              <div className="container mt-4">
                <form onSubmit={handleSubmit}>
                  <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon1">
                      หัวข้อ
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="หัวข้อ"
                      aria-label="Username"
                      aria-describedby="basic-addon1"
                      onChange={(event) => setHeader(event.target.value)}
                    />
                  </div>

                  <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon2">
                      เนื้อหา
                    </span>
                    <textarea
                      className="form-control"
                      placeholder="เนื้อหา"
                      aria-label="Recipient's message"
                      aria-describedby="basic-addon2"
                      onChange={(event) => setStory(event.target.value)}
                    ></textarea>
                  </div>
                  <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon2">
                      รูปภาพ
                    </span>
                    <input
                      type="file"
                      className="form-control"
                      placeholder="รูปภาพ"
                      accept="image/*"
                      aria-label="Recipient's message"
                      aria-describedby="basic-addon2"
                      onChange={onSelectFile}
                    />
                  </div>

                  <div className="d-flex justify-content-center flex-wrap">
                    {images && (
                      <img
                        width="50%"
                        height="auto"
                        src={preview}
                        className="mt-2"
                        alt="Preview"
                      />
                    )}
                  </div>

                  <button type="submit" className="btn btn-success">
                    ส่งข้อมูล
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Addnews;

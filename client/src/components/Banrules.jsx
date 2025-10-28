import { useState, useEffect } from "react";
import { BaseURL, http } from "../utils";
import Swal from "sweetalert2";
import Sidebar from "./Sidebar";
import { Table } from "react-bootstrap";
import "../../css/background.css";
import axios from "axios";

function Banrules() {
  const [valueList, setValueList] = useState([]);
  const [selectedImageUrl, setSelectedImageUrl] = useState(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState("");
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    const fetchBanRules = async () => {
      try {
        const response = await http.get("banrules");
        setValueList(response.data);
      } catch (error) {
        console.error("Error fetching ban rules:", error);
      }
    };

    fetchBanRules();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const formData = new FormData();
      formData.append("banimage", event.target.elements.image.files[0]);
      await axios.post(`${BaseURL}addban`, formData);
      const response = await http.get("banrules");
      setValueList(response.data);
      Swal.fire({
        icon: "success",
        title: "Upload successful!",
        showConfirmButton: false,
        timer: 1500,
      });
      event.target.reset();
      setPreviewImage(null); // ลบรูปภาพพรีวิวหลังจากส่งข้อมูลสำเร็จ
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteBanRules = async (id) => {
    try {
      await http.delete(`deleterules/${id}`);
      const response = await http.get("banrules");
      setValueList(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleImageClick = (imageSrc) => {
    setFullscreenImage(imageSrc);
    setFullscreen(true);
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreviewImage(imageUrl);
    }
  };

  return (
    <>
      <div className="gradient">
        <div className="container-fluid">
          <div className="row flex-nowrap">
            <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 ">
              <Sidebar />
            </div>
            <div className="col py-3 ">
              <div
                className="container rounded py-4"
                style={{ backgroundColor: "#131212" }}
              >
                <h2 className="text-center mb-4 text-white fw-bolder">
                  กฎการแบน{" "}
                </h2>
                <table className="table table-striped table-dark">
                  <thead>
                    <tr>
                      <th className="text-center">ID</th>
                      <th className="text-center">กฎการแบน</th>
                      <th className="text-center">ลบ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {valueList.map((banrules) => (
                      <tr key={banrules.id}>
                        <td className="text-center">{banrules.id}</td>
                        <td
                          className="text-center"
                          style={{
                            whiteSpace: "normal",
                            wordWrap: "break-word",
                            maxWidth: "200px",
                          }}
                        >
                          <img
                            src={
                              `${BaseURL}Images/banrule/` + banrules.namerule
                            }
                            alt={banrules.namerule}
                            width="100"
                            height="100"
                            onClick={() =>
                              handleImageClick(
                                "/Images/banrule/" + banrules.namerule
                              )
                            }
                            style={{ cursor: "pointer" }}
                          />
                        </td>
                        <td className="text-center align-middle">
                          <button
                            className="btn btn-danger"
                            onClick={() => handleDeleteBanRules(banrules.id)}
                          >
                            ลบ
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
                    }}
                    onClick={() => setFullscreen(false)}
                  >
                    <img
                      src={`${BaseURL}` + fullscreenImage}
                      alt="Fullscreen Image"
                      style={{ maxWidth: "90%", maxHeight: "90%" }}
                    />
                  </div>
                )}
                <div className="container-fluid text-center">
                  <form
                    onSubmit={handleSubmit}
                    className="d-flex align-items-center justify-content-center flex-column"
                    encType="multipart/form-data"
                  >
                    <div className="mb-3">
                      <label
                        htmlFor="image"
                        className="form-label text-white fw-bolder"
                        style={{ fontSize: "24px" }}
                      >
                        เพิ่มกฏการแบน
                      </label>
                      <input
                        type="file"
                        className="form-control"
                        id="image"
                        name="image"
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                    </div>
                    <button type="submit" className="btn btn-primary">
                      ส่งข้อมูล
                    </button>
                  </form>
                  {previewImage && (
                    <img
                      src={previewImage}
                      alt="Preview"
                      style={{
                        maxWidth: "500px",
                        maxHeight: "500px",
                        marginTop: "10px",
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Banrules;

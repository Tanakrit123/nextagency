import { useEffect, useState } from "react";
import { Form, Button, Container, Row, Col, Table } from "react-bootstrap";
import axios from "axios";
import { BaseURL, http } from "../utils";
import Swal from "sweetalert2";
import Sidebar from "./Sidebar";
import "../../css/background.css";

function Addbanner() {
  const [images, setImages] = useState();
  const [preview, setPreview] = useState();
  const [imagesList, setImagesList] = useState([]);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState("");

  useEffect(() => {
    if (!images) {
      setPreview(undefined);
      return;
    }
    const objectUrl = URL.createObjectURL(images);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [images]);

  useEffect(() => {
    const fetchImagesList = async () => {
      try {
        const response = await http.get("banner");
        setImagesList(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching banner data:", error);
      }
    };

    fetchImagesList();
  }, []);

  const onSelectFile = (e) => {
    if (!e.target.files || e.target.files.length === 0) {
      setImages(undefined);
      return;
    }
    setImages(e.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formDataBannerImages = new FormData();
    formDataBannerImages.append("bannerimages", images);

    try {
      await axios.post(`${BaseURL}images/banner`, formDataBannerImages);
      const response = await http.get("banner");
      setImagesList(response.data);
      await Swal.fire({
        icon: "success",
        title: "Add banner successful!",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleImageClick = (imageSrc) => {
    setFullscreenImage(imageSrc);
    setFullscreen(true);
  };

  const handleDeleteBanner = async (bannerId) => {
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
        await axios.delete(`${BaseURL}deletebanner/${bannerId}`);
        const response = await http.get("banner");
        setImagesList(response.data);
        console.log("Banner deleted successfully");
      } catch (error) {
        console.error("Error deleting banner:", error);
      }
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
            <div className="col py-3">
              <div
                className="container w-50 text-center mt-3 rounded py-4 "
                style={{ backgroundColor: "#131212" }}
              >
                <h2 className="mb-4 text-white fw-bolder">เพิ่มแบนเนอร์</h2>
                <Table striped bordered hover className="table-dark shadow ">
                  <thead>
                    <tr>
                      <th>Images</th>
                      <th>Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {imagesList.map((banner) => (
                      <tr key={banner.id}>
                        <td>
                          <img
                            src={`${BaseURL}Images/banner/` + banner.namebanner}
                            alt={`Image-${banner.id}`}
                            style={{
                              width: "100px",
                              height: "auto",
                              cursor: "pointer",
                            }}
                            onClick={() =>
                              handleImageClick(
                                "/Images/banner/" + banner.namebanner
                              )
                            }
                          />
                        </td>
                        <td className=" align-middle">
                          <button
                            className="btn btn-danger "
                            onClick={() => handleDeleteBanner(banner.id)}
                          >
                            Delete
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
              </div>

              <Container className="mt-4">
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group controlId="imageLink" className="shadow">
                        <Form.Control
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={onSelectFile}
                        />
                        <div className="d-flex justify-content-center flex-wrap">
                          {images && (
                            <img
                              width="50%"
                              height="auto"
                              src={preview}
                              className="mt-2"
                            />
                          )}
                        </div>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Button
                    variant="primary"
                    type="submit"
                    className="mt-3 shadow"
                  >
                    ส่งข้อมูล
                  </Button>
                </Form>
              </Container>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Addbanner;

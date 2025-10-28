import { useState, useEffect } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";
import { BeatLoader } from "react-spinners"; // นำเข้า Loader
import axios from "axios";
import { BaseURL, http } from "../utils";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";

const Registervj = () => {
  const [loading, setLoading] = useState(false);
  const [agencyName, setAgencyname] = useState("");
  const [bigoId, setBigoid] = useState("");
  const [fullName, setFullname] = useState("");
  const [nickname, setNickname] = useState("");
  const [age, setAge] = useState("");
  const [lineId, setLineid] = useState("");
  const [gender, setGender] = useState("");
  const [phoneNumber, setPhonenumber] = useState("");
  const [specialSkills, setSpecialSkills] = useState("");
  const [province, setProvince] = useState("");
  const [id_users, setId_users] = useState("");
  const [video, setVideo] = useState(null);
  const [videoURL, setVideoURL] = useState(null);
  const [videoPreviewKey, setVideoPreviewKey] = useState(null);
  const [images, setImages] = useState();
  const [preview, setPreview] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem("userId") === null) {
      Swal.fire({
        icon: "error",
        title: "กรุณาล็อคอินให้เรียบร้อย",
        text: "Please try again.",
      });
      navigate("/loginpage");
    }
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

  const onVideoChange = (e) => {
    setVideo(e.target.files[0]);
    setVideoURL(URL.createObjectURL(e.target.files[0]));
    setVideoPreviewKey(Date.now());
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      if (
        !agencyName ||
        !bigoId ||
        !fullName ||
        !nickname ||
        !age ||
        !lineId ||
        !gender ||
        !phoneNumber ||
        !specialSkills ||
        !province ||
        !images ||
        !video
      ) {
        Swal.fire({
          icon: "error",
          title: "ใส่ข้อมูลให้ครบทุกช่อง",
          text: "Please try again.",
        });
        return;
      }

      if (
        !(
          phoneNumber.length >= 0 &&
          phoneNumber.length <= 10 &&
          /^\d{10}$/.test(phoneNumber)
        )
      ) {
        Swal.fire({
          icon: "error",
          title: "เบอร์โทรศัพท์ไม่ถูกต้อง",
          text: "กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้องที่มี 10 ตัวและเป็นตัวเลขเท่านั้น",
        });
        return;
      }

      const userId = sessionStorage.getItem("userId");
      setId_users(userId);
      const formDataImages = new FormData();
      const formDataVideo = new FormData();

      formDataImages.append("images", images);
      formDataVideo.append("video", video);

      const [imagesResponse, videoResponse] = await Promise.all([
        axios.post(`${BaseURL}vjregister/images`, formDataImages),
        axios.post(`${BaseURL}vjregister/video`, formDataVideo),
      ]);

      const imagesUrl = imagesResponse.data.url;
      const videoUrl = videoResponse.data.url;

      await axios.post(`${BaseURL}vjregister`, {
        agencyName: agencyName,
        bigoId: bigoId,
        fullName: fullName,
        nickname: nickname,
        age: age,
        lineId: lineId,
        gender: gender,
        phoneNumber: phoneNumber,
        specialSkills: specialSkills,
        province: province,
        id_users: sessionStorage.getItem("userId"),
        imagesUrl: imagesUrl,
        videoUrl: videoUrl,
      });

      await Swal.fire({
        icon: "success",
        title: "register successful!",
        showConfirmButton: false,
        timer: 1500,
      });

      navigate("/");
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Container className="my-4">
      {loading && (
        <div className="overlay">
          <BeatLoader size={20} color="#fff" loading={loading} />
        </div>
      )}
      <h2 className="mb-4">ลงทะเบียนเป็น VJ</h2>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={6}>
            <Form.Group controlId="agencyName">
              <Form.Label>ชื่อสังกัด</Form.Label>
              <Form.Control
                type="text"
                name="agencyName"
                onChange={(event) => setAgencyname(event.target.value)}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="bigoId">
              <Form.Label>BIGO ID</Form.Label>
              <Form.Control
                type="text"
                name="bigoId"
                onChange={(event) => setBigoid(event.target.value)}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group controlId="fullName">
              <Form.Label>ชื่อ นามสกุลของวีเจ</Form.Label>
              <Form.Control
                type="text"
                name="fullName"
                onChange={(event) => setFullname(event.target.value)}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="nickname">
              <Form.Label>ชื่อเล่น</Form.Label>
              <Form.Control
                type="text"
                name="nickname"
                onChange={(event) => setNickname(event.target.value)}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group controlId="age">
              <Form.Label>อายุ</Form.Label>
              <Form.Control
                type="text"
                name="age"
                onChange={(event) => setAge(event.target.value)}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="lineId">
              <Form.Label>LINE ID</Form.Label>
              <Form.Control
                type="text"
                name="lineId"
                onChange={(event) => setLineid(event.target.value)}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group controlId="gender">
              <Form.Label>เพศ</Form.Label>
              <Form.Control
                as="select"
                name="gender"
                onChange={(event) => setGender(event.target.value)}
                required
              >
                <option value="">เลือกเพศ</option>
                <option value="male">ชาย</option>
                <option value="female">หญิง</option>
              </Form.Control>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="phoneNumber">
              <Form.Label>หมายเลขโทรศัพท์</Form.Label>
              <Form.Control
                type="text"
                name="phoneNumber"
                onChange={(event) => setPhonenumber(event.target.value)}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group controlId="specialSkills">
              <Form.Label>ความสามารถพิเศษ</Form.Label>
              <Form.Control
                type="text"
                name="specialSkills"
                onChange={(event) => setSpecialSkills(event.target.value)}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="province">
              <Form.Label>จังหวัด</Form.Label>
              <Form.Control
                type="text"
                name="province"
                onChange={(event) => setProvince(event.target.value)}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group controlId="imageLink">
              <Form.Label>VDo แนะนำตัว</Form.Label>
              <Form.Control
                type="file"
                multiple
                accept="image/*"
                onChange={onSelectFile}
              />
              <div className="d-flex justify-content-center flex-wrap">
                {images && (
                  <img
                    style={{ maxHeight: "220px", maxWidth: "440px" }}
                    src={preview}
                    className="mt-2"
                  />
                )}
              </div>
            </Form.Group>
          </Col>

          {/* Video Upload */}
          <Col md={6}>
            <Form.Group controlId="videoLink" className="text-center">
              <Form.Label>คลิปวิดิโอแนะนำตัว</Form.Label>
              <Form.Control
                type="file"
                accept="video/*"
                onChange={onVideoChange}
              />
              {videoURL && (
                <video
                  key={videoPreviewKey}
                  controls
                  className="mt-2 "
                  style={{ maxHeight: "220px", maxWidth: "440px" }}
                >
                  <source src={videoURL} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <div className="col">
            <Button variant="primary" type="submit" className="mt-3">
              ส่งข้อมูล
            </Button>
            <Link to="/" className="btn btn-warning mt-3 mx-3">
              ย้อนกลับ
            </Link>
          </div>
        </Row>
      </Form>
    </Container>
  );
};

export default Registervj;

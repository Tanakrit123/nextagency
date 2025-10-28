import "../../css/style.css";
import "../../css/responsive.css";

import Header from "./Header";
import Footer from "./footer";
import Slider from "./Slider";
import Card from "./Card";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";
const HomePage = () => {
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);
  console.log(sessionStorage.getItem("userId"));
  const handleClick = () => {
    if (sessionStorage.getItem("userId") !== null) {
      window.location.href = "/registervj";
    } else {
      alert("กรุณาล็อคอิน");
    }
  };
  return (
    <>
      <Header />
      <Slider />
      <div className="about">
        <div className="container-fluid">
          <div className="row d_flex">
            <div className="col-md-6">
              <div className="titlepage text_align_left" data-aos="fade-left">
                <h2>
                  Next time <br />
                  Agency
                </h2>
                <p className="subtitle">FOR BIGOLIVE THAILAND</p>
                <p>
                  เราเป็นผู้จัดหา VJ สาว ที่มีความเป็นเอ็นเตอร์เทนเนอร์ พูดเก่ง
                  มีความสามารถ กล้าแสดงออก เพื่อไปจัดรายการ
                </p>
                <p>
                  ไลฟ์สดบนแอพพลิเคชั่น BIGO LIVE
                  พร้อมรับรายได้และโบนัสพิเศษจากของขวัญที่ผู้ชมมากมายพร้อมจะเปย์ให้ไม่อั้น
                  ยิ่งไลฟ์บ่อย ยิ่งได้เงินเยอะ ตั้งแต่ 10,000 บาทไปจนถึง 150,000
                  บาทต่อเดือน หากสนใจสมัครเป็น VJ
                  สามารถสมัครได้ที่หน้าเว็บไซต์ของเรา หรือโทรศัพท์ 099-4252949
                </p>
                <div className="link_btn">
                  {sessionStorage.getItem("userId") ? (
                    <Link
                      className="read_more"
                      to="/registervj"
                      onClick={handleClick}
                    >
                      สนใจสมัคร คลิ๊ก!!!
                    </Link>
                  ) : (
                    <Link
                      className="read_more"
                      to="/loginpage"
                      onClick={handleClick}
                    >
                      สนใจสมัคร คลิ๊ก!!!
                    </Link>
                  )}
                </div>
              </div>
            </div>
            <div className="col-md-6 " style={{ paddingBottom: "100px" }}>
              <div className="about_img text_align_center" data-aos="flip-left">
                <img src="images/5.png" width="550px" height="550px" alt="#" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="shop">
        <div className="container-fluid">
          <div className="row d_flex d_grid">
            <div className="col-md-7">
              <div className="shop_img text_align_center" data-aos="fade-right">
                <figure>
                  <img
                    className="img_responsive"
                    src="images/por.png"
                    alt="#"
                  />
                </figure>
              </div>
            </div>
            <div className="col-md-5 order_1_mobile">
              <div
                className="titlepage text_align_left"
                data-aos="fade-up-left"
              >
                <h2>บริหาร สังกัดโดย</h2>
                <p>
                  พี่ปอ <br /> CEO Nexttime agency
                  <br />
                  พี่ปอเป็นคนนึงที่อยู่กับแอพพลิเคชั่นบีโก้มานานกว่า 10ปี
                  และเป็นหัวสังกัดที่มีประสบการณ์มากในแอพพลิเคชั่นนี้
                  น้องๆที่อยู่ในสังกัดจะได้รับการดูแลอย่างดีจากพี่ปอ
                  และทีมงานของเรา
                </p>
                {sessionStorage.getItem("userId") ? (
                  <Link
                    className="read_more"
                    to="/registervj"
                    onClick={handleClick}
                  >
                    สนใจสมัคร คลิ๊ก!!!
                  </Link>
                ) : (
                  <Link
                    className="read_more"
                    to="/loginpage"
                    onClick={handleClick}
                  >
                    สนใจสมัคร คลิ๊ก!!!
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Card />
      <Footer />
    </>
  );
};

export default HomePage;

import { useEffect } from "react";
import "../../css/style.css";
import "../../css/responsive.css";
import Aos from "aos";
import "aos/dist/aos.css";
function About() {
  useEffect(() => {
    Aos.init({ duration: 3000 });
  }, []);
  return (
    <>
      <div className="about">
        <div className="container-fluid">
          <div className="row d_flex">
            <div className="col-md-6">
              <div
                className="titlepage text_align_left"
                data-aos="zoom-in-right"
              >
                <br />
                <br />
                <br />
                <br />
                <br />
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
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
              </div>
            </div>
            <div className="col-md-6">
              <div className="about_img text_align_center" data-aos="flip-down">
                <figure>
                  <img src="images/logo1.png" alt="#" />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* end about */}
      {/* start slider section */}
      <div className="row">
        <div className="col-md-12">
          <div id="myCarousel" className="carousel slide" data-ride="carousel">
            <ol className="carousel-indicators">
              <li
                data-target="#myCarousel"
                data-slide-to="0"
                className="active"
              ></li>
              <li data-target="#myCarousel" data-slide-to="1"></li>
              <li data-target="#myCarousel" data-slide-to="2"></li>
            </ol>
          </div>
        </div>
      </div>
    </>
  );
}
export default About;

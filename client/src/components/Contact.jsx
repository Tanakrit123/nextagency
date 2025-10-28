/*import React from "react";*/
import Header from "./Header";
import Footer from "./footer";
import "../../css/style.css";
import "../../css/responsive.css";
import Aos from "aos";
import { useEffect } from "react";
function Contact() {
  useEffect(() => {
    Aos.init(Aos.init({ duration: 2000 }));
  }, []);
  return (
    <>
      <Header />
      <div className="contact">
        <div className="container text-center">
          <div className="row ">
            <div className="col-md-12">
              <div className="titlepage text_align_center">
                <br />
                <br />
                <br />
                <br />
                <br />
                <h2 data-aos="zoom-out-right">ติดต่อเรา</h2>
              </div>
            </div>
          </div>
          <ul data-aos="zoom-out-left">
            <li>
              <i className="fa fa-phone" aria-hidden="true"></i>Call 099-4252949
              P'ปอ
            </li>
            <li>
              {" "}
              <i className="fa fa-envelope" aria-hidden="true"></i>
              <a href="Javascript:void(0)">Nexttimebigoth@gmail.com</a>
            </li>

            <h1>FACEBOOK</h1>
            <img src="images/facebook.png" width="300" alt=""></img>
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
}
export default Contact;

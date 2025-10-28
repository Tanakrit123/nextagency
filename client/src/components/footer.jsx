import "../../css/style.css";
import "../../css/responsive.css";
import { useState } from "react";
import { http } from "../utils";
import { Navigate, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
const Footer = () => {
  const [contact, setContact] = useState("");
  const [contactback, setContback] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (event) => {
    event.preventDefault();
    http
      .post("chat", {
        contact: contact,
        contactback: contactback,
      })
      .then((response) => {
        console.log(response);
        Swal.fire({
          icon: "success",
          title: "Registration Successful!",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          // รีเฟรชหน้าเว็บ
          window.location.reload();
        });
      });
  };

  return (
    <footer>
      <div className="footer">
        <div className="container">
          <div className="row">
            <div className="col-md-4 ">
              <div className="infoma">
                <h3>Contact Us</h3>
                <ul className="conta">
                  <li>
                    <i className="fa fa-phone" aria-hidden="true"></i>Call
                    099-4252949
                  </li>
                  <li>
                    {" "}
                    <i className="fa fa-envelope" aria-hidden="true"></i>
                    <a href="Javascript:void(0)">Nexttimebigoth@gmail.com</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-8">
              <div className="row border_left">
                <div className="col-md-12">
                  <div className="infoma">
                    <h3>Newsletter</h3>
                    <form className="form_subscri" onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-md-12"></div>
                        <div className="col-md-4">
                          <input
                            className="newsl"
                            placeholder="Enter your Story"
                            type="text"
                            name="contact"
                            onChange={(event) => setContact(event.target.value)}
                          />
                        </div>
                        <div className="col-md-4">
                          <input
                            className="newsl"
                            placeholder="Enter your contact"
                            type="text"
                            name="contback"
                            onChange={(event) =>
                              setContback(event.target.value)
                            }
                          />
                        </div>
                        <div className="col-md-4">
                          <button className="subsci_btn" type="submit">
                            subscribe
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
                <div className="col-md-9">
                  <div className="infoma">
                    <h3>Useful Link</h3>
                    <ul className="fullink">
                      <li>
                        <a href="/">Home</a>
                      </li>
                      <li>
                        <a href="/about">About</a>
                      </li>
                      <li>
                        <a href="/skating">Skating</a>
                      </li>
                      <li>
                        <a href="/shop">Shop</a>
                      </li>
                      <li>
                        <a href="/contact">Contact Us</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="infoma text_align_left">
                    <ul className="social_icon">
                      <li>
                        <a href="Javascript:void(0)">
                          <i className="bi bi-facebook" aria-hidden="true"></i>
                        </a>
                      </li>
                      <li>
                        <a href="Javascript:void(0)">
                          <i className="bi bi-twitter" aria-hidden="true"></i>
                        </a>
                      </li>
                      <li>
                        <a href="Javascript:void(0)">
                          <i className="bi bi-linkedin" aria-hidden="true"></i>
                        </a>
                      </li>
                      <li>
                        <a href="Javascript:void(0)">
                          <i className="bi bi-instagram" aria-hidden="true"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="copyright">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <p>
                  © 2020 All Rights Reserved. Design by{" "}
                  <a href="https://html.design/"> Nexttime Agency</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

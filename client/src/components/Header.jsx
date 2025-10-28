import { Link, useNavigate } from "react-router-dom";
import "../../css/style.css";
import "../../css/responsive.css";
import Swal from "sweetalert2";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Dropdown } from "react-bootstrap";
const Header = () => {
  const navigate = useNavigate();
  const handleLogout = async () => {
    const shouldDelete = await Swal.fire({
      title: "ยืนยันการออกจากระบบ",
      text: "คุณแน่ใจที่จะออกจากระบบหรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ใช่, ฉันต้องการออกจากระบบ!",
      cancelButtonText: "ยกเลิก",
    });
    if (shouldDelete.isConfirmed) {
      sessionStorage.removeItem("userId");
      sessionStorage.removeItem("status");
      navigate("/loginpage");
    }
  };

  return (
    <>
      <div className="header">
        <div className="container-fluid ">
          <div className="row d_flex">
            <div className="col-md-2 col-sm-3 col logo_section">
              <div className="full">
                <div className="center-desk">
                  <div className="logo">
                    <Link to="/">
                      <img src="images/logo1.png" alt="#" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-8 col-sm-12">
              <nav className="navigation navbar navbar-expand-md navbar-dark ">
                <button
                  className="navbar-toggler"
                  type="button"
                  data-toggle="collapse"
                  data-target="#navbarsExample04"
                  aria-controls="navbarsExample04"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarsExample04">
                  <ul className="navbar-nav mr-auto">
                    <li className="nav-item active">
                      <Link className="nav-link" to="/">
                        หน้าแรก
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/about">
                        เกี่ยวกับเรา
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/skating">
                        เอกสาร
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/shop">
                        กฏการแบน
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/contact">
                        ติดต่อสังกัด
                      </Link>
                    </li>
                    {/* เพิ่มลิงก์ไปยังหน้า Register */}
                    <li className="nav-item">
                      <Link className="nav-link" to="/register">
                        ลงทะเบียน
                      </Link>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>

            <div className="col-md-2">
              <ul className="email text_align_right">
                {sessionStorage.getItem("userId") ? (
                  <Dropdown>
                    <Dropdown.Toggle variant="link" id="dropdown-basic">
                      <i
                        className="bi bi-person h3 mx-3"
                        style={{ cursor: "pointer" }}
                        aria-hidden="true"
                      ></i>
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                      <Dropdown.Item as={Link} to="/myprofile">
                        ข้อมูลการสมัครของฉัน
                      </Dropdown.Item>
                      {sessionStorage.getItem("status") ? (
                        <Dropdown.Item as={Link} to="/admin">
                          ไปที่หน้า Admin
                        </Dropdown.Item>
                      ) : null}
                      <Dropdown.Item as={Link} to="/registervj">
                        สมัคร VJ
                      </Dropdown.Item>
                      <Dropdown.Item onClick={handleLogout}>
                        Logout
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                ) : (
                  // ถ้าไม่มีค่าแสดง icon Login
                  <li className="d_none">
                    <Link to="/loginpage">
                      <i className="bi bi-person-circle" aria-hidden="true"></i>
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;

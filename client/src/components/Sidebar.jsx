import { Link } from "react-router-dom";
import "./Sidebar.css";
const Sidebar = () => {
  return (
    <div
      className="d-flex flex-column align-items-center align-items-sm-start px-3 pt-2 text-white min-vh-100 side"
      style={{ backgroundColor: "#131212" }}
    >
      <div className="gg">
        <a
          href="/"
          className="d-flex align-items-center pb-3 mb-md-0 me-md-auto text-white text-decoration-none"
        >
          <span className="fs-5 d-none d-sm-inline">
            {/*<i className="bi bi-people m-2"></i>*/}
            <img
              src="../images/logo1.png"
              style={{ width: "100px" }}
              className="m-0 p-0"
            />
            Nxttime Agency
          </span>
        </a>
        <ul
          className="nav nav-pills flex-column mb-sm-auto mb-0 align-items-center align-items-sm-start"
          id="menu"
        >
          <li className="nav-item">
            <Link
              to="/admin"
              className="nav-link align-middle  text-white"
              style={{ fontSize: "20px" }}
            >
              <i className="bi bi-house-door-fill m-2"></i>{" "}
              <span className="ms-1 d-none d-sm-inline">Home</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/addbanner"
              className="nav-link  align-middle text-white"
              style={{ fontSize: "20px" }}
            >
              <i className="bi bi-card-image m-2"></i>
              <span className="ms-1 d-none d-sm-inline">Banner</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/addnews"
              className="nav-link align-middle text-white"
              style={{ fontSize: "20px" }}
            >
              <i className="bi bi-newspaper m-2"></i>{" "}
              <span className="ms-1 d-none d-sm-inline">News</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/banrules"
              className="nav-link align-middle text-white"
              style={{ fontSize: "20px" }}
            >
              <i className="bi bi-ban m-2"></i>{" "}
              <span className="ms-1 d-none d-sm-inline">Ban rules</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/adddocument"
              className="nav-link align-middle text-white"
              style={{ fontSize: "20px" }}
            >
              <i className="bi bi-file-earmark-code-fill m-2"></i>{" "}
              <span className="ms-1 d-none d-sm-inline">Document</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/dashbord/Allchart"
              className="nav-link align-middle text-white"
              style={{ fontSize: "20px" }}
            >
              <i className="bi bi-bar-chart-line-fill m-2"></i>{" "}
              <span className="ms-1 d-none d-sm-inline">Dashboard</span>
            </Link>
          </li>
          <li className="nav-item ">
            <a
              href="#submenu2"
              data-bs-toggle="collapse"
              className="nav-link  align-middle text-white"
              style={{ fontSize: "20px" }}
            >
              <i className="bi bi-person-raised-hand  m-2"></i>{" "}
              <span className="ms-1 d-none d-sm-inline"> VJ Page</span>
            </a>
            <ul
              className="collapse nav flex-column ms-1 "
              id="submenu2"
              data-bs-parent="#menu"
            >
              <li className="w-100 ">
                <Link to="/managevj" className="nav-link">
                  <span className="d-none d-sm-inline text-white align-middle">
                    Manage VJ
                  </span>{" "}
                </Link>
              </li>
              <li>
                <Link to="/managevjapprove" className="nav-link ">
                  <span className="d-none d-sm-inline text-white align-middle">
                    Manage VJ Approve
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/managevjreject" className="nav-link ">
                  <span className="d-none d-sm-inline text-white align-middle">
                    Manage VJ Reject
                  </span>
                </Link>
              </li>
            </ul>
          </li>
          <li className="nav-item ">
            <a
              href="#submenu3"
              data-bs-toggle="collapse"
              className="nav-link  align-middle text-white"
              style={{ fontSize: "20px" }}
            >
              <i className="bi bi-chat  m-2"></i>{" "}
              <span className="ms-1 d-none d-sm-inline">Chat</span>
            </a>
            <ul
              className="collapse nav flex-column ms-1 "
              id="submenu3"
              data-bs-parent="#menu"
            >
              <li className="w-100 ">
                <Link to="/chat" className="nav-link">
                  <span className="d-none d-sm-inline text-white align-middle">
                    New Chat
                  </span>{" "}
                </Link>
              </li>
              <li>
                <Link to="/chatdoo" className="nav-link ">
                  <span className="d-none d-sm-inline text-white align-middle">
                    Chat Readed
                  </span>
                </Link>
              </li>
            </ul>
          </li>
          {/*<li>
          <a
            href="#submenu3"
            data-bs-toggle="collapse"
            className="nav-link px-0 align-middle"
          >
            <i className="fs-4 bi-grid"></i>{" "}
            <span className="ms-1 d-none d-sm-inline">Products</span>{" "}
          </a>
          <ul
            className="collapse nav flex-column ms-1"
            id="submenu3"
            data-bs-parent="#menu"
          >
            <li className="w-100">
              <a href="#" className="nav-link px-0">
                {" "}
                <span className="d-none d-sm-inline">Product</span> 1
              </a>
            </li>
            <li>
              <a href="#" className="nav-link px-0">
                {" "}
                <span className="d-none d-sm-inline">Product</span> 2
              </a>
            </li>
            <li>
              <a href="#" className="nav-link px-0">
                {" "}
                <span className="d-none d-sm-inline">Product</span> 3
              </a>
            </li>
            <li>
              <a href="#" className="nav-link px-0">
                {" "}
                <span className="d-none d-sm-inline">Product</span> 4
              </a>
           </li>
          </ul>
        </li>*/}
        </ul>
        {/*<hr />
      <div className="dropdown pb-4">
        <a
          href="#"
          className="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
          id="dropdownUser1"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <img
            src="https://github.com/mdo.png"
            alt="hugenerd"
            width="30"
            height="30"
            className="rounded-circle"
          />
          <span className="d-none d-sm-inline mx-1">loser</span>
        </a>
        <ul
          className="dropdown-menu dropdown-menu-dark text-small shadow"
          aria-labelledby="dropdownUser1"
        >
          <li>
            <a className="dropdown-item" href="#">
              New project...
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Settings
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Profile
            </a>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Sign out
            </a>
          </li>
        </ul>
      </div>*/}
      </div>
    </div>
  );
};

export default Sidebar;

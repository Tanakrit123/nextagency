import React from "react";

function Sidebarsb() {
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark"
      style={{ width: "280px", height: "100vh" }}
    >
      <a
        href="/"
        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
      >
        <span className="fs-4">Sidebar</span>
      </a>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item mt-2">
          <a
            href="/admin"
            className="nav-link text-white"
            aria-current="page"
            style={{ fontSize: "20px" }}
          >
            <i className="bi bi-house-door-fill m-2"></i>
            Home
          </a>
        </li>
        <li>
          <a
            href="/Managevj"
            className="nav-link text-white"
            style={{ fontSize: "20px" }}
          >
            <i className="bi bi-person-raised-hand  m-2"></i>
            Manage VJ
          </a>
        </li>
        <li>
          <a
            href="/addbanner"
            className="nav-link text-white"
            style={{ fontSize: "20px" }}
          >
            <i className="bi bi-card-image m-2"></i>
            Banner
          </a>
        </li>
        <li>
          <a
            href="/addnews"
            className="nav-link text-white"
            style={{ fontSize: "20px" }}
          >
            <i className="bi bi-newspaper m-2"></i>
            News
          </a>
        </li>
      </ul>
      <hr />
      <div className="dropdown">
        <a
          href="#"
          className="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
          id="dropdownUser1"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <img
            src="https://github.com/mdo.png"
            alt=""
            width="32"
            height="32"
            className="rounded-circle me-2"
          />
          <strong>mdo</strong>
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
      </div>
    </div>
  );
}

export default Sidebarsb;

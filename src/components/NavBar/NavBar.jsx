import React from "react";
import { Link } from "react-router-dom";
import brandLogo from "../../components/image/logo.svg";

const NavBar = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg rounded-bottom-4">
        <div className="container">
          <Link to={"/"} className="navbar-brand col-lg-5 text-center">
            <img
              src={brandLogo}
              alt="brand"
              style={{ maxWidth: "150px" }}
              className="navbarBrand"
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarScroll"
            aria-controls="navbarScroll"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarScroll">
            <ul className="navbar-nav navbar-nav-scroll">
              <li className="nav-item">
                <div
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Product
                </div>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" href="#">
                      Action
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      Another action
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="#">
                      Something else here
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <Link to={"/templates"} className="nav-link">
                  Templates
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/pricing"} className="nav-link">
                  Pricing
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/reviews"} className="nav-link">
                  Reviews
                </Link>
              </li>
              <ul
                className="text-uppercase d-flex"
                style={{ listStyle: "none" }}
              >
                <li>
                  <Link
                    className="btn fw-bold mx-3 logInBtn"
                    href="#"
                    role="button"
                  >
                    log in
                  </Link>
                </li>
                <li>
                  <Link className="btn fw-bold freeBtn" href="#" role="button">
                    start free
                  </Link>
                </li>
              </ul>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;

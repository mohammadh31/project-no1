import React from "react";
import { Nav, Tab } from "react-bootstrap";
import menu from "./TapMenu";
import { Link } from "react-router-dom";
import greenArrow from "../../image/menuContentImage/green_arrow.svg";
import arrow from "../../image/iconsForMenu/Path.svg";

const ThirdSectionAtHome = () => {
  return (
    <div className="row TabMenuForThirdSection justify-content-center">
      <Tab.Container defaultActiveKey="first">
        <div className="col-lg-5 formForThirdSection justify-content-center d-flex">
          <Nav variant="pills" className="flex-column">
            {menu.map((item) => {
              return (
                <Nav.Item key={item.id} className="d-flex px-4 row flex-column">
                  <Nav.Link
                    eventKey={item.eventKey}
                    className="d-flex justify-content-between bg-transparent px-4 py-4"
                  >
                    <img
                      src={item.logo}
                      className="imglogo col-1 dark"
                      alt="logo"
                    />
                    <h4 className="px-5 col-7 w-100 text-dark text-start text-capitalize m-auto">
                      {item.title}
                    </h4>
                    <img src={arrow} className="pathArrow" alt="arrow" />
                  </Nav.Link>
                </Nav.Item>
              );
            })}
          </Nav>
        </div>
        <div className="col-lg-6">
          <Tab.Content>
            {menu.map((item) => {
              return (
                <Tab.Pane
                  key={item.id}
                  eventKey={item.eventKey}
                  className="imageParent cover-fill row"
                >
                  <div className="row">
                    <h2 className="text-capitalize">{item.content.heading}</h2>
                    <p className="fs-5 fw-medium lh-base text-break text-black-50">
                      {item.content.paragrafh}
                    </p>
                    <div>
                      <Link
                        className="text-uppercase"
                        style={{ color: "#01b289", letterSpacing: "1.5px" }}
                      >
                        {item.content.textLink}
                      </Link>
                      <img src={greenArrow} alt="greenArrow" className="px-4" />
                    </div>
                  </div>
                  <div className="row">
                    <img
                      src={item.content.contentImage}
                      alt="contantImg"
                      className="contantImg cover-full"
                    />
                  </div>
                </Tab.Pane>
              );
            })}
          </Tab.Content>
        </div>
      </Tab.Container>
      <div className="triangleInBackgroundAtSecondSection"></div>
    </div>
  );
};

export default ThirdSectionAtHome;

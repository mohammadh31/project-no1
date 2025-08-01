import React from "react";
import HeroChildrenNo1 from "./HeroChildrenNo1/HeroChildrenNo1";
import HeroChildrenNo2 from "./HeroChildrenNo2/HeroChildrenNo2";

const FirseSectionAtHome = () => {
  return (
    <div className="heroSection">
      <div className="triangleInBackground"></div>
      <div className="row mainSection m-auto my-5 container">
        <div className="childrenNo1 col-sm-6 d-flex align-self-center justify-content-lg-center">
          <HeroChildrenNo1 />
        </div>
        <div className="childrenNo2 col-sm-6">
          <HeroChildrenNo2 />
        </div>
      </div>
    </div>
  );
};

export default FirseSectionAtHome;

import React from "react";
import HeroImage from "../../../image/heroImage.png";

const HeroChildrenNo2 = () => {
  return (
    <div className="align-items-center justify-content-center shadowImage">
      <img
        src={HeroImage}
        alt="HeroImage"
        style={{ width: "100%", zIndex: "1" }}
      />
    </div>
  );
};

export default HeroChildrenNo2;

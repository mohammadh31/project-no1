import React from "react";
import withoutBonsaiImg from "../../../image/secondImgForHome.svg";
import withBonsaiImg from "../../../image/secondImgForHome2.svg";

const ChildeNo2ForSecondSectionAtHome = () => {
  return (
    <div className="row  justify-content-evenly m-auto container-lg">
      <div className="col-sm-5 px-5">
        <h5 className="text-capitalize text-center">without bonsai</h5>
        <div className="justify-content-center d-flex">
          <img
            src={withoutBonsaiImg}
            alt="with-bonsai"
            className="px-5 py-3"
            style={{
              maxWidth: "150%",
            }}
          />
        </div>
      </div>
      <div className="col-sm-5 px-5">
        <h5 className="text-capitalize text-center">with bonsai</h5>
        <div className="justify-content-center d-flex">
          <img
            src={withBonsaiImg}
            alt="without-bonsai"
            className="px-5 py-3"
            style={{ maxWidth: "150%" }}
          />
        </div>
      </div>
    </div>
  );
};

export default ChildeNo2ForSecondSectionAtHome;

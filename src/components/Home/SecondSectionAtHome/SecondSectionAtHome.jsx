import React from "react";
import ChildeNo1ForSecondSectionAtHome from "./ChildeNo1ForSecondSectionAtHome/ChildeNo1ForSecondSectionAtHome";
import ChildeNo2ForSecondSectionAtHome from "./ChildeNo2ForSecondSectionAtHome/ChildeNo2ForSecondSectionAtHome";

const SecondSectionAtHome = () => {
  return (
    <div className="row justify-content-center">
      <div className="header text-center">
        <ChildeNo1ForSecondSectionAtHome />
      </div>
      <div className="row px-5 my-5">
        <ChildeNo2ForSecondSectionAtHome />
      </div>
    </div>
  );
};

export default SecondSectionAtHome;

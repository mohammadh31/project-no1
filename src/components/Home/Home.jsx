import React from "react";
import FirseSectionAtHome from "./FirseSectionAtHome/FirseSectionAtHome";
import SecondSectionAtHome from "./SecondSectionAtHome/SecondSectionAtHome";
import ThirdSectionAtHome from "./ThirdSectionAtHome/ThirdSectionAtHome";
import FourthSectionAtHome from "./FourthSectionAtHome/FourthSectionAtHome";
import FifthSectionAtHome from "./FifthSectionAtHome/FifthSectionAtHome";

const Home = () => {
  return (
    <div className="heroHomePage mt-lg-5">
      <section
        className="firstSectionForHome my-lg-5 d-flex align-items-center m-auto container"
        style={{ overflow: "hidden" }}
      >
        <FirseSectionAtHome />
      </section>
      <section className="secondSectionForHome container mb-5 align-items-center py-5">
        <SecondSectionAtHome />
      </section>
      <section className="thirdSectionForHome container align-items-center py-5 m-auto">
        <ThirdSectionAtHome />
      </section>
      <section className="fourthSectionForHome container align-items-center py-5 m-auto">
        <FourthSectionAtHome />
      </section>
      <section className="fifthSectionForHome container align-items-center py-5 m-auto">
        <FifthSectionAtHome />
      </section>
      <section className="sixthSectionForHome container align-items-center py-5 m-auto">
        <FifthSectionAtHome />
      </section>
    </div>
  );
};

export default Home;

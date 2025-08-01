import React from "react";
import SecondChildAtFourthSection from "./SecondChildAtFourthSection/SecondChildAtFourthSection";

const FourthSectionAtHome = () => {
  return (
    <div className="row">
      <div className="row m-auto p-2">
        <h2 className="heading text-center lh-base align-items-center my-auto">
          Trusted by 500K+ self-employed workers
          <br />
          and small businesses
        </h2>
        <p className="fs-3 text-center text-break text lh-base fw-light text-black-50 my-auto">
          Whether you’re just getting started or your business is booming,
          Bonsai has you covered.
        </p>
      </div>
      <div className="row px-5 m-auto">
        <SecondChildAtFourthSection />
      </div>
    </div>
  );
};

export default FourthSectionAtHome;

import React from "react";
import data from "./data";

const SecondChildAtFourthSection = () => {
  return (
    <div className="secondChildren row m-auto justify-content-evenly">
      {data.map((item) => {
        return (
          <div className="col-lg-4 my-2 my-lg-4 float-start" key={item.id}>
            <div className="imgContant my-4">
              <img src={item.imageContent} alt={item.imageAlt} />
            </div>
            <div className="row text-start my-3 my-lg-5">
              <h3 className="my-auto">{item.heading}</h3>
              <p className="text-black-50 text-break text lh-base fw-light my-auto w-75">
                {item.body}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SecondChildAtFourthSection;

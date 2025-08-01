import React from "react";

const HeroChildrenNo1 = () => {
  return (
    <div className="align-items-center justify-content-center">
      <h1 className="fw-bolder">
        Everything you need to <br /> run your business.
      </h1>
      <p className="fw-medium my-sm-5">
        Bonsai’s all-in-one product suite with smart
        <br /> automation lets you focus on your passion, not
        <br /> your paperwork.
      </p>
      <div className="input-group shadowImage">
        <input
          type="email"
          placeholder="Enter your email"
          className="fw-medium  form-control border-2 searchInput"
          aria-describedby="button-addon2"
          style={{ borderColor: "#00b289" }}
        />
        <button
          type="submit"
          className="btn fw-bold text-uppercase p-lg-4"
          id="button-addon2"
          style={{ backgroundColor: "#00b289", color: "#fff" }}
        >
          start free
        </button>
      </div>
    </div>
  );
};

export default HeroChildrenNo1;

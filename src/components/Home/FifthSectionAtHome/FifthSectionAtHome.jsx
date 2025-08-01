import React from "react";
import data from "./data";

const FifthSectionAtHome = () => {
  return (
    <div
      id="carouselExampleSlidesOnly"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">
        {data.map((boxItem) => (
          <div
            className="carousel-item active row d-flex justify-content-center"
            key={boxItem.boxId}
          >
            {Object.values(boxItem.box).map((card) => (
              <div key={card.cardId} className="col-5">
                <div
                  className="imgParent overflow-hidden w-25 h-25"
                  style={{ width: "25%" }}
                >
                  <img
                    src={card.image}
                    alt={card.name}
                    className="cover-fill"
                    style={{ width: "50%" }}
                  />
                </div>
                <p className="text-break">{card.textContent}</p>
                <h3>{card.name}</h3>
                <p>{card.job}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FifthSectionAtHome;

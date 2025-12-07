import React from "react";
import "./Logofile.css";

const Logofile = () => {
  return (
    <div className="logo-container">
      <h1>OUR PROMISE TO YOU</h1>

      <div className="logoFile">
        <div className="logo-item">
          <img src="./Non-Gmo.png" alt="Non-GMO" />
          <h5>NON-GMO <br />Product</h5>
        </div>

        <div className="logo-item">
          <img src="./Click.png" alt="Ethical & Natural" />
          <h5>Ethical & Natural</h5>
        </div>
        <div className="logo-item">
          <img src="./Heart.png" alt="Quality Guaranteed" />
          <h5>Quality you’ll <br />Love Guaranteed</h5>
        </div>

        <div className="logo-item">
          <img src="./Delivery.png" alt="Minimum Order" />
          <h5>Minimum Order <br />Value ₹255</h5>
        </div>

        <div className="logo-item">
          <img src="./Like.png" alt="Best Services" />
          <h5>Best Services</h5>
        </div>
      </div>
    </div>
  );
};

export default Logofile;

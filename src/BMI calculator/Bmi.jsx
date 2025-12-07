import React, { useState } from "react";

// import 'bootstrap-icons/font/bootstrap-icons.css';
import "./Bmi.css";
function Bmi() {
  const [age, setAge] = useState(21);
  const [height, setHeight] = useState(0);
  const [weight, setWeight] = useState(0);
  const [bmi, setBmi] = useState(0);

  function handleAge(e) {
    setAge(e.target.value);
  }

  function handleHeight(e) {
    setHeight(e.target.value);
  }

  function handleWeight(e) {
    setWeight(e.target.value);
  }
  function handleClear() {
    setAge("");
    setHeight("");
    setWeight("");
    setBmi(null);
  }
  function handleBmiAnswer() {
    var bodyWeight = parseFloat(weight);
    var personHeight = parseFloat(height) / 100;
    if (personHeight > 0 && bodyWeight > 0) {
      const calculatedBmi = bodyWeight / Math.pow(personHeight, 2);
      setBmi(calculatedBmi);
    } else {
      setBmi(null);
      alert("Please enter valid height and weight!");
    }
  }
  return (
    <div
      className=" bg-warning bg-opacity-75 needs-validation"
      style={{ height: "326px", width: "500px", margin: "auto" }}
    >
      <div className="d-flex gap-5">
        <h5 className="d-flex gap-5 mt-3 ms-4">
          Age
          <span>
            <input
              onChange={handleAge}
              type="text"
              value={age}
              className="form-control ms-2"
              size={6}
              height={10}
              required
            />
          </span>
        </h5>
        <h4 className="mt-3 ms-4">ages : 2 - 120</h4>
      </div>
      <div className="d-flex text-start mt-3 ms-4">
        <h5 className="d-flex gap-4">
          Gender
          <div className="d-flex align-items-center gap-3">
            <input
              type="radio"
              id="male"
              name="gender"
              value="male"
              className="large-radio"
              required
            />
            <label htmlFor="male" class="form-label">Male</label>

            <input
              type="radio"
              id="female"
              name="gender"
              value="female"
              className="large-radio"
              required

            />
            <label htmlFor="female" class="form-label">Female</label>
          </div>
        </h5>
      </div>
      <div>
        <h5 className="d-flex gap-4 mt-3 ms-4">
          Height :
          <input
            value={height}
            onChange={handleHeight}
            type="text"
            className="form-control"
            style={{ width: "260px" }}
            placeholder="cm"
            required
          />
        </h5>
      </div>
      <div>
        <h5 className="d-flex gap-4 mt-3 ms-4">
          Weight :
          <input
            value={weight}
            onChange={handleWeight}
            type="text"
            className="form-control"
            style={{ width: "260px" }}
            placeholder="kg"
            required
          />
        </h5>
      </div>
      <div className="d-flex gap-2 ">
        <button
          onClick={handleBmiAnswer}
          className="btn btn-success "
          style={{ width: "120px", marginLeft: "125px" }}
        >
          Calculate <i className="bi bi-play-circle"></i>
        </button>
        <button
          onClick={handleClear}
          className="btn btn-secondary opacity-100"
          style={{ width: "70px", marginRight: "100px" }}
        >
          Clear
        </button>
      </div>
      {bmi !== null && (
        <div className=" answer mt-3 bg-secondary p-2">
          <h5 className="text-center text-white ms-4 ">
            BMI : {bmi.toFixed(1)} kg/m2{" "}
          </h5>
        </div>
      )}
    </div>
  );
}

export default Bmi;

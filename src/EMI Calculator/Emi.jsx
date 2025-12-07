import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Emi.css";
function Emi() {
  const [amount, setAmount] = useState("");
  const [year, setYear] = useState("");
  const [intrest, setIntrest] = useState("");
  const [calculatedEmi, setEmi] = useState("");
  function handleAmountChange(e) {
    setAmount(e.target.value);
  }
  function handleYearChange(e) {
    setYear(e.target.value);
  }
  function handleIntrestChange(e) {
    setIntrest(e.target.value);
  }
  function handleCalculateEmi() {
    
    var p = Number(amount);
    var y = Number(year) * 12;
    var i = Number(intrest) / 12 / 100;
    var emi = (p * i * Math.pow(1 + i, y)) / (Math.pow(1 + i, y)-1) ;
    if(!p||!y||!i){
      setEmi(0)
    }else{
      setEmi(emi.toFixed(1));
    }
    
  }
  return (
    <div
      className=" container-fluid  h-100 border border-2 border-secondary"
      style={{ width: "700px" }}
    >
      <div
        className="firstContainer container-fluid d-flex gap-5"
        style={{ marginTop: "20px" }}
      >
        <p>
          Amount you need{" "}
          <input
            type="text"
            onChange={handleAmountChange}
            value={amount}
            style={{ width: "100px" }}
            required
          />
        </p>
        <p>
          for{" "}
          <input
            onChange={handleYearChange}
            type="text"
            value={year}
            style={{ width: "50px" }}
            required
          />
          years
        </p>
        <p style={{ marginLeft: "30px" }}>
          Intrest rate{" "}
          <input
            type="text"
            onChange={handleIntrestChange}
            value={intrest}
            style={{ width: "60px" }}
            required
          />
          %
        </p>
      </div>
      <div className="rangeInput d-flex gap-5 ms-4 top-5 ">
        <input
          onChange={handleAmountChange}
          type="range"
          className="form-range"
          min="1000"
          max="1000000"
          step="1000"
          value={amount}
          style={{ width: "220px" }}
          
        />
        <input
          onChange={handleYearChange}
          type="range"
          className="form-range"
          min="1"
          max="6"
          step="1"
          value={year}
          style={{ width: "160px" }}
        />
        <input
          onChange={handleIntrestChange}
          type="range"
          className="form-range"
          min="2.5"
          max="10"
          value={intrest}
          style={{ width: "160px", marginRight: "10px" }}
        />
      </div>
      <button
        className="btn btn-primary "
        onClick={handleCalculateEmi}
        style={{ marginLeft: "570px", marginTop: "50px" }}
      >
        Calculate
      </button>
      <div>
        <p
          className="paragraph w-100 text-white text-start p-3"
          style={{
            marginRight: "700px",
            marginTop: "50px",
            fontSize: "20px",
            height: "60px",
          }}
        >
          Your Monthly EMI will be {Math.round(calculatedEmi).toLocaleString('en-in', {style: 'currency', currency: 'INR'})} per {year*12}month .
          <a href="#" className="paragraph " style={{ fontSize: "16px" }}>
            Apply for a Personal Loan.
          </a>
        </p>
      </div>
    </div>
  );
}

export default Emi;

import React, { useState } from "react";
import Header from "../utils/Header";
import InputFeild from "../utils/InputFeild";
import Button from "../utils/Button";

const BMICard = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBMI] = useState("");
  const [message, setMessage] = useState("");

  function calculateBMI(e) {
    e.preventDefault();

    if (!weight || !height) {
      alert("Please enter valid Weight and Height");
      return;
    }

    const heightInMeters = Number(height) / 100;
    const bmiValue = Number(weight) / (heightInMeters * heightInMeters);

    setBMI(bmiValue.toFixed(1));

    if (bmiValue < 18.5) {
      setMessage("Underweight");
    } else if (bmiValue < 25) {
      setMessage("Healthy Weight");
    } else if (bmiValue < 30) {
      setMessage("Overweight");
    } else {
      setMessage("Obese");
    }
  }

  function resetBMI() {
    setWeight("");
    setHeight("");
    setBMI("");
    setMessage("");
  }

  return (
    <div className="h-auto w-96 bg-slate-100 rounded-lg shadow-lg p-4 flex flex-col gap-4 justify-center items-center">
      <form onSubmit={calculateBMI} className="flex flex-col gap-4">
        
        <div className="flex justify-center">
          <Header />
        </div>

        <div className="flex flex-col gap-4">
          <InputFeild
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            label="Weight (kg)"
            placeholder="Enter Weight in KG"
          />

          <InputFeild
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            label="Height (cm)"
            placeholder="Enter Height in CM"
          />
        </div>

        <div className="flex justify-center gap-4">
          <Button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded-xl border-2 hover:bg-blue-600 cursor-pointer"
            name="Calculate"
          />

          <Button
            type="button"
            onClick={resetBMI}
            className="bg-red-500 text-white p-2 rounded-xl border-2 hover:bg-red-600 cursor-pointer"
            name="Reset"
          />
        </div>

        {bmi && (
          <>
            <div>
              <h6 className="font-semibold">Your BMI : {bmi}</h6>
            </div>

            <div>
              <p>
                You are : <strong>{message}</strong>
              </p>
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default BMICard;
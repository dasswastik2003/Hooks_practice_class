import React, { useState } from "react";

export default function FormInput() {
  const [inputValue, setInputValue] = useState("");   // store input text
  const [submittedValue, setSubmittedValue] = useState(""); // store submitted text
  const [showPopup, setShowPopup] = useState(false);  // popup visibility

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page refresh
    if (inputValue.trim() === "") return; // avoid empty input
    setSubmittedValue(inputValue); // store the entered text
    setShowPopup(true); // show popup
    setInputValue(""); // clear input after submit
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Enter Something</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type here..."
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button type="submit">Submit</button>
      </form>

      {/* Conditional Rendering for Popup */}
      {showPopup && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "#f8450eff",
            border: "1px solid #ccc",
            borderRadius: "5px",
            backgroundPosition: "top-right",
          }}
        >
          <h3>Popup</h3>
          <p>You entered: <b>{submittedValue}</b></p>
          <button onClick={() => setShowPopup(false)}>Close</button>
        </div>
      )}
      
    </div>
  );
}

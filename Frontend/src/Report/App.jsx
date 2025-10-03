import React from "react";
import HygieneForm from "./assets/components/HygienePortal";
// import ComplaintsList from './assets/components/ComplaintList';

function App() {
  return (
    <div>
      <center>
        <h1 
          className="heading1" 
          style={{ 
            color: "black"
          }}
        >
          <u>College Hygiene Portal</u>
        </h1>
      </center>
      <center>
        <h2 
          className="heading2" 
          style={{ color: "#333" }}
        >
          "Your Feedback, Our Commitment to Action"
        </h2>
      </center>
      <HygieneForm />
      {/* <ComplaintsList /> */}
    </div>
  );
}

export default App;

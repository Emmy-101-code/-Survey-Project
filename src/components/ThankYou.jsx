import React from "react";

export default function ThankYou({ restart }) {
  return (
    <div className="page center">
      <div className="card hero">
        <h1 className="title">Thank you!</h1>
        <p className="subtitle">
          We appreciate your time — your responses will help shape educational & skills programs.
        </p>
        <button className="btn primary" onClick={restart}>Take Survey Again</button>
        <p className="small muted">You can share this survey with classmates and colleagues.</p>
      </div>
    </div>
  );
}

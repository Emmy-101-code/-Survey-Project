import React from "react";

export default function Landing({ startSurvey }) {
  return (
    <div className="page center">
      <div className="card hero">
        <h1 className="title">Education & Skills Survey</h1>
        <p className="subtitle">
          Help shape the future of learning. Your answers will guide improvements in education, skills training, and youth empowerment.
        </p>
        <button className="btn primary" onClick={startSurvey}>
          Start Survey
        </button>
        <p className="small">Takes about 8–12 minutes • Mobile friendly</p>
      </div>
    </div>
  );
}

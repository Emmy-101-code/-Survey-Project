import React, { useState, useEffect } from "react";
import QuestionCard from "./QuestionCard";
import ProgressBar from "./ProgressBar";

export default function Survey({
  questions,
  currentIndex,
  setCurrentIndex,
  answers,
  updateAnswer,
  onSubmit,
}) {
  const [localIndex, setLocalIndex] = useState(currentIndex);

  useEffect(() => setLocalIndex(currentIndex), [currentIndex]);

  const total = questions.length;
  const q = questions[localIndex];

  const goNext = () => {
    if (q.required) {
      const ans = answers[q.id];
      if (ans === undefined || ans === null || (Array.isArray(ans) && ans.length === 0) || ans === "") {
        alert("This question is required. Please answer before proceeding.");
        return;
      }
    }

    if (localIndex < total - 1) {
      setLocalIndex(localIndex + 1);
      setCurrentIndex(localIndex + 1);
    } else {
      onSubmit();
    }
  };

  const goPrev = () => {
    if (localIndex > 0) {
      setLocalIndex(localIndex - 1);
      setCurrentIndex(localIndex - 1);
    }
  };

  return (
    <div className="page">
      <header className="survey-header">
        <div className="brand">
          <h2>EduSurvey</h2>
          <p className="section-tag">{q.section}</p>
        </div>
        <ProgressBar value={((localIndex + 1) / total) * 100} />
      </header>

      <main className="container">
        <QuestionCard
          question={q}
          answer={answers[q.id]}
          updateAnswer={(val) => updateAnswer(q.id, val)}
        />

        <div className="nav-row">
          <button className="btn ghost" onClick={goPrev} disabled={localIndex === 0}>
            Previous
          </button>

          <div className="nav-right">
            <span className="small muted">{localIndex + 1} / {total}</span>
            <button className="btn primary" onClick={goNext}>
              {localIndex === total - 1 ? "Submit" : "Next"}
            </button>
          </div>


{/* Footer section */}
<footer className="survey-footer">
  <p style={{
    textAlign: "center",
    fontSize: "0.9rem",
    color: "#666",
    marginTop: "20px"
  }}>
    © 2025 Education & Skills Survey|Powered by Emmanuel Okunola
  </p>
</footer>


        </div>
      </main>
    </div>
  );
}

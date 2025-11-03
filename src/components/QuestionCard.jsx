import React, { useState, useEffect } from "react";

export default function QuestionCard({ question, answer, updateAnswer }) {
  const [otherText, setOtherText] = useState("");
  const [localAnswer, setLocalAnswer] = useState(answer ?? (question.type === "checkbox" ? [] : ""));

  // 🟩 This effect ensures the previously selected answer stays selected when navigating back
  useEffect(() => {
    setLocalAnswer(answer ?? (question.type === "checkbox" ? [] : ""));
  }, [answer, question]);

  // 🟦 This effect updates the stored answer (and also handles "Other" input logic)
  useEffect(() => {
    if (Array.isArray(localAnswer) && localAnswer.some(a => a.startsWith("Other"))) {
      updateAnswer(question.id, localAnswer.map(a => a.startsWith("Other") ? `Other: ${otherText}` : a));
    } else if (typeof localAnswer === "string" && localAnswer.startsWith("Other") && otherText) {
      updateAnswer(question.id, `Other: ${otherText}`);
    } else {
      updateAnswer(question.id, localAnswer);
    }
  }, [localAnswer, otherText]);

  // 🟨 This part below ensures answers persist in localStorage (the MAIN FIX)
  // It automatically saves selected answers and reloads them when you return.
  useEffect(() => {
    const savedAnswers = JSON.parse(localStorage.getItem("surveyAnswers")) || {};
    if (savedAnswers[question.id]) {
      setLocalAnswer(savedAnswers[question.id]);
    }
  }, [question.id]);

  useEffect(() => {
    const savedAnswers = JSON.parse(localStorage.getItem("surveyAnswers")) || {};
    savedAnswers[question.id] = localAnswer;
    localStorage.setItem("surveyAnswers", JSON.stringify(savedAnswers));
  }, [localAnswer]);

  // 🟧 Radio input handler
  const onRadioChange = (val) => {
    setLocalAnswer(val);
  };

  // 🟪 Checkbox input handler
  const onCheckboxChange = (val) => {
    setLocalAnswer(prev => {
      if (!Array.isArray(prev)) prev = [];
      if (prev.includes(val)) return prev.filter(v => v !== val);
      return [...prev, val];
    });
  };

  return (
    <div className="card question-card">
      <h3 className="q-text">{question.text}</h3>

      <div className="options">
        {question.type === "radio" && question.options.map((opt, i) => (
          <label className="option" key={i}>
            <input
              type="radio"
              name={`q-${question.id}`}
              checked={localAnswer === opt || (localAnswer === `Other: ${otherText}` && opt.startsWith("Other"))}
              onChange={() => onRadioChange(opt)}
            />
            <span>{opt}</span>
          </label>
        ))}

        {question.type === "checkbox" && question.options.map((opt, i) => (
          <label className="option" key={i}>
            <input
              type="checkbox"
              checked={Array.isArray(localAnswer) && localAnswer.includes(opt)}
              onChange={() => onCheckboxChange(opt)}
            />
            <span>{opt}</span>
          </label>
        ))}

        {question.type === "scale" && (
          <div className="scale-row">
            {question.options.map((opt) => (
              <label key={opt} className="scale-option">
                <input
                  type="radio"
                  name={`q-${question.id}`}
                  checked={localAnswer === opt}
                  onChange={() => onRadioChange(opt)}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        )}

        {question.type === "text" && (
          <textarea
            className="text-input"
            rows="4"
            value={localAnswer || ""}
            onChange={(e) => { 
              setLocalAnswer(e.target.value); 
              updateAnswer(question.id, e.target.value); 
            }}
            placeholder="Type your answer..."
          />
        )}

        {(
          (question.type === "radio" && typeof localAnswer === "string" && localAnswer.startsWith("Other")) ||
          (Array.isArray(localAnswer) && localAnswer.some(a => a.startsWith("Other")))
        ) && (
          <div className="other-input">
            <input
              type="text"
              value={otherText}
              onChange={(e) => setOtherText(e.target.value)}
              placeholder="Please specify..."
            />
          </div>
        )}
      </div>
    </div>
  );
}

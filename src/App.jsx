import React, { useState } from "react";
import Landing from "./components/Landing";
import Survey from "./components/Survey";
import ThankYou from "./components/ThankYou";
import { QUESTIONS } from "./data/questions";

export default function App() {
  const [stage, setStage] = useState("landing"); // 'landing' | 'survey' | 'thankyou'
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const questionList = QUESTIONS;

  const startSurvey = () => {
    setStage("survey");
    setCurrentIndex(0);
  };

  const updateAnswer = (qid, value) => {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  const handleSubmit = () => {
    console.log("Survey submitted:", answers);
    setStage("thankyou");
  };

  if (stage === "landing") {
    return <Landing startSurvey={startSurvey} />;
  }

  if (stage === "survey") {
    return (
      <Survey
        questions={questionList}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
        answers={answers}
        updateAnswer={updateAnswer}
        onSubmit={handleSubmit}
      />
    );
  }

  if (stage === "thankyou") {
    return <ThankYou restart={() => { setAnswers({}); setStage("landing"); }} />;
  }

  return null;
}

import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import type { Question } from "../types/Question";

export function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const [bestScore, setBestScore] = useState<number>(() => {
  const saved = localStorage.getItem("bestScore");
  return saved ? Number.parseInt(saved, 10) : 0;
});

  const handleResetBest = () => {
    localStorage.removeItem("bestScore");
    setBestScore(0);
  };

  if (!location.state) {
    return (
      <div className="container">
        <h2>Результат не найден</h2>
        <button onClick={() => navigate("/")}>На главную</button>
      </div>
    );
  }

  const { score, total, questions, userAnswers } = location.state as {
    score: number;
    total: number;
    questions: Question[];
    userAnswers: (number | null)[];
  };

  return (
    <div className="container">
      <h2>Результат</h2>
      <p>Вы ответили правильно на</p>
      <div className="score">{score} из {total}</div>
      <div className="best-score">Лучший результат: {bestScore}</div>
      <div className="detailed-results">
        {questions.map((q, idx) => {
          const userAns = userAnswers[idx];
          const isCorrect = userAns === q.correctAnswerIndex;

          return (
            <div
              key={q.id}
              className={`result-item ${isCorrect ? "correct" : "wrong"}`}
            >
              <p>
                <strong>
                  {idx + 1}. {q.question}
                </strong>
              </p>
              <p>Ваш ответ: {userAns !== null ? q.options[userAns] : "Не отвечен"}</p>
              <p>Правильный ответ: {q.options[q.correctAnswerIndex]}</p>
            </div>
          );
        })}
      </div>
      <button onClick={() => navigate("/")}>Новая викторина</button>
      <button onClick={handleResetBest} className="secondary">
        Сбросить рекорд
      </button>
    </div>
  );
}

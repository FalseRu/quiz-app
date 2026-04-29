import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions as allQuestions } from "../data/questions";
import { QuestionCard } from "../components/QuestionCard";

export function Quiz() {
  const navigate = useNavigate();
  const [quizQuestions] = useState(allQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<(number | null)[]>(
    Array(allQuestions.length).fill(null)
  );

  const currentQuestion = quizQuestions[currentIndex];
  const totalQuestions = quizQuestions.length;

  const handleOptionChange = (optionIndex: number) => {
    setSelectedOptions((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIndex;
      return next;
    });
  };

  const finishQuiz = () => {
    let score = 0;

    selectedOptions.forEach((selected, idx) => {
      if (selected === quizQuestions[idx].correctAnswerIndex) {
        score += 1;
      }
    });

    const bestScore = localStorage.getItem("bestScore");
    const currentBest = bestScore ? Number.parseInt(bestScore, 10) : 0;

    if (score > currentBest) {
      localStorage.setItem("bestScore", score.toString());
    }

    navigate("/result", {
      state: {
        score,
        total: totalQuestions,
        questions: quizQuestions,
        userAnswers: selectedOptions,
      },
    });
  };

  const handleNext = () => {
    if (selectedOptions[currentIndex] === null) {
      window.alert("Пожалуйста, выберите ответ.");
      return;
    }

    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    if (window.confirm("Завершить викторину и посмотреть результат?")) {
      finishQuiz();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSkip = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    finishQuiz();
  };

  return (
    <main className="container">
      <div className="progress-bar-container" aria-hidden="true">
        <div
          className="progress-bar-fill"
          style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
        />
      </div>

      <p className="progress">
        Вопрос {currentIndex + 1} из {totalQuestions}
      </p>

      <QuestionCard
        question={currentQuestion}
        selectedOption={selectedOptions[currentIndex]}
        onOptionChange={handleOptionChange}
      />

      <div className="actions-row">
        {currentIndex > 0 && (
          <button className="secondary" onClick={handlePrev}>
            Назад
          </button>
        )}
        <button onClick={handleSkip} className="secondary">
          Пропустить
        </button>
        <button onClick={handleNext}>
          {currentIndex === totalQuestions - 1 ? "Завершить" : "Далее"}
        </button>
      </div>
    </main>
  );
}

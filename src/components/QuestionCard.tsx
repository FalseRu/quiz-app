import type { Question } from "../types/Question";

interface Props {
  question: Question;
  selectedOption: number | null;
  onOptionChange: (optionIndex: number) => void;
}

export function QuestionCard({ question, selectedOption, onOptionChange }: Props) {
  return (
    <section className="question-card">
      <h3>{question.question}</h3>
      <div className="options-list">
        {question.options.map((option, index) => (
          <label
            key={index}
            className={`option ${selectedOption === index ? "selected" : ""}`}
          >
            <input
              type="radio"
              name={`question-${question.id}`}
              value={index}
              checked={selectedOption === index}
              onChange={() => onOptionChange(index)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

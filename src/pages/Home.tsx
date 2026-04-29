import { useNavigate } from "react-router-dom";

export function Home() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/quiz");
  };

  return (
    <div className="container">
      <h1>Добро пожаловать в квиз-викторину!</h1>
      <p>Проверьте свои знания, ответив на несколько вопросов.</p>
      <button onClick={handleStart}>Начать</button>
    </div>
  );
}

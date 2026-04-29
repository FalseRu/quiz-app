import type { Question } from "../types/Question";

export const questions: Question[] = [
  {
    id: 1,
    question: "Какая планета называется Красной планетой?",
    options: ["Венера", "Марс", "Юпитер", "Сатурн"],
    correctAnswerIndex: 1,
  },
  {
    id: 2,
    question: "Кто написал роман «Война и мир»?",
    options: ["Ф. М. Достоевский", "Л. Н. Толстой", "А. С. Пушкин", "И. С. Тургенев"],
    correctAnswerIndex: 1,
  },
  {
    id: 3,
    question: "Сколько континентов на Земле?",
    options: ["5", "6", "7", "8"],
    correctAnswerIndex: 2,
  },
  {
    id: 4,
    question: "Какой язык используется для стилизации веб-страниц?",
    options: ["HTML", "Python", "CSS", "SQL"],
    correctAnswerIndex: 2,
  },
  {
    id: 5,
    question: "Сколько будет 8 x 7?",
    options: ["54", "56", "64", "48"],
    correctAnswerIndex: 1,
  },
];

"use client";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

type QuizAnswers = {
  hairType?: string;
  washFrequency?: string;
  benefit?: string;
  trouble?: string;
  hairColor?: string;
};

type QuizContextType = {
  answers: QuizAnswers;
  setAnswer: (question: keyof QuizAnswers, answer: string) => void;
  clearAnswers: () => void;
};

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<QuizAnswers>({});

  useEffect(() => {
    const stored = localStorage.getItem("quiz-answers");
    if (stored) {
      setAnswers(JSON.parse(stored));
    }
  }, []);

  const setAnswer = (question: keyof QuizAnswers, answer: string) => {
    setAnswers((prev) => {
      const updated = { ...prev, [question]: answer };
      localStorage.setItem("quiz-answers", JSON.stringify(updated));
      return updated;
    });
  };

  const clearAnswers = () => {
    setAnswers({});
    localStorage.removeItem("quiz-answers");
  };

  return (
    <QuizContext.Provider value={{ answers, setAnswer, clearAnswers }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz must be used within QuizProvider");
  }
  return context;
}

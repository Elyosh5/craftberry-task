"use client";
import { useQuiz } from "@/app/context/QuizContext";
import Progress from "@/components/Progress";
import Link from "next/link";
import { useState } from "react";

const page = () => {
  const buttons = [
    "Anti-breakage",
    "Hydration",
    "Soothing dry scalp",
    "Repairs appearance of damaged hair",
    "Volume",
    "Curl and coil enhancing",
  ];
  const letters = ["a", "b", "c", "d", "e", "f"];
  const { answers, setAnswer } = useQuiz();
  const [selected, setSelected] = useState<string>(answers.benefit || "");
  const [error, setError] = useState<string>("");

  const handleClick = (buttonText: string) => {
    setSelected(buttonText);
    setAnswer("benefit", buttonText);
  };

  return (
    <div className="quiz-1 h-screen py-8">
      <div className="quiz-container h-full flex flex-col items-center justify-center gap-[37px] px-4">
        <div className="progress-wrapper transition-all duration-700  xl:absolute  top-[20%] xl:left-auto xl:translate-x-0 xl:right-28 xl:top-100">
          <Progress current={3} />
        </div>

        <h1 className="max-w-[583px] text-center">
          What benefit do you look for in your hair products?
        </h1>
        {error && <p className="text-red-500">{error}</p>}

        <div className="quiz-buttons flex gap-2.5 flex-wrap items-center justify-center max-w-[700px]">
          {buttons.map((buttonText, index) => (
            <button
              key={index}
              className={`quiz-buttons transition-colors ${
                selected === buttonText
                  ? "bg-[rgba(195,237,255,1)] border-[rgba(91,193,237,1)]"
                  : ""
              }`}
              onClick={() => handleClick(buttonText)}
            >
              {letters[index]}. {buttonText}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3.5">
          <Link
            href={"/quiz/2"}
            className="inline-block underline text-[rgba(103,116,135,1)]"
          >
            Back
          </Link>
          <Link
            href={"/quiz/4"}
            onClick={(e) => {
              if (!selected) {
                e.preventDefault();
                setError("Please select an option to proceed.");
              } else {
                setError("");
              }
            }}
            className="bg-[rgba(195,237,255,1)] flex w-[189px] h-12 rounded-lg items-center justify-center gap-2"
          >
            Next question
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              className="relative top-px"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_2_55)">
                <path
                  d="M13.3517 5.38135L17.2527 9.28229L0.717364 9.28219L0.717365 10.7174L17.2527 10.7173L13.3517 14.6183L14.3666 15.6332L20 9.9998L14.3666 4.36643L13.3517 5.38135Z"
                  fill="#1C2635"
                />
              </g>
              <defs>
                <clipPath id="clip0_2_55">
                  <rect width="20" height="20" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;

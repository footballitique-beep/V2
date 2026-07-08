import React, { useState } from "react";
import { questions, AXIS_NAMES } from "../../data/questions";
import { Button } from "../../components/ui/button";
import { recordAnswer } from "../../lib/shareUtils";

interface QuizProps {
  mode: 'normal' | 'rapid';
  onComplete: (results: AxisResults) => void;
  onNavigateToHome?: () => void;
}

export interface AxisResults {
  [key: number]: {
    left: number;
    right: number;
    neutral: number;
  };
}

const RESPONSE_OPTIONS = [
  { value: 2, label: "Absolument d'accord", color: "#4a7c59" },
  { value: 1, label: "Plutôt d'accord", color: "#6b9a5f" },
  { value: 0, label: "Neutre ou sans avis", color: "#c4c4c4" },
  { value: -1, label: "Plutôt pas d'accord", color: "#e85d5d" },
  { value: -2, label: "Absolument pas d'accord", color: "#c93a3a" }
];

export const Quiz = ({ mode, onComplete, onNavigateToHome }: QuizProps): JSX.Element => {
  const [shuffledQuestions] = useState(() => {
    if (mode === 'normal') {
      const shuffled = [...questions];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    } else {
      const questionsByAxis: { [key: number]: typeof questions } = {
        1: [], 2: [], 3: [], 4: [], 5: []
      };

      questions.forEach(q => {
        questionsByAxis[q.axisType].push(q);
      });

      const selectedQuestions: typeof questions = [];
      selectedQuestions.push(...questionsByAxis[1].sort(() => Math.random() - 0.5).slice(0, 9));
      selectedQuestions.push(...questionsByAxis[2].sort(() => Math.random() - 0.5).slice(0, 10));
      selectedQuestions.push(...questionsByAxis[3].sort(() => Math.random() - 0.5).slice(0, 11));
      selectedQuestions.push(...questionsByAxis[4].sort(() => Math.random() - 0.5).slice(0, 9));
      selectedQuestions.push(...questionsByAxis[5].sort(() => Math.random() - 0.5).slice(0, 6));

      for (let i = selectedQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [selectedQuestions[i], selectedQuestions[j]] = [selectedQuestions[j], selectedQuestions[i]];
      }

      return selectedQuestions;
    }
  });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<{ [key: number]: number }>({});
  const [sessionId] = useState(() => crypto.randomUUID());

  const handleResponse = (value: number) => {
    const newResponses = { ...responses, [currentQuestion]: value };
    setResponses(newResponses);

    recordAnswer(sessionId, question.id, question.axisType, value, mode);

    if (currentQuestion < shuffledQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults(newResponses);
    }
  };

  const calculateResults = (allResponses: { [key: number]: number }) => {
    const axisResults: AxisResults = {
      1: { left: 0, right: 0, neutral: 0 },
      2: { left: 0, right: 0, neutral: 0 },
      3: { left: 0, right: 0, neutral: 0 },
      4: { left: 0, right: 0, neutral: 0 },
      5: { left: 0, right: 0, neutral: 0 }
    };

    shuffledQuestions.forEach((question, index) => {
      const response = allResponses[index];

      if (response === 0) {
        axisResults[question.axisType].neutral += 1;
      } else {
        const adjustedValue = question.side === 1 ? response : -response;

        if (adjustedValue > 0) {
          axisResults[question.axisType].left += Math.abs(adjustedValue);
        } else if (adjustedValue < 0) {
          axisResults[question.axisType].right += Math.abs(adjustedValue);
        }
      }
    });

    onComplete(axisResults);
  };

  const question = shuffledQuestions[currentQuestion];

  return (
    <div className="bg-white overflow-hidden w-full min-h-screen flex flex-col">
      <header className="w-full bg-[#ff0000] relative py-1.5 px-4">
        <div className="w-full flex items-center justify-center relative">
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={onNavigateToHome}>
            <img
              src="/images/Sans_titre_(10).png"
              alt="Logo Footballitique"
              className="w-[44px] h-[44px] object-contain"
            />
            <h1 className="[font-family:'Inter',Helvetica] font-bold text-white text-2xl [text-shadow:2px_2px_4px_rgba(0,0,0,0.3)] tracking-wide whitespace-nowrap">
              Footballitique
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-4 py-8 max-w-4xl mx-auto w-full">
        <div className="flex flex-col items-center mb-6">
          <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-2xl md:text-3xl lg:text-4xl">
            Question {currentQuestion + 1} sur {shuffledQuestions.length}
          </h2>
        </div>

        <div className="flex flex-col items-center min-h-[150px] mb-4">
          <p className="[font-family:'Inter',Helvetica] font-normal text-black text-base md:text-lg lg:text-xl text-center max-w-2xl leading-relaxed">
            {question.text}
          </p>
        </div>

        <div className="flex flex-col gap-4 w-full max-w-2xl mx-auto">
          {RESPONSE_OPTIONS.map((option) => (
            <Button
              key={option.value}
              onClick={() => handleResponse(option.value)}
              className="w-full h-auto py-4 md:py-5 rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ backgroundColor: option.color }}
            >
              <span className="[font-family:'Inter',Helvetica] font-medium text-white text-sm md:text-base lg:text-lg">
                {option.label}
              </span>
            </Button>
          ))}
        </div>

        <div className="mt-8 text-center text-[#666] text-sm">
          {currentQuestion > 0 && (
            <button
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
              className="underline hover:text-black"
            >
              Question précédente
            </button>
          )}
        </div>
      </main>

      <footer className="w-full py-4 bg-[#ff0000] text-center">
        <p className="[font-family:'Inter',Helvetica] font-normal text-white text-xs md:text-sm">
          Ce concept est inspiré et adapté de <a href="https://8values.github.io/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/80">8values</a> et <a href="https://politiscales.fr/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/80">Politiscales</a>. Fait par Nathan, Ewen & Nicolas.
        </p>
        <p className="[font-family:'Inter',Helvetica] font-normal text-white text-xs md:text-sm mt-1">
          Notre compte X : @Footballitique | footballitique@gmail.com
        </p>
      </footer>
    </div>
  );
};

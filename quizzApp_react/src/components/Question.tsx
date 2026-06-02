import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import type { Option, QuestionData } from "../types/main";
import { GetAllQuestion } from "../store/questionSlice";

function Question() {
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    dispatch(GetAllQuestion());
  }, [dispatch]);

  const questions: QuestionData[] = useSelector((state: RootState) => state.question.questions) || [];
  const IsLoading = useSelector((state: RootState) => state.question.IsLoading);

  const activeQuestion: QuestionData = questions[activeQuestionIndex];
  const totalQuestion = questions.length;
  const hasAnswered = selectedOptionId !== null;

  const getOptionClass = (option: Option) => {
    const baseClass =
      "border-blue-500 border-1 rounded-xl text-blue-500 px-4 py-2 w-full duration-300";
    const hoverClass = hasAnswered ? "" : " hover:bg-blue-500 hover:text-white";
    const disabledClass = hasAnswered ? " opacity-50 cursor-not-allowed" : " cursor-pointer";

    if (!hasAnswered) {
      return `${baseClass}${hoverClass}${disabledClass}`;
    }

    if (option.isCorrect) {
      return `${baseClass} bg-green-500 text-white${disabledClass}`;
    }

    if (option.id === selectedOptionId) {
      return `${baseClass} bg-red-500 text-white${disabledClass}`;
    }

    return `${baseClass}${disabledClass}`;
  };

  const handleOptionClick = (optionId: string) => {
    if (hasAnswered) return;
    setSelectedOptionId(optionId);
  };

  const goToQuestion = (direction: number) => {
    setActiveQuestionIndex((currentIndex) => {
      const nextIndex = currentIndex + direction;
      if (nextIndex < 0 || nextIndex >= totalQuestion) {
        return currentIndex;
      }
      return nextIndex;
    });
    setSelectedOptionId(null);
  };

  const getNavButtonClass = (disabled: boolean) =>
    `bg-blue-100 border-1 rounded-xl text-blue-500 px-4 py-2 duration-300 ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:bg-blue-500 hover:text-white"}`;


  if (IsLoading) {
    return <div>Loading...</div>;
  }

  if (activeQuestion && !IsLoading) {
    return (
      <div className="max-w-100 border-1 border-black rounded-2xl mx-auto p-4 select-none">
        <div id={`question-${activeQuestion.id}`}>
          <h1 className="px-3 text-lg font-semibold">
            <b>{activeQuestion.id}-</b> {activeQuestion.text}
          </h1>
          <div className="px-3 space-y-3 my-4">
            {activeQuestion.options.map((option: Option) => (
              <button
                key={option.id}
                type="button"
                className={getOptionClass(option)}
                onClick={() => handleOptionClick(option.id)}
                disabled={hasAnswered}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center mt-10 space-x-3 mb-2">
          <button
            type="button"
            className={getNavButtonClass(activeQuestionIndex === 0)}
            onClick={() => goToQuestion(-1)}
            disabled={activeQuestionIndex === 0}
          >
            Geri
          </button>
          <span className="font-bold">
            {activeQuestionIndex + 1}/{totalQuestion}
          </span>
          <button
            type="button"
            className={getNavButtonClass(activeQuestionIndex === totalQuestion - 1)}
            onClick={() => goToQuestion(1)}
            disabled={activeQuestionIndex === totalQuestion - 1}
          >
            İleri
          </button>
        </div>
      </div>
    );
  }
}

export default Question;
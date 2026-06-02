export type Option = {
  id: string;
  label: string;
  isCorrect: boolean;
};

export type QuestionData = {
  id: number;
  text: string;
  options: Option[];
};

export interface QuestionSlicetype {
    questions: Array<QuestionData> | null;
    IsLoading: boolean;
    lastCreatedQuestionId: number | null;
}

export interface DTOQuestion{
    text: string;
}

export interface DTOOption{
    label: string;
    isCorrect: boolean;
    questionId: number;
}
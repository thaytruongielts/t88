
export interface Question {
  id: number;
  section: string;
  question: string;
  options: {
    [key: string]: string;
  };
  correctAnswer: string;
  context?: string; 
}

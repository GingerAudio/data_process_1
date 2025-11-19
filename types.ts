import { LucideIcon } from "lucide-react";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
}

export interface VideoResource {
  title: string;
  url: string;
  duration?: string;
  thumbnail?: string;
}

export interface ComparisonRow {
  feature: string;
  sheets: string;
  excel: string;
}

export interface TermDefinition {
  term: string;
  definition: string;
}

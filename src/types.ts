/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Flashcard {
  front: string;
  back: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Subnote {
  title: string;
  content: string;
}

export interface AdditionalReading {
  title: string;
  type: 'article' | 'book' | 'website' | 'official';
  author: string;
  year: string;
  linkText: string;
}

export interface NF2FActivity {
  type: 'Reading' | 'Video Reflection' | 'Discussion' | 'Quiz' | 'Practical' | 'Synthesis';
  name: string;
  description: string;
  estimatedMinutes: number;
}

export interface TutorialTask {
  worksheetTitle: string;
  instructions: string;
  caseStudy: string;
  problemSolving: string;
  collaborativeTask: string;
  answerGuide: string;
}

export interface TopicData {
  id: number;
  title: string;
  arabic?: string; // Optional stylings if wanted, but standard Malay is perfect
  synopsis: string;
  outcomes: string[];
  notes: Subnote[];
  infographics: string[];
  videoUrl: string;
  videoTitle: string;
  readings: AdditionalReading[];
  flashcards: Flashcard[];
  faqs: FAQItem[];
  quiz: QuizQuestion[];
  nf2f: {
    totalMinutes: number;
    activityList: NF2FActivity[];
  };
  tutorial: TutorialTask;
}

export interface StudentProgress {
  completedTopics: number[]; // Array of topic IDs which the student completed
  completedQuizzes: Record<number, number>; // topicId -> score achieved
  completedNf2f: Record<number, boolean>; // topicId -> completed guided activities
  completedTutorials: Record<number, boolean>; // topicId -> submitted tutorial
  readingProgress: Record<string, number>; // pageId/topicId -> reading percentage
}

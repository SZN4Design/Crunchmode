import { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import QuizQuestion from './QuizQuestion';
import QuizResults from './QuizResults';
import { quizQuestions, calculateResults, QuizAnswer } from './quizData';

const QuizContainer = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const start = useRef<HTMLDivElement>(null);
  const refocus = () => requestAnimationFrame(() => start.current?.focus());
  const [results, setResults] = useState<ReturnType<typeof calculateResults> | null>(null);

  const totalSteps = quizQuestions.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;
  const isComplete = currentStep >= totalSteps;

  const handleAnswer = (questionId: string, value: string | string[]) => {
    const newAnswers = answers.filter(a => a.questionId !== questionId);
    newAnswers.push({ questionId, value });
    setAnswers(newAnswers);
  };

  const getCurrentAnswer = () => {
    if (currentStep >= totalSteps) return undefined;
    const question = quizQuestions[currentStep];
    return answers.find(a => a.questionId === question.id)?.value;
  };

  const canProceed = () => {
    if (currentStep >= totalSteps) return false;
    const question = quizQuestions[currentStep];
    const answer = answers.find(a => a.questionId === question.id);
    return !!answer?.value.length;
  };

  const handleNext = () => {
    if (!canProceed() || isComplete) return;
    if (currentStep === totalSteps - 1) setResults(calculateResults(answers));
    setCurrentStep(currentStep + 1);
    refocus();
  };

  const handleBack = () => {
    setCurrentStep(Math.max(0, currentStep - 1));
    refocus();
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResults(null);
    refocus();
  };

  if (isComplete && results) {
    return <div ref={start} tabIndex={-1} className="scroll-mt-24 outline-none"><QuizResults results={results} onRestart={handleRestart} /></div>;
  }

  const currentQuestion = quizQuestions[currentStep];

  return (
    <div ref={start} tabIndex={-1} className="max-w-2xl mx-auto scroll-mt-24 outline-none">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-muted-foreground">
            Question {currentStep + 1} of {totalSteps}
          </span>
          <span className="text-sm font-medium text-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question */}
      <div className="animate-fade-in">
        <QuizQuestion
          question={currentQuestion}
          value={getCurrentAnswer()}
          onChange={(value) => handleAnswer(currentQuestion.id, value)}
        />
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 0}
          className={cn(currentStep === 0 && 'invisible')}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={handleNext}
          disabled={!canProceed()}
        >
          {currentStep === totalSteps - 1 ? 'See Results' : 'Next'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default QuizContainer;

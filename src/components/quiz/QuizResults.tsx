import { Printer, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { calculateResults } from './quizData';

interface QuizResultsProps {
  results: ReturnType<typeof calculateResults>;
  onRestart: () => void;
}

const QuizResults = ({ results, onRestart }: QuizResultsProps) => (
  <div className="space-y-6">
    <div className="text-center">
      <h2 className="text-2xl font-semibold mb-2">Your shortlist</h2>
      <p className="text-muted-foreground max-w-xl mx-auto">
        Ranked within your spending limit. Each CrunchScore™ averages five factors.
        Prices, vehicles and ratings are illustrative. Check the trade-offs where preferences conflict.
      </p>
    </div>
    {results.map((car, i) => (
      <article key={car.name} className="bg-card rounded-2xl p-5 sm:p-7 shadow-soft border border-border space-y-4 break-inside-avoid">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="text-sm font-medium text-primary">#{i+1} · {car.fit}</span>
            <h3 className="text-xl font-semibold mt-1">{car.name}</h3>
            <p className="text-muted-foreground">${car.price.toLocaleString('en-CA')} example price</p>
          </div>
          <div><strong className="text-3xl">{car.crunchScore}</strong> / 100<p className="text-xs">CrunchScore™</p></div>
        </div>
        <p>{car.whyItFits}</p>
        <div className="rounded-lg bg-muted px-4 py-3 text-sm">
          <h4 className="font-semibold mb-1">What to check</h4>
          <ul className="list-disc pl-4">{car.redFlags.map(flag => <li key={flag}>{flag}</li>)}</ul>
        </div>
        <details open={i === 0}>
          <summary className="cursor-pointer font-medium text-primary">How the five factors add up</summary>
          {car.pillars.map(p => (
            <div key={p.name} className="mt-4 text-sm">
              <div className="flex justify-between gap-3"><strong>{p.name}</strong><span>{p.score}/100</span></div>
              <div className="bg-muted h-2 rounded-full my-2 overflow-hidden" aria-hidden="true">
                <div className="bg-primary h-full rounded-full" style={{width: p.score + '%'}} />
              </div>
              <p className="text-muted-foreground">{p.description}</p>
            </div>
          ))}
        </details>
      </article>
    ))}
    <div className="flex flex-wrap gap-3 justify-center print:hidden">
      <Button onClick={() => window.print()}><Printer className="w-4 h-4 mr-2" />Print or save shortlist</Button>
      <Button variant="outline" onClick={onRestart}><RotateCcw className="w-4 h-4 mr-2" />Take quiz again</Button>
    </div>
  </div>
);

export default QuizResults;

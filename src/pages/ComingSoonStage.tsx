import { Link } from 'react-router-dom';
import { ArrowLeft, Layers } from 'lucide-react';
import { SpotlightCard } from '../components/ui/Effects';

interface ComingSoonStageProps {
  title: string;
  stepNumber: number;
  description: string;
  plannedEffects: string;
}

export function ComingSoonStage({
  title,
  stepNumber,
  description,
  plannedEffects,
}: ComingSoonStageProps) {
  return (
    <SpotlightCard className="p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-200">
            <Layers className="h-3.5 w-3.5" />
            Step {stepNumber} in Step-by-Step Build Queue
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            {description}
          </p>
          <p className="mt-3 text-xs text-emerald-300">
            Planned Stack & Animation: {plannedEffects}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Main Dashboard
        </Link>
      </div>
    </SpotlightCard>
  );
}

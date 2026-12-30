'use client';

import { CircleCheck, Flame, GraduationCap, Trophy, UserRound } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Panel } from '@/components/learning/bits';
import { ProgressCard } from '@/components/learning/cards';
import { useAppSelector } from '@/store/hooks';
import { useSettings } from '@/store/settings-store';
import { countStreak, selectActivity, selectAverageScore, selectCompletedLessons, selectLearnedWords } from '@/store/slices/progress-slice';

export function LearnerSummary() {
  const { t } = useTranslation('Profile');
  const { t: tHome } = useTranslation('Home');
  const { t: tShared } = useTranslation('Shared');
  const level = useSettings((state) => state.level);
  const learned = useAppSelector(selectLearnedWords).length;
  const completed = useAppSelector(selectCompletedLessons).length;
  const activity = useAppSelector(selectActivity);
  const averageScore = useAppSelector(selectAverageScore);
  const streak = countStreak(activity);

  return (
    <div className="space-y-3">
      <Panel className="flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-pill bg-brand-teal-tint text-brand-teal-text">
          <UserRound size={28} aria-hidden />
        </span>
        <div>
          <p className="text-heading-3 text-ink">{t('learner', { level: tShared(`level.${level}`) })}</p>
          <p className="text-body-sm text-ink-secondary">
            {tHome('streak')}: {tHome('streakDays', { count: streak })}
          </p>
        </div>
      </Panel>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <ProgressCard icon={Flame} label={tHome('streak')} value={streak} />
        <ProgressCard icon={CircleCheck} label={tHome('learnedWords')} value={learned} />
        <ProgressCard icon={GraduationCap} label={tHome('lessonsDone')} value={completed} />
        <ProgressCard icon={Trophy} label={tHome('quizScore')} value={averageScore === null ? tHome('noScore') : `${averageScore}%`} />
      </div>
    </div>
  );
}

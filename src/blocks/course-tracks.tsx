import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

import { tDynamic } from '@/core/i18n/dynamic';
import { Link } from '@/core/i18n/navigation';
import {
  ALL_VIDEO_COURSES_URL,
  LEADERSHIP_COURSE_GROUPS,
  leadershipVideoUrl,
  newcomerHtmlUrl,
} from '@/lib/landing-links';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';

// Four growth stages. Copy, badges and audiences follow the approved
// reference exactly; tab content is real content only (see below).
// badge: 'live' = 内容已上线；'coming_soon' = 待上线。
const TRACKS = [
  { id: 'newcomer', emoji: '🎓', badge: 'live' },
  { id: 'mentorship', emoji: '📚', badge: 'live' },
  { id: 'crash', emoji: '🔥', badge: 'coming_soon' },
  { id: 'leadership', emoji: '⭐', badge: 'live' },
] as const;

type TrackId = (typeof TRACKS)[number]['id'];
type TrackBadge = (typeof TRACKS)[number]['badge'];

const DOC_COUNT = 9;

function TrackCard({
  id,
  emoji,
  badge,
  active,
  onSelect,
}: {
  id: TrackId;
  emoji: string;
  badge: TrackBadge;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        'border-border bg-card hover:border-foreground/20 flex flex-col rounded-2xl border p-6 text-left transition-all hover:shadow-sm',
        active && 'border-foreground/40 shadow-sm'
      )}
    >
      <span className="text-3xl" aria-hidden="true">
        {emoji}
      </span>
      <h3 className="mt-4 text-lg font-medium">
        {tDynamic(`landing.tracks.${id}.title`)}
      </h3>
      <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
        {tDynamic(`landing.tracks.${id}.description`)}
      </p>
      <span className="mt-5 flex flex-wrap items-center gap-2">
        {badge === 'live' ? (
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {m['landing.tracks.badge_live']()}
          </span>
        ) : (
          <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-medium text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
            {m['landing.tracks.badge_coming_soon']()}
          </span>
        )}
        <span className="text-muted-foreground text-sm">
          {tDynamic(`landing.tracks.${id}.audience`)}
        </span>
      </span>
    </button>
  );
}

function NewcomerContent() {
  return (
    <div>
      <h3 className="text-lg font-medium">
        {m['landing.tracks.newcomer.docs_title']()}
      </h3>
      <ul className="divide-border mt-5 divide-y">
        {Array.from({ length: DOC_COUNT }, (_, i) => {
          const num = String(i).padStart(2, '0');
          // 9 篇对应 HTML 文档里的 p00–p08 小节，直链到对应锚点。
          return (
            <li key={num}>
              <a
                href={newcomerHtmlUrl(`p${num}`)}
                className="group hover:text-foreground flex items-center justify-between gap-4 py-3 text-sm transition-colors"
              >
                <span className="text-muted-foreground group-hover:text-foreground">
                  {tDynamic(`landing.tracks.newcomer.doc.${num}`)}
                </span>
                <ArrowRight className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </a>
            </li>
          );
        })}
      </ul>
      <div className="mt-5">
        <a
          href={newcomerHtmlUrl()}
          className="text-primary inline-flex items-center gap-1.5 text-sm font-medium"
        >
          {m['landing.tracks.newcomer.view_all']()}
          <ArrowRight className="size-4" />
        </a>
      </div>
    </div>
  );
}

function MentorshipContent() {
  const points = ['point_general', 'point_sales', 'point_milestones'];
  return (
    <div>
      <ul className="space-y-4">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-3 text-sm leading-relaxed"
          >
            <span className="bg-primary/10 text-primary mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full">
              <Check className="size-3" strokeWidth={3} />
            </span>
            {tDynamic(`landing.tracks.mentorship.${point}`)}
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground mt-6 text-sm leading-relaxed">
        {m['landing.tracks.mentorship.note']()}
      </p>
      <div className="mt-5">
        <Link
          href="/html"
          search={{ category: '学分制带教' }}
          className="text-primary inline-flex items-center gap-1.5 text-sm font-medium"
        >
          {m['landing.tracks.mentorship.view_all']()}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}

function CrashContent() {
  return (
    <div>
      <p className="text-sm leading-relaxed">
        {tDynamic('landing.tracks.crash.description')}
      </p>
      <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
        {m['landing.tracks.crash.note']()}
      </p>
    </div>
  );
}

function LeadershipContent() {
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-3">
        <h3 className="text-lg font-medium">
          {m['landing.tracks.leadership.list_title']()}
        </h3>
        <span className="text-muted-foreground text-sm">
          {m['landing.tracks.leadership.list_note']()}
        </span>
      </div>
      <div className="mt-6 columns-1 gap-10 sm:columns-2">
        {LEADERSHIP_COURSE_GROUPS.map((group) => (
          <section key={group.id} className="mb-8 break-inside-avoid">
            <h4 className="flex items-baseline justify-between text-sm font-semibold">
              {tDynamic(`landing.tracks.leadership.category.${group.id}`)}
              <span className="text-muted-foreground text-xs font-normal">
                {group.courses.length}
              </span>
            </h4>
            <ul className="divide-border mt-2 divide-y">
              {group.courses.map((course) => (
                <li key={course.bid}>
                  <a
                    href={leadershipVideoUrl(course.bid)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-2.5 text-sm transition-colors"
                  >
                    <span className="text-muted-foreground group-hover:text-foreground">
                      {course.title}
                    </span>
                    <ArrowRight className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-2">
        <a
          href={ALL_VIDEO_COURSES_URL}
          target="_blank"
          rel="noreferrer"
          className="text-primary inline-flex items-center gap-1.5 text-sm font-medium"
        >
          {m['landing.tracks.leadership.view_all']()}
          <ArrowRight className="size-4" />
        </a>
      </div>
    </div>
  );
}

export function CourseTracks() {
  const [active, setActive] = useState<TrackId>('newcomer');

  return (
    <section id="courses" className="scroll-mt-20 px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
            {m['landing.tracks.title']()}
          </h2>
          <p className="text-muted-foreground mx-auto mt-5 max-w-lg">
            {m['landing.tracks.description']()}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.map((track) => (
            <TrackCard
              key={track.id}
              id={track.id}
              emoji={track.emoji}
              badge={track.badge}
              active={active === track.id}
              onSelect={() => setActive(track.id)}
            />
          ))}
        </div>

        <div
          role="tablist"
          aria-label={m['landing.tracks.title']()}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {TRACKS.map((track) => (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={active === track.id}
              onClick={() => setActive(track.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                active === track.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <span aria-hidden="true">{track.emoji}</span>
              {tDynamic(`landing.tracks.${track.id}.title`)}
            </button>
          ))}
        </div>

        <div className="border-border bg-card mx-auto mt-6 max-w-4xl rounded-2xl border p-6 sm:p-8">
          {active === 'newcomer' && <NewcomerContent />}
          {active === 'mentorship' && <MentorshipContent />}
          {active === 'crash' && <CrashContent />}
          {active === 'leadership' && <LeadershipContent />}
        </div>
      </div>
    </section>
  );
}

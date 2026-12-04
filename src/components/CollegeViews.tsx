import { useState } from 'react';
import { ArrowRight, Building2, BookOpen } from 'lucide-react';
import {
  CAMPUS_HIGHLIGHTS,
  CAMPUS_LANDMARKS,
  CAMPUS_SCHOOLS,
  CampusSchool,
} from '../data/marwadiCampus';

interface CollegeViewsProps {
  mode: 'campus' | 'academics';
  onAskAdvisor: (prompt: string, topic: string) => void;
  onSwitchToAcademics: () => void;
}

type ClusterFilter = 'all' | CampusSchool['cluster'];

const CLUSTER_TABS: { id: ClusterFilter; label: string }[] = [
  { id: 'all', label: 'All Schools' },
  { id: 'engineering', label: 'Engineering & IT' },
  { id: 'management', label: 'Management & Law' },
  { id: 'health', label: 'Health & Sciences' },
];

function CampusImage({
  src,
  alt,
  fallbackTitle,
  aspectClass,
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  aspectClass: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex ${aspectClass} w-full flex-col items-center justify-center bg-slate-100 p-6 text-center text-slate-500`}
      >
        <Building2 className="h-8 w-8 text-slate-400" />
        <p className="mt-2 text-xs font-medium text-slate-600">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${aspectClass} w-full object-cover`}
    />
  );
}

export function CollegeViews({
  mode,
  onAskAdvisor,
  onSwitchToAcademics,
}: CollegeViewsProps) {
  const [clusterFilter, setClusterFilter] = useState<ClusterFilter>('all');

  const filteredSchools =
    clusterFilter === 'all'
      ? CAMPUS_SCHOOLS
      : CAMPUS_SCHOOLS.filter((school) => school.cluster === clusterFilter);

  if (mode === 'campus') {
    const heroCampus = CAMPUS_LANDMARKS[0];
    const secondaryLandmarks = CAMPUS_LANDMARKS.slice(1);

    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Rajkot, Gujarat · NAAC A+ Accredited · Private University
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
                Marwadi University Rajkot Campus Portal
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Explore campus landmarks, academic faculties, and student support
                services across the 52-acre Rajkot–Morbi Highway campus, backed by a
                live Gemini AI campus advisor.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onAskAdvisor(heroCampus.advisorPrompt, 'Campus Overview')
                }
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-sky-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
              >
                Ask Campus Advisor
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onSwitchToAcademics}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Explore 9 Faculties
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7">
            <CampusImage
              src={heroCampus.imageSrc}
              alt={heroCampus.imageAlt}
              fallbackTitle={heroCampus.title}
              aspectClass="aspect-video lg:h-full"
            />
          </div>
        </section>

        <section
          aria-label="University highlights"
          className="mt-8 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {CAMPUS_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="p-5">
              <p className="text-xs text-slate-500">{item.label}</p>
              <p className="mt-1 text-xl font-bold tracking-tight text-slate-900 tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        <section aria-labelledby="landmarks-heading" className="mt-12">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2
                id="landmarks-heading"
                className="text-2xl font-bold tracking-tight text-slate-900"
              >
                Campus Views & Facilities
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Select any campus space to ask the Gemini AI advisor for detailed hours,
                programs, or student amenities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondaryLandmarks.map((landmark) => (
              <article
                key={landmark.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <CampusImage
                  src={landmark.imageSrc}
                  alt={landmark.imageAlt}
                  fallbackTitle={landmark.title}
                  aspectClass="aspect-[4/3]"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-slate-500">{landmark.location}</p>
                    <h3 className="mt-1.5 text-lg font-semibold text-slate-900">
                      {landmark.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {landmark.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() =>
                        onAskAdvisor(landmark.advisorPrompt, landmark.title)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-900 hover:underline"
                    >
                      Ask AI about this facility
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="academics-heading"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Marwadi University, Rajkot · Academic Directory
          </p>
          <h1
            id="academics-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Faculties & Degree Programs
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Browse academic faculties by discipline and launch targeted admission or
            curriculum questions in the AI Advisor.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter academic schools"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          {CLUSTER_TABS.map((tab) => {
            const active = clusterFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setClusterFilter(tab.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredSchools.map((school) => (
          <article
            key={school.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>{school.clusterLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{school.programs.join(' / ')}</span>
              </div>
              <h2 className="mt-2 text-lg font-semibold text-slate-900">
                {school.name}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {school.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                {school.programs.length} degree tracks
              </span>
              <button
                type="button"
                onClick={() => onAskAdvisor(school.advisorPrompt, school.name)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-sky-900 hover:underline"
              >
                Ask AI Advisor
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

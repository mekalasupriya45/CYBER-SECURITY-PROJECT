import { CheckCircle2, Lock } from 'lucide-react';
import { FEATURE_READINESS_MATRIX } from '../data/marwadiCampus';

interface CloudReadinessViewProps {
  onOpenAdvisor: () => void;
}

export function CloudReadinessView({ onOpenAdvisor }: CloudReadinessViewProps) {
  const completedCount = FEATURE_READINESS_MATRIX.filter(
    (item) => item.status === 'Completed'
  ).length;
  const blockedCount = FEATURE_READINESS_MATRIX.length - completedCount;

  return (
    <section
      aria-labelledby="cloud-readiness-heading"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Architecture & Integration Status · Marwadi University Portal
          </p>
          <h1
            id="cloud-readiness-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Firebase & Portal Feature Readiness
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Firebase setup was declined in this session, so no simulated login, dummy
            student database, or fake admin console has been added. Below is the exact
            status of every requested module.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAdvisor}
          className="inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-sky-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-800"
        >
          Return to Live AI Advisor
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-5">
          <p className="text-xs text-slate-500">Active Modules</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
            {completedCount}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Server-side Gemini chatbot, college views, responsive UI
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500">Awaiting Firebase Setup</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
            {blockedCount}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Auth, Firestore database, roles, dashboards, persistent history
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500">Next Step to Enable</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            Approve Firebase Setup
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Ask to enable Firebase in chat when ready to provision Auth & Firestore.
          </p>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th scope="col" className="w-14 px-5 py-3.5 tabular-nums">
                  #
                </th>
                <th scope="col" className="px-5 py-3.5">
                  Requested Feature
                </th>
                <th scope="col" className="w-52 px-5 py-3.5">
                  Status
                </th>
                <th scope="col" className="px-5 py-3.5">
                  Implementation Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {FEATURE_READINESS_MATRIX.map((row) => {
                const isDone = row.status === 'Completed';
                return (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500 tabular-nums">
                      {String(row.id).padStart(2, '0')}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      {row.feature}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          isDone ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                        ) : (
                          <Lock className="h-4 w-4 shrink-0" />
                        )}
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{row.notes}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

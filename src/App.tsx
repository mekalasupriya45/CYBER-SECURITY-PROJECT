import { useState } from 'react';
import { TopBar, ActiveTab } from './components/TopBar';
import { ChatbotWorkspace } from './components/ChatbotWorkspace';
import { CollegeViews } from './components/CollegeViews';
import { CloudReadinessView } from './components/CloudReadinessView';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('campus');
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [pendingTopic, setPendingTopic] = useState<string | null>(null);

  const handleAskAdvisor = (prompt: string, topic: string) => {
    setPendingPrompt(prompt);
    setPendingTopic(topic);
    setActiveTab('advisor');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <TopBar activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'advisor' && (
          <ChatbotWorkspace
            pendingPrompt={pendingPrompt}
            pendingTopic={pendingTopic}
            onConsumePendingPrompt={() => {
              setPendingPrompt(null);
              setPendingTopic(null);
            }}
            onOpenCloudSetup={() => setActiveTab('cloud')}
          />
        )}

        {(activeTab === 'campus' || activeTab === 'academics') && (
          <CollegeViews
            mode={activeTab}
            onAskAdvisor={handleAskAdvisor}
            onSwitchToAcademics={() => setActiveTab('academics')}
          />
        )}

        {activeTab === 'cloud' && (
          <CloudReadinessView onOpenAdvisor={() => setActiveTab('advisor')} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            Marwadi University, Rajkot · Rajkot–Morbi Highway, Gauridad, Gujarat 360003
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveTab('advisor')}
              className="font-medium text-slate-600 hover:text-slate-900"
            >
              AI Advisor
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('academics')}
              className="font-medium text-slate-600 hover:text-slate-900"
            >
              Academics
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('cloud')}
              className="font-medium text-slate-600 hover:text-slate-900"
            >
              Cloud Setup Status
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

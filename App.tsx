
import React from 'react';
import LoadingBar from './components/LoadingBar';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[#050505] selection:bg-blue-500/30">
      {/* The professional top loading bar */}
      <LoadingBar targetProgress={70} />

      {/* Main Content Area: Purposefully Minimal/Blank */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-8 animate-in fade-in duration-1000">
          {/* Subtle hidden branding */}
          <div className="space-y-2 opacity-0 select-none pointer-events-none">
            <h1 className="text-xl font-light tracking-widest text-gray-800 uppercase">
              System Initialization
            </h1>
            <p className="text-sm text-gray-900 font-mono italic">
              Synchronizing dependencies...
            </p>
          </div>
        </div>
      </main>

      {/* Empty footer to maintain spacing if needed, but no content */}
      <footer className="p-8 h-20"></footer>

      {/* Aesthetic grain/overlay for professional feel */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0"></div>
    </div>
  );
};

export default App;

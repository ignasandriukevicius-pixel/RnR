import React from 'react';
import MetricImport from './MetricImport';

const App = () => {
  return (
    <div className="bg-surface text-on-surface min-h-[max(884px,100dvh)]">
      <header className="bg-[#f8fafb] dark:bg-slate-950 flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto top-0 z-40 sticky">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200">
            <img
              alt="Athlete Profile Photo"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC17ha3nWn9I19E8LyRIyg6wNwtjfdlnBOfG0tEnDd_FsqNr_lmSDvo4hV4q9aMtdU1z4Icuy3zrVRjkFRsOHcwVatiu8TOSoMXpDjwoC1VSBLVg6nO0aks3YuMQtlUwGcHFoTI5H2VffbLBgjs9asNGO7w9TaS_vFFfEZlXEpi4ErvR2qbaxtTjpLKSjkgUBOMiQ31nAQ3JlviMLNNGtBk6B_sjIRm-Cee8oRiJjcSWi9Z2o0f0pe4KWesR7kcBj1ikUgf-dDsvsc"
            />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-blue-700 dark:text-blue-500">Runabl</h1>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8">
            <a className="text-slate-500 hover:bg-slate-100 px-3 py-1 rounded transition-colors" href="#">Overview</a>
            <a className="text-blue-700 font-bold px-3 py-1 rounded transition-colors" href="#">Metric Import</a>
            <a className="text-slate-500 hover:bg-slate-100 px-3 py-1 rounded transition-colors" href="#">Coach Portal</a>
          </nav>
          <button className="text-blue-700 dark:text-blue-400 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      <main className="pb-32">
        <MetricImport />
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-100 z-50">
        <div className="flex flex-col items-center justify-center text-slate-400">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Dashboard</span>
        </div>
        <div className="flex flex-col items-center justify-center text-blue-700 bg-blue-50 rounded-xl px-3 py-1">
          <span className="material-symbols-outlined">directions_run</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Training</span>
        </div>
        <div className="flex flex-col items-center justify-center text-slate-400">
          <span className="material-symbols-outlined">group</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Athletes</span>
        </div>
        <div className="flex flex-col items-center justify-center text-slate-400">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Profile</span>
        </div>
      </nav>

      <footer className="bg-slate-50 dark:bg-slate-950 mt-24">
        <div className="bg-slate-200 dark:bg-slate-900 h-px w-full my-8"></div>
        <div className="w-full py-12 px-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <span className="font-bold text-blue-700 text-xl tracking-tighter">Runabl</span>
            <p className="text-slate-500 text-sm mt-2 font-body">© 2024 Runabl Kinetic Precision. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a className="text-slate-500 text-sm font-medium hover:text-blue-600 hover:underline" href="#">The Science</a>
            <a className="text-slate-500 text-sm font-medium hover:text-blue-600 hover:underline" href="#">Privacy Policy</a>
            <a className="text-slate-500 text-sm font-medium hover:text-blue-600 hover:underline" href="#">Coaching Terms</a>
            <a className="text-slate-500 text-sm font-medium hover:text-blue-600 hover:underline" href="#">API Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

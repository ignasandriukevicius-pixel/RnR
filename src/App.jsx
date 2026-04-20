import React from 'react';

const Header = () => (
  <header className="bg-[#f8fafb] dark:bg-slate-950 sticky top-0 z-[100]">
    <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
      <div className="text-2xl font-black tracking-tighter text-blue-700 dark:text-blue-500">Runabl</div>
      <nav className="hidden md:flex space-x-8 items-center">
        <a className="text-blue-700 dark:text-blue-400 font-bold text-sm tracking-tight" href="#">The Science</a>
        <a className="text-slate-500 dark:text-slate-400 font-medium text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors px-3 py-2 rounded-lg" href="#">Coaching</a>
        <a className="text-slate-500 dark:text-slate-400 font-medium text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors px-3 py-2 rounded-lg" href="#">API</a>
        <button className="btn-gradient text-on-primary px-6 py-2.5 rounded-md font-bold text-sm tracking-tight transition-transform active:scale-95 duration-150">Sign In</button>
      </nav>
      <div className="md:hidden flex items-center">
        <span className="material-symbols-outlined text-blue-700" data-icon="menu">menu</span>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section className="relative pt-20 pb-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-7 z-10">
        <div className="inline-flex items-center space-x-2 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full mb-6">
          <span className="material-symbols-outlined text-sm" data-icon="bolt">bolt</span>
          <span className="text-[11px] font-bold uppercase tracking-widest">Version 2.1.0 Now Live</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-on-surface leading-[1.1] mb-6">
          Ditch the Spreadsheets. <span className="text-primary">Master the Run.</span>
        </h1>
        <p className="text-xl md:text-2xl text-outline font-body max-w-2xl mb-10 leading-relaxed">
          The professional training platform for coaches and athletes. Precision-engineered metrics meets high-performance coaching tools.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="btn-gradient text-on-primary px-8 py-5 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 flex items-center justify-center space-x-3 active:scale-95 transition-all">
            <span>Coach Dashboard</span>
            <span className="material-symbols-outlined" data-icon="sports">sports</span>
          </button>
          <button className="bg-surface-container-highest text-on-surface px-8 py-5 rounded-xl font-bold text-lg flex items-center justify-center space-x-3 active:scale-95 transition-all">
            <span>Athlete Dashboard</span>
            <span className="material-symbols-outlined" data-icon="directions_run">directions_run</span>
          </button>
        </div>
      </div>
      <div className="lg:col-span-5 relative">
        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
          <img
            className="w-full h-[600px] object-cover"
            alt="Close up of high-end athletic carbon-plated running shoes"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmLUe6td71LNUBYZW6Bx-xWJHllll-UjoJ_2Sbq8RADOgscQv98uGDsFCvKifYhj4giUt8Lb3MeGfYXXA-zXryuLZUrpWHmcyL_DFtbD_MlOcZvbMioj1GDdRMjRIPnH_MTcDoqqUjfUn-26heb6zIwddST_nl9_x95CAgeFciHb4FsUfdGK5WT8H75dnRd7B7y8kMbPfjA-wJz3PwjYiZjYJSDEIoWKYlZ3NNWB_8zx_hudNlzUkDz-KFpyFkzO3IDJkPpRjTBh0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
          <div className="absolute bottom-6 right-6 left-6 p-6 bg-surface/70 backdrop-blur-xl rounded-2xl border border-white/20">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Live VO2 Max</p>
                <p className="text-4xl font-black font-headline">64.2</p>
              </div>
              <div className="text-tertiary font-bold flex items-center space-x-1">
                <span className="material-symbols-outlined text-sm" data-icon="trending_up">trending_up</span>
                <span>+2.4%</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary-fixed rounded-full blur-3xl opacity-30 -z-0"></div>
      </div>
    </div>
  </section>
);

const Features = () => (
  <section className="py-24 bg-surface-container-low">
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="text-4xl font-extrabold tracking-tight mb-4">Engineered for Excellence</h2>
        <p className="text-lg text-outline max-w-xl">Every feature is built on the foundation of the Kinetic Precisionist philosophy.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-surface-container-lowest p-10 rounded-[2rem] flex flex-col justify-between min-h-[400px]">
          <div className="max-w-md">
            <span className="material-symbols-outlined text-primary text-4xl mb-6" data-icon="analytics">analytics</span>
            <h3 className="text-3xl font-bold mb-4 tracking-tight">Automated Planning</h3>
            <p className="text-outline leading-relaxed mb-8">Let our algorithms handle the load management. Dynamic workout scheduling that adjusts to your athlete's biometrics and recovery states in real-time.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-surface-container-high rounded-full text-xs font-bold text-on-surface-variant uppercase tracking-widest">Adaptive Logic</span>
            <span className="px-4 py-2 bg-surface-container-high rounded-full text-xs font-bold text-on-surface-variant uppercase tracking-widest">Load Balancing</span>
          </div>
        </div>
        <div className="md:col-span-4 bg-primary p-10 rounded-[2rem] text-on-primary flex flex-col justify-between shadow-2xl shadow-primary/20">
          <div>
            <span className="material-symbols-outlined text-primary-fixed text-4xl mb-6" data-icon="query_stats">query_stats</span>
            <h3 className="text-3xl font-bold mb-4 tracking-tight">Precision Tracking</h3>
            <p className="text-primary-fixed/80 leading-relaxed">Splits, cadence, vertical oscillation, and ground contact time analyzed to the millisecond.</p>
          </div>
          <div className="mt-8">
            <img className="w-full h-32 object-cover rounded-xl opacity-60 mix-blend-overlay" alt="Digital watch interface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8y4GWzmaV_SpJmdEUHmWb6_YgrIdleq-WZB6isogzazYfkCIp1YgIATdmwuf2zr_ipHw6Cy76RGqoFSBTzou0vOpnITyiID-ykx8dsuLN1gn_Fa7QAtCb2IZXjTKEx4UFR24AyKkLFkA0fLZCalUSgy7UHaTm4or30WEVkdTsej205XB9nWN1L1yO7EgoQIsK0IFtU7C-Br8DWw2SSWhciWauCITLX-MC5w2jExBY35UFVVQIm4ftVH_pNaxWOS6cnv2KEa4a4KE"/>
          </div>
        </div>
        <div className="md:col-span-4 bg-secondary p-10 rounded-[2rem] text-on-secondary flex flex-col justify-between">
          <div>
            <span className="material-symbols-outlined text-secondary-fixed text-4xl mb-6" data-icon="upload_file">upload_file</span>
            <h3 className="text-3xl font-bold mb-4 tracking-tight">Seamless Data Import</h3>
            <p className="text-secondary-fixed/80 leading-relaxed">Connect Garmin, Coros, Polar, or Wahoo. One click to sync your entire history.</p>
          </div>
        </div>
        <div className="md:col-span-8 bg-surface-container-lowest p-10 rounded-[2rem] flex flex-col md:flex-row gap-8 items-center border border-outline-variant/15">
          <div className="flex-1">
            <h3 className="text-3xl font-bold mb-4 tracking-tight">Coach Portal</h3>
            <p className="text-outline leading-relaxed">Manage up to 200 athletes with a single dashboard. Automated flags for injury risk and performance plateaus keep you ahead of the curve.</p>
            <button className="mt-6 text-primary font-bold flex items-center space-x-2 group">
              <span>Explore the Dashboard</span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </button>
          </div>
          <div className="w-full md:w-1/3 aspect-square bg-surface-container rounded-3xl flex items-center justify-center overflow-hidden">
            <img className="w-full h-full object-cover" alt="Sports coach pointing at a performance graph" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATqP07MIDl6my4ZCf1amOCSLjlX4AsxjNOt6hHcF-NzTRhBbZz1h5yN5fEl7ij7_9601Rty_M5fAF5SXcw5r4kAW4SGRk4qHRuu_FD2FuGJHc9x_ki8QH05C6nZXgyOHQIgx3QVzd9i7DnIN7KY0VWFWwcpTvjbFMWxQci6gUWQFWnUM2rZdpkQeaZ7VE4XmoIWjy1xTUT3CBvXbDDNZT82kY_lP4_qeprIstRobUAVmwjG3buWfshhBT40wc1rX6M2df-ebQ0Cas"/>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AthleteFocus = () => (
  <section className="py-32 bg-background">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <div className="order-2 lg:order-1">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4 pt-12">
            <div className="bg-surface-container-low p-1 rounded-3xl">
              <img className="rounded-2xl w-full h-64 object-cover" alt="Focused male runner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSTvKz_3YLJB7pTzV9quTfBCbucK8vwZRIZRrD4WU22fu_S54HmZHZcAIvyMQto4p-Zry-vibgBVCp228Ft_xmU7mZU91I_WoB2IbK7FDQqhPrMHIhLNIOmKjxIFONfQScRq3x1F9F45fj55QgMmrEEetLAFMsrgEf6T18Jj56mTbFw26L87NsKKe9sp298LP52dPZ4wuenlwr4V9jzwjix7Tiov88J20luz4uszPpMsdX8edleQSk0XoU9PH8NbMJ3LdxZwIMHMM"/>
            </div>
            <div className="bg-tertiary text-on-tertiary p-6 rounded-3xl">
              <p className="text-4xl font-black">12%</p>
              <p className="text-xs uppercase font-bold tracking-widest opacity-80">Avg. PR Improvement</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-primary-container text-on-primary-container p-6 rounded-3xl">
              <span className="material-symbols-outlined text-3xl mb-4" data-icon="verified_user">verified_user</span>
              <p className="text-sm font-medium">Kinetic Precision Verified Data</p>
            </div>
            <div className="bg-surface-container-low p-1 rounded-3xl">
              <img className="rounded-2xl w-full h-80 object-cover" alt="Female long distance runner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1MQa5QPwMIW6MvQ_OBtOIkih-ZM_EO4MgUGpxC4etotomzQAkJNWPykK9W7xygqjDv8rELGdaajPTruqL3nlRCdxEugVRHOLpwYdtQ63fdHfxdeIWr_Fg0598QFT-ptaSKvNV2v73tX_b5qbAUy-KoHCLKopyGgXcbFpRu8SSMnSAwvn495mr9ulhR7Nwz2jdStSk9ukqAND97fulqt0kYV9xlyFqmJAz49xAVANumdqnsPYkwfdgmaBZbkPgd4bZkDCIkR6JrnM"/>
            </div>
          </div>
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <h2 className="text-5xl font-extrabold tracking-tighter mb-8">Performance is Personal.</h2>
        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary" data-icon="monitor_heart">monitor_heart</span>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Biometric Synchronization</h4>
              <p className="text-outline">Heart rate variability (HRV) and sleep data are integrated into your training load for a holistic view of readiness.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary" data-icon="psychology">psychology</span>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Mental Performance Logs</h4>
              <p className="text-outline">Track perceived effort and mental fatigue to understand the 'why' behind the numbers.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-tertiary" data-icon="celebration">celebration</span>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">PR Predictions</h4>
              <p className="text-outline">Our proprietary algorithm predicts your 5k, 10k, and Marathon times with 98.4% accuracy.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-inverse-surface text-inverse-on-surface rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6">Stop Guessing. Start Training.</h2>
          <p className="text-xl text-outline-variant max-w-2xl mx-auto mb-10">Join over 5,000 elite coaches and athletes who have switched to Runabl Kinetic Precision.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="btn-gradient text-on-primary px-10 py-5 rounded-xl font-bold text-lg active:scale-95 transition-all">Create Coach Account</button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-10 py-5 rounded-xl font-bold text-lg active:scale-95 transition-all">Create Athlete Account</button>
          </div>
        </div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary to-transparent opacity-40"></div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-50 dark:bg-slate-950">
    <div className="bg-slate-200 dark:bg-slate-900 h-px w-full my-0"></div>
    <div className="w-full py-12 px-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
      <div className="mb-8 md:mb-0">
        <div className="font-bold text-blue-700 text-2xl mb-4">Runabl</div>
        <p className="text-slate-500 text-sm font-body">© 2024 Runabl Kinetic Precision. All rights reserved.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        <a className="text-slate-500 hover:text-blue-600 hover:underline text-sm font-medium" href="#">The Science</a>
        <a className="text-slate-500 hover:text-blue-600 hover:underline text-sm font-medium" href="#">Privacy Policy</a>
        <a className="text-slate-500 hover:text-blue-600 hover:underline text-sm font-medium" href="#">Coaching Terms</a>
        <a className="text-slate-500 hover:text-blue-600 hover:underline text-sm font-medium" href="#">API Documentation</a>
      </div>
    </div>
  </footer>
);

const BottomNavBar = () => (
  <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-t border-slate-100 dark:border-slate-800 shadow-xl">
    <div className="flex flex-col items-center justify-center text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-xl px-3 py-1">
      <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
      <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Dashboard</span>
    </div>
    <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600">
      <span className="material-symbols-outlined" data-icon="directions_run">directions_run</span>
      <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Training</span>
    </div>
    <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600">
      <span className="material-symbols-outlined" data-icon="group">group</span>
      <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Athletes</span>
    </div>
    <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600">
      <span className="material-symbols-outlined" data-icon="person">person</span>
      <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Profile</span>
    </div>
  </nav>
);

function App() {
  return (
    <div className="bg-background text-on-surface">
      <Header />
      <main className="pb-20 md:pb-0">
        <Hero />
        <Features />
        <AthleteFocus />
        <CTA />
      </main>
      <Footer />
      <BottomNavBar />
    </div>
  );
}

export default App;

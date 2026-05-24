import React from 'react';

function About() {
  return (
    <div className="p-6 md:p-12 max-w-3xl mx-auto min-h-[85vh]">
      <h1 className="text-3xl font-bold text-slate-800 mb-4">About Project Phase 2</h1>
      <p className="text-gray-600 leading-relaxed mb-6">
        [span_2](start_span)[span_3](start_span)This web application represents a fully engineered, component-driven architecture built from scratch using <strong>ReactJS</strong> and <strong>Tailwind CSS</strong>[span_2](end_span)[span_3](end_span). [span_4](start_span)[span_5](start_span)It fulfills strict requirements for structural modularity, complete user responsiveness, clean design paradigms, and explicit Git lifecycle tracking[span_4](end_span)[span_5](end_span).
      </p>

      <div className="bg-slate-950 text-slate-200 p-6 rounded-xl shadow-inner font-mono text-sm">
        <h3 className="text-indigo-400 font-bold mb-2">// Technical Stack Verified</h3>
        <p>• Framework: ReactJS (Functional Architecture)</p>
        <p>• Styling: Tailwind CSS UI Architecture</p>
        <p>• Version Control: Native Git Architecture</p>
      </div>
    </div>
  );
}

export default About;
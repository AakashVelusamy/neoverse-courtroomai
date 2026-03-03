import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  ArrowRight,
  Cpu,
  Layers,
  Zap,
  Database,
  ShieldCheck,
  FileSearch,
  MessageSquare,
  Globe,
  Settings,
  HelpCircle,
  Command
} from 'lucide-react';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setActiveStep(prev => (prev % 5) + 1);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleProcess = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8003/process-audio', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Upload failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert(`SYSTEM ERROR: ${error.message}`);
      setResult(null); // Ensure result is null to prevent crash
    } finally {
      setLoading(false);
      setActiveStep(1);
    }
  };

  return (
    <div className="master-layout">
      <div className="prism-background">
        <div className="light-sphere"></div>
        <div className="light-sphere-2"></div>
      </div>

      {/* 1. SIDE NAVIGATION BRANDING */}
      <aside className="side-branding">
        <div className="top-brand">
          <div className="brand-title">COURTROOM AI</div>

          <nav style={{ marginTop: '4rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#6366f1' }}>
              <Command size={20} /> <span style={{ fontWeight: 700 }}>HEARING VIEW</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.4 }}>
              <Database size={20} /> <span>CASE HISTORY</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.4 }}>
              <Globe size={20} /> <span>LEGAL NETWORK</span>
            </div>
          </nav>
        </div>
      </aside>

      {/* 2. MAIN INTERACTIVE AREA */}
      <main className="center-stage">
        <AnimatePresence mode="wait">
          {!result && !loading && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div style={{ marginBottom: '4rem' }}>
              </div>

              <div className="upload-monolith" onClick={() => document.getElementById('file-in').click()}>
                <input type="file" id="file-in" hidden onChange={(e) => setFile(e.target.files[0])} accept="audio/*" />

                {file ? (
                  <div style={{ textAlign: 'center' }}>
                    <div className="hex-icon">
                      <Zap size={40} color="white" />
                    </div>
                    <h2 style={{ fontSize: '2.5rem' }}>{file.name}</h2>
                    <button className="action-btn" onClick={(e) => { e.stopPropagation(); handleProcess(); }}>
                      PROCESS
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="hex-icon" style={{ background: 'rgba(255,255,255,0.05)', boxShadow: 'none' }}>
                      <Plus size={40} color="#6366f1" />
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>UPLOAD HEARING AUDIO</div>
                    <div style={{ color: '#4b5563', marginTop: '1rem' }}>WAV, MP3, FLAC</div>
                  </>
                )}
              </div>
            </motion.div>
          )}

          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}
            >
              <Cpu size={80} color="#6366f1" className="pulse-slow" />
              <h2 style={{ margin: '2rem 0', letterSpacing: '4px', color: '#6366f1', textTransform: 'uppercase' }}>Analysing...</h2>
              <div className="status-bar" style={{ width: '400px' }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`status-segment ${i <= activeStep ? 'active' : ''}`} />
                ))}
              </div>
            </motion.div>
          )}

          {result && (
            <motion.div
              key="matrix-dashboard"
              className="intelligence-matrix"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Left Column: Script & Summary */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                <div className="prism-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem' }}>
                    <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '1rem' }}><MessageSquare size={24} color="#6366f1" /> RECORD</h2>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: '0.8rem', opacity: 0.4 }}>PROCESSED HEARINGS L-404</div>
                  </div>
                  <div style={{ maxHeight: '700px', overflowY: 'auto' }}>
                    {result.transcript.map((item, i) => (
                      <div key={i} className="script-line">
                        <div className="speaker-capsule">{item.speaker}</div>
                        <div className="text-content">{item.text}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="prism-card" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(255,255,255,0.02) 100%)' }}>
                  <h2 style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><FileSearch size={24} color="#6366f1" /> SUMMARY</h2>
                  <div style={{ fontFamily: 'EB Garamond', fontStyle: 'italic', fontSize: '2rem', marginBottom: '2rem', color: '#c7d2fe' }}>
                    "{result.summary.case_overview}"
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                    <div>
                      <h4 style={{ color: '#6366f1', textTransform: 'uppercase', letterSpacing: '2px' }}>Arguments</h4>
                      <ul className="feature-list">
                        {result.summary.key_arguments.map((arg, i) => (
                          <li key={i}><Zap size={14} color="#6366f1" /> {arg}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 style={{ color: '#6366f1', textTransform: 'uppercase', letterSpacing: '2px' }}>Provisions</h4>
                      <ul className="feature-list">
                        {result.summary.retrieved_precedents.map((pre, i) => (
                          <li key={i}><Layers size={14} color="#6366f1" /> {pre}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <button className="action-btn" onClick={() => setResult(null)}>NEW ANALYSIS</button>
                  </div>
                </div>
              </div>

              {/* Right Column: Entities & Audit */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                <div className="prism-card">
                  <h2 style={{ marginBottom: '2rem' }}>ENTITIES</h2>
                  <div className="node-grid">
                    {result.entities.map((ent, i) => (
                      <div key={i} className="node-item">
                        <span className="node-type">{ent.type}</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{ent.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="prism-card" style={{ border: '1px solid rgba(244,63,94,0.3)' }}>
                  <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <ShieldCheck size={24} color="#f43f5e" /> CONTRADICTIONS
                  </h2>
                  {result.summary.potential_inconsistencies.length > 0 ? (
                    result.summary.potential_inconsistencies.map((con, i) => (
                      <div key={i} style={{ padding: '1.5rem', background: 'rgba(244,63,94,0.05)', border: '1px solid rgba(244,63,94,0.1)', borderRadius: '1.5rem', marginBottom: '1rem' }}>
                        <div style={{ color: '#f43f5e', fontSize: '0.7rem', fontWeight: 900, marginBottom: '0.5rem' }}>CONFLICT</div>
                        <div style={{ fontSize: '0.9rem', color: '#f8fafc', fontStyle: 'italic' }}>"{con.statement_1}"</div>
                        <div style={{ margin: '0.5rem 0', opacity: 0.2 }}>vs</div>
                        <div style={{ fontSize: '0.9rem', color: '#f8fafc', fontStyle: 'italic' }}>"{con.statement_2}"</div>
                      </div>
                    ))
                  ) : (
                    <div style={{ textAlign: 'center', padding: '1rem' }}>
                      <Zap size={24} color="#10b981" />
                      <p style={{ color: '#10b981', fontWeight: 700, marginTop: '0.5rem' }}>VERIFIED</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <style dangerouslySetInnerHTML={{
        __html: `
        .pulse-slow { animation: pulse 4s infinite ease-in-out; }
        @keyframes pulse { 0% { opacity: 0.4; transform: scale(0.95); } 50% { opacity: 1; transform: scale(1.05); } 100% { opacity: 0.4; transform: scale(0.95); } }
      `}} />
    </div>
  );
}

export default App;

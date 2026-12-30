
import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Sparkles, Image, Video, Users, UserRound,
  Shirt, Layers3, Box, ArrowLeft
} from 'lucide-react';
import './style.css';

const tools = [
  ['AI Image Studio','Create images from your ideas',Image,'IMAGE'],
  ['AI Video Studio','Turn prompts and images into motion',Video,'VIDEO'],
  ['Face Swap Studio','Two face replacement workflows',UserRound,'PHOTO + VIDEO'],
  ['Character Change','Transform a character and preserve the scene',Users,'PHOTO + VIDEO'],
  ['Character Swap','Replace a character with a reference',Sparkles,'PHOTO + VIDEO'],
  ['Dress Change','Change outfits while retaining identity',Shirt,'PHOTO + VIDEO'],
  ['Background Studio','Replace or remove video backgrounds',Layers3,'VIDEO'],
  ['Blender 3D Studio','Create and manage 3D projects',Box,'3D']
];

function App() {
  
  const [active, setActive] = React.useState('Overview');
  const [prompt, setPrompt] = React.useState('');
React.useEffect(() => {
  const handleBack = () => {
    if (active !== 'Overview') {
      setActive('Overview');
    }
  };

  window.addEventListener('popstate', handleBack);
  return () => window.removeEventListener('popstate', handleBack);
}, [active]);
  const selectedTool = tools.find(t => t[0] === active);

  function openStudio(name) {
  window.history.pushState({ achumaStudio: true }, '', '#studio');
  setActive(name);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="shell">
      <aside>
        <div className="logo">
          <span>✦</span>
          <div><b>ACHUMA</b><small>AI CREATIVE STUDIO</small></div>
        </div>
        <label>WORKSPACE</label>
        <button className={active === 'Overview' ? 'nav on' : 'nav'}
          onClick={() => setActive('Overview')}>◈　Overview</button>
        {tools.map(([name]) => (
          <button key={name}
            className={active === name ? 'nav on' : 'nav'}
            onClick={() => openStudio(name)}>◈　{name}</button>
        ))}
      </aside>

      <main>
        <header>
          <span>ACHUMA / {active.toUpperCase()}</span>
          <span className="ready">● Workspace ready</span>
        </header>

        {active === 'Overview' ? (
          <>
            <section className="hero">
              <div className="eyebrow">✦ YOUR AI-POWERED CREATIVE SPACE</div>
              <h1>Make imagination<br/><em>look extraordinary.</em></h1>
              <p>One studio for images, videos, characters and cinematic ideas.</p>
              <button className="primary"
                onClick={() => openStudio('AI Image Studio')}>
                ✧　Start creating　↗
              </button>
              <div className="orb">✦</div>
            </section>

            <div className="section">
              <div>
                <label>CREATIVE TOOLKIT</label>
                <h2>Choose your studio</h2>
                <p>Pick a workflow and bring your next idea to life.</p>
              </div>
              <b>08 <small>TOOLS</small></b>
            </div>

            <div className="grid">
              {tools.map(([name, desc, Icon, tag]) => (
                <button key={name} className="tool"
                  onClick={() => openStudio(name)}>
                  <div className="tooltop"><Icon/><small>{tag}</small></div>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <div className="open">Open studio　↗</div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <section className="quick">
            <button className="nav" onClick={() => setActive('Overview')}>
              <ArrowLeft size={18}/> Back to Overview
            </button>
            <label>ACHUMA CREATIVE WORKSPACE</label>
            <h2>{selectedTool ? selectedTool[0] : active}</h2>
            <p>{selectedTool ? selectedTool[1] : 'Your creative workspace'}</p>
            <div className="entry">
              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="Describe what you want to create..."
              />
              <p>AI model connection is required to generate real output.</p>
            </div>
          </section>
        )}

        <footer>© 2026 ACHUMA AI <span>BUILT FOR BOLD IDEAS ✦</span></footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);


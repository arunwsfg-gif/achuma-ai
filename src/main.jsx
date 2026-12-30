
import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Sparkles, Image, Video, Users, UserRound,
  Shirt, Layers3, Box, ArrowLeft, Upload, X
} from 'lucide-react';
import './style.css';

const tools = [
  ['AI Image Studio', 'Create images from your ideas', Image, 'IMAGE'],
  ['AI Video Studio', 'Turn prompts and images into motion', Video, 'VIDEO'],
  ['Face Swap Studio', 'Two face replacement workflows', UserRound, 'PHOTO + VIDEO'],
  ['Character Change', 'Transform a character and preserve the scene', Users, 'PHOTO + VIDEO'],
  ['Character Swap', 'Replace a character with a reference', Sparkles, 'PHOTO + VIDEO'],
  ['Dress Change', 'Change outfits while retaining identity', Shirt, 'PHOTO + VIDEO'],
  ['Background Studio', 'Replace or remove video backgrounds', Layers3, 'VIDEO'],
  ['Blender 3D Studio', 'Create and manage 3D projects', Box, '3D']
];

function UploadBox({ title, file, setFile, accept, preview3DUrl }) {
  return (
    <div className="upload-box">
      <label>{title}</label>

      <label className="upload-control">
        <Upload size={22} />
        <span>{file ? file.name : 'Choose file to upload'}</span>
        <input
          type="file"
          accept={accept}
          onChange={e => setFile(e.target.files?.[0] || null)}
        />
      </label>

      {file && (
        <div className="file-preview">
          {file.type.startsWith('image/') && (
            <img src={URL.createObjectURL(file)} alt="Uploaded preview" />
          )}

          {file.type.startsWith('video/') && (
            <video src={URL.createObjectURL(file)} controls />
          )}

          {/\.(glb|gltf)$/i.test(file.name) && preview3DUrl && (
            <model-viewer
              src={preview3DUrl}
              camera-controls
              auto-rotate
              shadow-intensity="1"
              style={{
                width: '100%',
                height: '280px',
                background: '#100b17',
                borderRadius: '12px'
              }}
            />
          )}

          <button type="button" onClick={() => setFile(null)}>
            <X size={16} /> Remove
          </button>
        </div>
      )}
    </div>
  );
}

function App() {
  const [active, setActive] = React.useState('Overview');
  const [prompt, setPrompt] = React.useState('');
  const [sourceFile, setSourceFile] = React.useState(null);
  const [referenceFile, setReferenceFile] = React.useState(null);
  const [mode, setMode] = React.useState('Photo');

  const selectedTool = tools.find(t => t[0] === active);

  const modelUrl = React.useMemo(() => {
    if (active !== 'Blender 3D Studio' || !sourceFile) return null;
    return URL.createObjectURL(sourceFile);
  }, [active, sourceFile]);

  React.useEffect(() => {
    return () => {
      if (modelUrl) URL.revokeObjectURL(modelUrl);
    };
  }, [modelUrl]);

  React.useEffect(() => {
    if (document.querySelector('script[data-model-viewer]')) return;

    const script = document.createElement('script');
    script.type = 'module';
    script.dataset.modelViewer = 'true';
    script.src =
      'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';

    document.head.appendChild(script);
  }, []);

  React.useEffect(() => {
    const handleBack = () => {
      setActive('Overview');
    };

    window.addEventListener('popstate', handleBack);
    return () => window.removeEventListener('popstate', handleBack);
  }, []);

  function openStudio(name) {
    if (active === 'Overview') {
      window.history.pushState({ achumaStudio: true }, '', '#studio');
    } else {
      window.history.replaceState({ achumaStudio: true }, '', '#studio');
    }

    setActive(name);
    setPrompt('');
    setSourceFile(null);
    setReferenceFile(null);
    setMode('Photo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goOverview() {
    if (window.history.state?.achumaStudio) {
      window.history.back();
    } else {
      setActive('Overview');
    }
  }

  const configs = {
    'AI Image Studio': {
      source: 'Reference Image (Optional)',
      sourceAccept: 'image/*'
    },
    'AI Video Studio': {
      source: 'Upload Image or Video',
      sourceAccept: 'image/*,video/*'
    },
    'Face Swap Studio': {
      source: 'Original Photo or Video',
      sourceAccept: 'image/*,video/*',
      reference: 'Reference Face Photo',
      referenceAccept: 'image/*',
      modes: true
    },
    'Character Change': {
      source: 'Original Photo or Video',
      sourceAccept: 'image/*,video/*',
      reference: 'Reference Character Image',
      referenceAccept: 'image/*',
      modes: true
    },
    'Character Swap': {
      source: 'Original Photo or Video',
      sourceAccept: 'image/*,video/*',
      reference: 'Replacement Character Image',
      referenceAccept: 'image/*',
      modes: true
    },
    'Dress Change': {
      source: 'Original Photo',
      sourceAccept: 'image/*',
      reference: 'Dress Reference Image',
      referenceAccept: 'image/*'
    },
    'Background Studio': {
      source: 'Original Photo or Video',
      sourceAccept: 'image/*,video/*',
      reference: 'New Background Image',
      referenceAccept: 'image/*'
    },
    'Blender 3D Studio': {
      source: 'Upload 3D Model / Project',
      sourceAccept: '.blend,.obj,.fbx,.glb,.gltf,.stl,.ply'
    }
  };

  const config = configs[active];

  return (
    <div className="shell">
      <aside>
        <div className="logo">
          <span>✦</span>
          <div>
            <b>ACHUMA</b>
            <small>AI CREATIVE STUDIO</small>
          </div>
        </div>

        <label>WORKSPACE</label>

        <button
          className={active === 'Overview' ? 'nav on' : 'nav'}
          onClick={goOverview}
        >
          ◈　Overview
        </button>

        {tools.map(([name]) => (
          <button
            key={name}
            className={active === name ? 'nav on' : 'nav'}
            onClick={() => openStudio(name)}
          >
            ◈　{name}
          </button>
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
              <div className="eyebrow">
                ✦ YOUR AI-POWERED CREATIVE SPACE
              </div>

              <h1>
                Make imagination<br />
                <em>look extraordinary.</em>
              </h1>

              <p>
                One studio for images, videos, characters and cinematic ideas.
              </p>

              <button
                className="primary"
                onClick={() => openStudio('AI Image Studio')}
              >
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
                <button
                  key={name}
                  className="tool"
                  onClick={() => openStudio(name)}
                >
                  <div className="tooltop">
                    <Icon />
                    <small>{tag}</small>
                  </div>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <div className="open">Open studio　↗</div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <section className="quick">
            <button className="nav" onClick={goOverview}>
              <ArrowLeft size={18} /> Back to Overview
            </button>

            <label>ACHUMA CREATIVE WORKSPACE</label>

            <h2>{selectedTool ? selectedTool[0] : active}</h2>
            <p>
              {selectedTool ? selectedTool[1] : 'Your creative workspace'}
            </p>

            {config?.modes && (
              <div className="mode-select">
                <label>WORKFLOW</label>
                <div>
                  <button
                    type="button"
                    className={mode === 'Photo' ? 'primary' : 'nav'}
                    onClick={() => setMode('Photo')}
                  >
                    Photo
                  </button>

                  <button
                    type="button"
                    className={mode === 'Video' ? 'primary' : 'nav'}
                    onClick={() => setMode('Video')}
                  >
                    Video
                  </button>
                </div>
              </div>
            )}

            <div className="entry">
              {config?.source && (
                <UploadBox
                  title={config.source}
                  file={sourceFile}
                  setFile={setSourceFile}
                  accept={config.sourceAccept}
                  preview3DUrl={
                    active === 'Blender 3D Studio' ? modelUrl : null
                  }
                />
              )}

              {config?.reference && (
                <UploadBox
                  title={config.reference}
                  file={referenceFile}
                  setFile={setReferenceFile}
                  accept={config.referenceAccept}
                />
              )}

              {active === 'Blender 3D Studio' && (
                <a
                  className="primary blender-link"
                  href="https://www.blender.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Box size={18} /> Open Blender 3D Studio ↗
                </a>
              )}

              <label>CREATIVE PROMPT</label>

              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="Describe what you want to create..."
              />

              <p>Upload your files and describe the changes you want.</p>
              <p>
                AI model connection is required to generate real output.
              </p>
            </div>
          </section>
        )}

        <footer>
          © 2026 ACHUMA AI
          <span>BUILT FOR BOLD IDEAS ✦</span>
        </footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

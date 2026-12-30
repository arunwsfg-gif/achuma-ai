
import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Sparkles, Image, Video, Users, UserRound,
  Shirt, Layers3, Box, ArrowLeft, Upload, X, Check,
  Music, Mic, Download, Play, Volume2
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

const voices = {
  'Children': ['Child Voice 1', 'Child Voice 2'],
  'Woman': ['Natural Woman', 'Young Woman', 'Aged Woman', 'Young Girl'],
  'Man': ['Natural Man', 'Young Man', 'Old Man'],
  'Animals': [
    'Dog', 'Cat', 'Lion', 'Elephant', 'Monkey', 'Bird',
    'Horse', 'Cow', 'Tiger', 'Wolf', 'Snake', 'Fantasy Creature'
  ]
};

function UploadBox({ title, file, setFile, accept }) {
  const [confirmed, setConfirmed] = React.useState(false);

  const previewUrl = React.useMemo(
    () => file ? URL.createObjectURL(file) : null,
    [file]
  );

  React.useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function chooseFile(e) {
    setFile(e.target.files?.[0] || null);
    setConfirmed(false);
  }

  return (
    <div className="upload-box">
      <label>{title}</label>
      <label className="upload-control">
        <Upload size={22} />
        <span>{file ? file.name : 'Choose file to upload'}</span>
        <input type="file" accept={accept} onChange={chooseFile} />
      </label>

      {file && (
        <div className="file-preview">
          {file.type.startsWith('image/') && (
            <img src={previewUrl} alt="Uploaded preview" />
          )}
          {file.type.startsWith('video/') && (
            <video src={previewUrl} controls />
          )}
          <div className="upload-actions">
            <button
              type="button"
              className="primary"
              onClick={() => setConfirmed(true)}
            >
              <Check size={17} />
              {confirmed ? 'Confirmed' : 'OK - Confirm Upload'}
            </button>
            <button
              type="button"
              className="nav"
              onClick={() => {
                setFile(null);
                setConfirmed(false);
              }}
            >
              <X size={16} /> Remove
            </button>
          </div>
          {confirmed && (
            <p className="success-message">✓ Upload confirmed successfully</p>
          )}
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

  // Dialogue settings
  const [dialogue, setDialogue] = React.useState('');
  const [language, setLanguage] = React.useState('Tamil');
  const [voiceGender, setVoiceGender] = React.useState('Female');
  const [voiceCategory, setVoiceCategory] = React.useState('Woman');
  const [voice, setVoice] = React.useState('Natural Woman');
  const [emotion, setEmotion] = React.useState('Happy');
  const [lipSync, setLipSync] = React.useState(true);
  const [voiceFile, setVoiceFile] = React.useState(null);

  // Music settings
  const [musicStyle, setMusicStyle] = React.useState('Cinematic');
  const [musicFile, setMusicFile] = React.useState(null);
  const [musicVolume, setMusicVolume] = React.useState(60);
  const [dialogueVolume, setDialogueVolume] = React.useState(100);
  const [sfx, setSfx] = React.useState(true);

  // Video settings
  const [videoSize, setVideoSize] = React.useState('16:9');
  const [resolution, setResolution] = React.useState('1080p');
  const [duration, setDuration] = React.useState('10');
  const [quality, setQuality] = React.useState('High');

  const selectedTool = tools.find(t => t[0] === active);

  React.useEffect(() => {
    const handleBack = () => setActive('Overview');
    window.addEventListener('popstate', handleBack);
    return () => window.removeEventListener('popstate', handleBack);
  }, []);

  function resetStudio() {
    setPrompt('');
    setSourceFile(null);
    setReferenceFile(null);
    setDialogue('');
    setVoiceFile(null);
    setMusicFile(null);
    setMode('Photo');
  }

  function openStudio(name) {
    window.history.pushState({ achumaStudio: true }, '', '#studio');
    setActive(name);
    resetStudio();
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

  const fieldStyle = {
    width: '100%',
    padding: '12px',
    marginTop: '8px',
    marginBottom: '16px',
    borderRadius: '10px',
    border: '1px solid #51406b',
    background: '#171321',
    color: 'white',
    fontSize: '14px'
  };

  const sectionStyle = {
    marginTop: '25px',
    padding: '18px',
    border: '1px solid #51406b',
    borderRadius: '14px',
    background: 'rgba(30, 22, 43, 0.65)'
  };

  const smallLabel = {
    display: 'block',
    marginTop: '12px',
    fontWeight: '600'
  };

  function generateVideo() {
    alert(
      'ACHUMA AI: Settings saved in this screen. Real AI video generation requires connecting an AI backend/API.'
    );
  }

  function downloadNotice() {
    alert('Download will work after the AI video generation backend is connected.');
  }

  return (
    <div className="shell">
      <aside>
        <div className="logo">
          <span>✦</span>
          <div><b>ACHUMA</b><small>AI CREATIVE STUDIO</small></div>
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
              <div className="eyebrow">✦ YOUR AI-POWERED CREATIVE SPACE</div>
              <h1>Make imagination<br /><em>look extraordinary.</em></h1>
              <p>One studio for images, videos, characters and cinematic ideas.</p>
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
                  <div className="tooltop"><Icon /><small>{tag}</small></div>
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
            <p>{selectedTool ? selectedTool[1] : 'Your creative workspace'}</p>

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

              {active === 'AI Video Studio' && (
                <>
                  {/* DIALOGUE SETTINGS */}
                  <div style={sectionStyle}>
                    <h3><Mic size={19} /> Dialogue Settings</h3>

                    <label style={smallLabel}>Write your dialogue</label>
                    <textarea
                      value={dialogue}
                      onChange={e => setDialogue(e.target.value)}
                      placeholder="இங்கே உங்கள் Dialogue எழுதுங்கள்..."
                    />

                    <label style={smallLabel}>Dialogue Language</label>
                    <select
                      style={fieldStyle}
                      value={language}
                      onChange={e => setLanguage(e.target.value)}
                    >
                      {['Tamil', 'English', 'Hindi', 'Telugu', 'Malayalam', 'Kannada', 'Other'].map(v =>
                        <option key={v}>{v}</option>
                      )}
                    </select>

                    <label style={smallLabel}>Voice Type</label>
                    <select
                      style={fieldStyle}
                      value={voiceGender}
                      onChange={e => setVoiceGender(e.target.value)}
                    >
                      <option>Female</option>
                      <option>Male</option>
                    </select>

                    <label style={smallLabel}>Voice Category</label>
                    <select
                      style={fieldStyle}
                      value={voiceCategory}
                      onChange={e => {
                        setVoiceCategory(e.target.value);
                        setVoice(voices[e.target.value][0]);
                      }}
                    >
                      {Object.keys(voices).map(v =>
                        <option key={v}>{v}</option>
                      )}
                    </select>

                    <label style={smallLabel}>Choose Voice</label>
                    <select
                      style={fieldStyle}
                      value={voice}
                      onChange={e => setVoice(e.target.value)}
                    >
                      {voices[voiceCategory].map(v =>
                        <option key={v}>{v}</option>
                      )}
                    </select>

                    <label style={smallLabel}>Voice Emotion</label>
                    <select
                      style={fieldStyle}
                      value={emotion}
                      onChange={e => setEmotion(e.target.value)}
                    >
                      {['Happy', 'Sad', 'Angry', 'Romantic', 'Normal', 'Fear', 'Excited'].map(v =>
                        <option key={v}>{v}</option>
                      )}
                    </select>

                    <label style={smallLabel}>Lip-sync</label>
                    <label>
                      <input
                        type="checkbox"
                        checked={lipSync}
                        onChange={e => setLipSync(e.target.checked)}
                      /> Enable Lip-sync
                    </label>

                    <label style={smallLabel}>Upload Your Own Voice</label>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={e => setVoiceFile(e.target.files?.[0] || null)}
                      style={fieldStyle}
                    />
                    {voiceFile && <p>✓ {voiceFile.name}</p>}
                  </div>

                  {/* MUSIC SETTINGS */}
                  <div style={sectionStyle}>
                    <h3><Music size={19} /> Music Settings</h3>

                    <label style={smallLabel}>Background Music</label>
                    <select
                      style={fieldStyle}
                      value={musicStyle}
                      onChange={e => setMusicStyle(e.target.value)}
                    >
                      {['Romantic', 'Sad', 'Horror', 'Action', 'Mass', 'Cinematic', 'None'].map(v =>
                        <option key={v}>{v}</option>
                      )}
                    </select>

                    <label style={smallLabel}>Upload Your Own Music</label>
                    <input
                      type="file"
                      accept="audio/*"
                      style={fieldStyle}
                      onChange={e => setMusicFile(e.target.files?.[0] || null)}
                    />
                    {musicFile && <p>✓ {musicFile.name}</p>}

                    <label style={smallLabel}>
                      <Volume2 size={16} /> Music Volume: {musicVolume}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={musicVolume}
                      onChange={e => setMusicVolume(Number(e.target.value))}
                      style={{ width: '100%' }}
                    />

                    <label style={smallLabel}>
                      <Volume2 size={16} /> Dialogue Volume: {dialogueVolume}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={dialogueVolume}
                      onChange={e => setDialogueVolume(Number(e.target.value))}
                      style={{ width: '100%' }}
                    />

                    <label style={smallLabel}>Sound Effects (SFX)</label>
                    <label>
                      <input
                        type="checkbox"
                        checked={sfx}
                        onChange={e => setSfx(e.target.checked)}
                      /> Enable Sound Effects
                    </label>
                  </div>

                  {/* VIDEO SETTINGS */}
                  <div style={sectionStyle}>
                    <h3><Video size={19} /> Video Settings</h3>

                    <label style={smallLabel}>Video Size</label>
                    <select
                      style={fieldStyle}
                      value={videoSize}
                      onChange={e => setVideoSize(e.target.value)}
                    >
                      <option>16:9</option>
                      <option>9:16</option>
                      <option>1:1</option>
                    </select>

                    <label style={smallLabel}>Resolution</label>
                    <select
                      style={fieldStyle}
                      value={resolution}
                      onChange={e => setResolution(e.target.value)}
                    >
                      <option>480p</option>
                      <option>720p</option>
                      <option>1080p</option>
                      <option>4K</option>
                    </select>

                    <label style={smallLabel}>Duration</label>
                    <select
                      style={fieldStyle}
                      value={duration}
                      onChange={e => setDuration(e.target.value)}
                    >
                      <option value="5">5 Seconds</option>
                      <option value="10">10 Seconds</option>
                      <option value="15">15 Seconds</option>
                      <option value="30">30 Seconds</option>
                      <option value="60">60 Seconds</option>
                    </select>

                    <label style={smallLabel}>Quality</label>
                    <select
                      style={fieldStyle}
                      value={quality}
                      onChange={e => setQuality(e.target.value)}
                    >
                      <option>Standard</option>
                      <option>High</option>
                      <option>Ultra</option>
                    </select>
                  </div>
                  
                  
                  <div style={sectionStyle}>
  <h3><Sparkles size={19} /> Final Output</h3>

  <label style={smallLabel}>Video Preview</label>
  <p>Generated video preview will appear here after backend connection.</p>

  <button
    type="button"
    className="primary"
    onClick={generateVideo}
    style={{ width: '100%', marginTop: '15px' }}
  >
    <Sparkles size={18} /> Confirm & Generate
  </button>

  <button
    type="button"
    className="nav"
    onClick={downloadNotice}
    style={{ width: '100%', marginTop: '10px' }}
  >
    <Download size={18} /> Download Video
  </button>

  <button
    type="button"
    className="nav"
    onClick={downloadNotice}
    style={{ width: '100%', marginTop: '10px' }}
  >
    <Download size={18} /> Download With Sound
  </button>

  <button
    type="button"
    className="nav"
    onClick={downloadNotice}
    style={{ width: '100%', marginTop: '10px' }}
  >
    <Download size={18} /> Download Without Sound
  </button>
</div>
</>
)}

<p>Upload your files and confirm them before continuing.</p>
<p>Real AI generation requires an AI model connection.</p>
</div>
</section>
)}

<footer>
  © 2026 ACHUMA AI <span>BUILT FOR BOLD IDEAS ✦</span>
</footer>
</main>
</div>
);
}

createRoot(document.getElementById('root')).render(<App />);


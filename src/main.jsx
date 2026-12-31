
import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Sparkles, Image, Video, Users, UserRound, Shirt,
  Layers3, Box, ArrowLeft, Upload, X, Check,
  Music, Mic, Download, Volume2
} from 'lucide-react';
import './style.css';

const tools = [
  ['AI Image Studio', 'Create images from your ideas', Image, 'IMAGE'],
  ['AI Video Studio', 'Create cinematic videos', Video, 'VIDEO'],
  ['Face Swap Studio', 'Photo and video face swap', UserRound, 'PHOTO + VIDEO'],
  ['Character Change', 'Change your character', Users, 'PHOTO + VIDEO'],
  ['Character Swap', 'Replace characters', Sparkles, 'PHOTO + VIDEO'],
  ['Dress Change', 'Change outfits', Shirt, 'PHOTO'],
  ['Background Studio', 'Change backgrounds', Layers3, 'PHOTO + VIDEO'],
  ['Blender 3D Studio', '3D project workspace', Box, '3D']
];

const voices = {
  Children: ['Child Voice 1', 'Child Voice 2'],
  Woman: ['Natural Woman', 'Young Woman', 'Aged Woman', 'Young Girl'],
  Man: ['Natural Man', 'Young Man', 'Old Man'],
  Animals: [
    'Dog', 'Cat', 'Lion', 'Elephant', 'Monkey', 'Bird',
    'Horse', 'Cow', 'Tiger', 'Wolf', 'Snake', 'Fantasy Creature'
  ]
};

const configs = {
  'AI Image Studio': {
    source: 'Reference Image (Optional)',
    accept: 'image/*'
  },
  'AI Video Studio': {
    source: 'Upload Image or Video',
    accept: 'image/*,video/*'
  },
  'Face Swap Studio': {
    source: 'Original Photo or Video',
    accept: 'image/*,video/*',
    reference: 'Reference Face Image',
    referenceAccept: 'image/*',
    modes: true
  },
  'Character Change': {
    source: 'Original Photo or Video',
    accept: 'image/*,video/*',
    reference: 'Reference Character Image',
    referenceAccept: 'image/*',
    modes: true
  },
  'Character Swap': {
    source: 'Original Photo or Video',
    accept: 'image/*,video/*',
    reference: 'Replacement Character Image',
    referenceAccept: 'image/*',
    modes: true
  },
  'Dress Change': {
    source: 'Original Photo',
    accept: 'image/*',
    reference: 'Dress Reference Image',
    referenceAccept: 'image/*'
  },
  'Background Studio': {
    source: 'Original Photo or Video',
    accept: 'image/*,video/*',
    reference: 'New Background Image',
    referenceAccept: 'image/*'
  },
  'Blender 3D Studio': {
    source: 'Upload 3D Model',
    accept: '.glb,.gltf,.obj,.fbx,.stl,.ply,.blend'
  }
};

const fieldStyle = {
  width: '100%',
  padding: '12px',
  marginTop: '8px',
  marginBottom: '14px',
  borderRadius: '10px',
  border: '1px solid #51406b',
  background: '#171321',
  color: 'white',
  fontSize: '14px'
};

const sectionStyle = {
  marginTop: '24px',
  padding: '18px',
  border: '1px solid #51406b',
  borderRadius: '14px',
  background: 'rgba(30,22,43,.65)'
};

const labelStyle = {
  display: 'block',
  marginTop: '12px',
  fontWeight: '600'
};

function UploadBox({ title, file, setFile, accept }) {
  const [description, setDescription] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const preview = useMemo(
    () => file ? URL.createObjectURL(file) : '',
    [file]
  );

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const isImage = file?.type?.startsWith('image/');
  const isVideo = file?.type?.startsWith('video/');
  const extension = file?.name?.split('.').pop()?.toLowerCase();
  const is3D = ['glb', 'gltf', 'obj', 'fbx', 'stl', 'ply', 'blend'].includes(extension);

  function removeFile() {
    setFile(null);
    setDescription('');
    setConfirmed(false);
  }

  return (
    <div className="upload-box">
      <label>{title}</label>

      <label className="upload-control">
        <Upload size={20} />
        <span>{file ? file.name : 'Choose file to upload'}</span>
        <input
          type="file"
          accept={accept}
          onChange={e => {
            setFile(e.target.files?.[0] || null);
            setConfirmed(false);
            setDescription('');
          }}
        />
      </label>

      <label style={labelStyle}>Creative Description</label>
      <textarea
        value={description}
        onChange={e => {
          setDescription(e.target.value);
          setConfirmed(false);
        }}
        placeholder="Describe what you want to create..."
        style={{ width: '100%', minHeight: '90px' }}
      />

      <div style={sectionStyle}>
        <h3>Preview Box</h3>

        {!file && <p>Your uploaded file preview will appear here.</p>}

        {file && isImage && (
          <img
            src={preview}
            alt="Uploaded preview"
            style={{ width: '100%', borderRadius: '12px' }}
          />
        )}

        {file && isVideo && (
          <video
            src={preview}
            controls
            style={{ width: '100%', borderRadius: '12px' }}
          />
        )}

        {file && is3D && (
          <>
            <p>3D Model: {file.name}</p>
            {['glb', 'gltf'].includes(extension) ? (
              <model-viewer
                src={preview}
                camera-controls
                auto-rotate
                shadow-intensity="1"
                style={{
                  width: '100%',
                  height: '320px',
                  background: '#171321',
                  borderRadius: '12px'
                }}
              />
            ) : (
              <p>
                இந்த file தேர்வு செய்யப்பட்டுள்ளது.
                3D preview-க்கு GLB அல்லது GLTF format-ஆக export செய்யுங்கள்.
              </p>
            )}
            <p>File size: {(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </>
        )}

        {file && !isImage && !isVideo && !is3D && (
          <p>{file.name}</p>
        )}

        <button
          type="button"
          className="primary"
          disabled={!file}
          style={{ width: '100%', marginTop: '15px' }}
          onClick={() => setConfirmed(true)}
        >
          <Check size={17} />
          Confirm Upload & Description
        </button>

        {confirmed && (
          <p className="success-message">
            ✓ Upload and description confirmed.
          </p>
        )}

        <button
          type="button"
          className="nav"
          onClick={removeFile}
          style={{ width: '100%', marginTop: '10px' }}
        >
          <X size={16} /> Remove
        </button>
      </div>
    </div>
  );
}

function App() {
  const [active, setActive] = useState('Overview');
  const [mode, setMode] = useState('Photo');

  const [source, setSource] = useState(null);
  const [reference, setReference] = useState(null);
  const [prompt, setPrompt] = useState('');

  const [dialogue, setDialogue] = useState('');
  const [language, setLanguage] = useState('Tamil');
  const [voiceCategory, setVoiceCategory] = useState('Woman');
  const [voice, setVoice] = useState('Natural Woman');
  const [emotion, setEmotion] = useState('Normal');
  const [lipSync, setLipSync] = useState(true);
  const [voiceFile, setVoiceFile] = useState(null);

  const [musicStyle, setMusicStyle] = useState('Cinematic');
  const [musicFile, setMusicFile] = useState(null);
  const [musicVolume, setMusicVolume] = useState(60);
  const [dialogueVolume, setDialogueVolume] = useState(100);
  const [sfx, setSfx] = useState(true);

  const [videoSize, setVideoSize] = useState('16:9');
  const [resolution, setResolution] = useState('1080p');
  const [duration, setDuration] = useState('10');
  const [quality, setQuality] = useState('High');

  const selected = tools.find(item => item[0] === active);
  const config = configs[active];

  // Load 3D model viewer
  useEffect(() => {
    if (document.querySelector('script[data-achuma-model-viewer]')) return;

    const script = document.createElement('script');
    script.type = 'module';
    script.src =
      'https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js';
    script.dataset.achumaModelViewer = 'true';
    document.head.appendChild(script);
  }, []);

  // Android / browser back button
  useEffect(() => {
    const handleBack = () => {
      setActive('Overview');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handleBack);
    return () => window.removeEventListener('popstate', handleBack);
  }, []);

  function resetStudio() {
    setMode('Photo');
    setSource(null);
    setReference(null);
    setPrompt('');
    setDialogue('');
    setVoiceFile(null);
    setMusicFile(null);
  }

  function openStudio(name) {
    window.history.pushState({ achumaStudio: true }, '', '#studio');
    setActive(name);
    resetStudio();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function back() {
    if (window.history.state?.achumaStudio) {
      window.history.back();
    } else {
      setActive('Overview');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  async function generate() {
  if (!prompt.trim()) {
    alert("Please enter a video description.");
    return;
  }

  try {
    alert("Your video is being generated. Please wait...");

    const response = await fetch(
      "https://achuma-ai-backend.onrender.com/api/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "minimax/h3-max/text-to-video",
          input: {
            prompt: prompt,
            duration: 5,
            resolution: "768P",
            aspect_ratio: "16:9"
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || "Video generation failed");
    }

    const videoUrl =
      data.result?.data?.video?.url ||
      data.result?.video?.url;

    if (!videoUrl) {
      throw new Error("Video URL not found");
    }

    window.open(videoUrl, "_blank");

  } catch (error) {
    alert("Error: " + error.message);
  }
  }

  function download() {
    alert(
      'Download will be available after connecting the AI generation backend.'
    );
  }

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
          onClick={back}
        >
          ◈ Overview
        </button>

        {tools.map(([name]) => (
          <button
            key={name}
            className={active === name ? 'nav on' : 'nav'}
            onClick={() => openStudio(name)}
          >
            ◈ {name}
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
                ✧ Start creating ↗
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
                  <div className="open">Open studio ↗</div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <section className="quick">
            <button className="nav" onClick={back}>
              <ArrowLeft size={18} /> Back to Overview
            </button>

            <label>ACHUMA CREATIVE WORKSPACE</label>
            <h2>{active}</h2>
            <p>{selected?.[1]}</p>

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
                  file={source}
                  setFile={setSource}
                  accept={config.accept}
                />
              )}

              {config?.reference && (
                <UploadBox
                  title={config.reference}
                  file={reference}
                  setFile={setReference}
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

              <label style={labelStyle}>CREATIVE PROMPT</label>
              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="Describe what you want to create..."
              />

              {active === 'AI Video Studio' && (
                <>
                  <div style={sectionStyle}>
                    <h3><Mic size={19} /> Dialogue Settings</h3>

                    <label style={labelStyle}>Write your dialogue</label>
                    <textarea
                      value={dialogue}
                      onChange={e => setDialogue(e.target.value)}
                      placeholder="இங்கே உங்கள் Dialogue எழுதுங்கள்..."
                    />

                    <label style={labelStyle}>Dialogue Language</label>
                    <select
                      style={fieldStyle}
                      value={language}
                      onChange={e => setLanguage(e.target.value)}
                    >
                      {['Tamil', 'English', 'Hindi', 'Telugu', 'Malayalam', 'Kannada', 'Other'].map(v =>
                        <option key={v}>{v}</option>
                      )}
                    </select>

                    <label style={labelStyle}>Voice Category</label>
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

                    <label style={labelStyle}>Choose Voice</label>
                    <select
                      style={fieldStyle}
                      value={voice}
                      onChange={e => setVoice(e.target.value)}
                    >
                      {voices[voiceCategory].map(v =>
                        <option key={v}>{v}</option>
                      )}
                    </select>

                    <label style={labelStyle}>Voice Emotion</label>
                    <select
                      style={fieldStyle}
                      value={emotion}
                      onChange={e => setEmotion(e.target.value)}
                    >
                      {['Happy', 'Sad', 'Angry', 'Romantic', 'Normal', 'Fear', 'Excited'].map(v =>
                        <option key={v}>{v}</option>
                      )}
                    </select>

                    <label style={labelStyle}>
                      <input
                        type="checkbox"
                        checked={lipSync}
                        onChange={e => setLipSync(e.target.checked)}
                      />
                      Enable Lip-sync
                    </label>

                    <label style={labelStyle}>Upload Your Own Voice</label>
                    <input
                      type="file"
                      accept="audio/*"
                      style={fieldStyle}
                      onChange={e => setVoiceFile(e.target.files?.[0] || null)}
                    />
                    {voiceFile && <p>✓ {voiceFile.name}</p>}
                  </div>

                  <div style={sectionStyle}>
                    <h3><Music size={19} /> Music Settings</h3>

                    <label style={labelStyle}>Background Music</label>
                    <select
                      style={fieldStyle}
                      value={musicStyle}
                      onChange={e => setMusicStyle(e.target.value)}
                    >
                      {['Romantic', 'Sad', 'Horror', 'Action', 'Mass', 'Cinematic', 'None'].map(v =>
                        <option key={v}>{v}</option>
                      )}
                    </select>

                    <label style={labelStyle}>Upload Your Own Music</label>
                    <input
                      type="file"
                      accept="audio/*"
                      style={fieldStyle}
                      onChange={e => setMusicFile(e.target.files?.[0] || null)}
                    />
                    {musicFile && <p>✓ {musicFile.name}</p>}

                    <label style={labelStyle}>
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

                    <label style={labelStyle}>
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

                    <label style={labelStyle}>
                      <input
                        type="checkbox"
                        checked={sfx}
                        onChange={e => setSfx(e.target.checked)}
                      />
                      Enable Sound Effects
                    </label>
                  </div>

                  <div style={sectionStyle}>
                    <h3><Video size={19} /> Video Settings</h3>

                    <label style={labelStyle}>Video Size</label>
                    <select
                      style={fieldStyle}
                      value={videoSize}
                      onChange={e => setVideoSize(e.target.value)}
                    >
                      <option>16:9</option>
                      <option>9:16</option>
                      <option>1:1</option>
                    </select>

                    <label style={labelStyle}>Resolution</label>
                    <select
                      style={fieldStyle}
                      value={resolution}
                      onChange={e => setResetResolution(e.target.value)}
                    >
                      <option>480p</option>
                      <option>720p</option>
                      <option>1080p</option>
                      <option>4K</option>
                    </select>

                    <label style={labelStyle}>Duration</label>
                    <select
                      style={fieldStyle}
                      value={duration}
                      onChange={e => setDuration(e.target.value)}
                    >
                      {['5', '10', '15', '30', '60'].map(v =>
                        <option key={v} value={v}>{v} Seconds</option>
                      )}
                    </select>

                    <label style={labelStyle}>Quality</label>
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
                    <label style={labelStyle}>Video Preview</label>
                    <p>
                      Generated video preview will appear here after backend connection.
                    </p>

                    <button
                      type="button"
                      className="primary"
                      onClick={generate}
                      style={{ width: '100%', marginTop: '15px' }}
                    >
                      <Sparkles size={18} /> Confirm & Generate
                    </button>

                    <button
                      type="button"
                      className="nav"
                      onClick={download}
                      style={{ width: '100%', marginTop: '10px' }}
                    >
                      <Download size={18} /> Download Video
                    </button>

                    <button
                      type="button"
                      className="nav"
                      onClick={download}
                      style={{ width: '100%', marginTop: '10px' }}
                    >
                      <Download size={18} /> Download With Sound
                    </button>

                    <button
                      type="button"
                      className="nav"
                      onClick={download}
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

                      {['5', '10', '15', '30', '60'].map(v =>
                        <option key={v} value={v}>{v} Seconds</option>
                      )}

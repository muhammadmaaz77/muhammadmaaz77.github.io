import { useEffect, useRef, useState } from 'react';
import DecryptedText from './components/DecryptedText.jsx';
import LogoLoop from './components/LogoLoop.jsx';
import Orb from './components/Orb.jsx';
import BackgroundGrid from './components/BackgroundGrid.jsx';
import SplashCursor from './components/SplashCursor.jsx';
import CursorDot from './components/CursorDot.jsx';
import ResultsPanel from './components/ResultsPanel.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';
import { roles, techStack, projects } from './data/resumeData.js';

const SUGGESTIONS = [
  'what has he built?',
  'his skills?',
  'is he available?',
  'experience?',
  'how to contact?',
  'certifications?'
];

function useTypedRoles() {
  const [text, setText] = useState('');
  useEffect(() => {
    let ri = 0, ci = 0, del = false, timer;
    const tick = () => {
      const cur = roles[ri];
      if (!del) {
        ci++;
        setText(cur.slice(0, ci));
        if (ci === cur.length) { del = true; timer = setTimeout(tick, 2200); return; }
      } else {
        ci--;
        setText(cur.slice(0, ci));
        if (ci === 0) { del = false; ri = (ri + 1) % roles.length; }
      }
      timer = setTimeout(tick, del ? 38 : 82);
    };
    const start = setTimeout(tick, 900);
    return () => { clearTimeout(start); clearTimeout(timer); };
  }, []);
  return text;
}

export default function App() {
  const [view, setView] = useState('main'); // 'main' | project id number
  const [query, setQuery] = useState(null);
  const [logLines, setLogLines] = useState([]);
  const [showingLogs, setShowingLogs] = useState(false);
  const inputRef = useRef(null);
  const typedRole = useTypedRoles();

  const runQuery = (raw) => {
    setShowingLogs(true);
    setQuery(null);
    setLogLines(['> connecting to api.maaz.ai...', '> authenticated ✓', '> fetching data...']);
    setTimeout(() => {
      setShowingLogs(false);
      setQuery(raw);
    }, 3 * 130 + 250);
  };

  const handleGo = () => {
    const v = inputRef.current.value.trim();
    if (v) {
      runQuery(v);
      inputRef.current.value = '';
    }
  };

  const logoItems = techStack.map(t => ({ node: <span>{t}</span>, title: t }));

  const openProject = (id) => { setView(id); window.scrollTo(0, 0); };
  const backToMain = () => { setView('main'); window.scrollTo(0, 0); };

  if (typeof view === 'number') {
    return (
      <>
        <BackgroundGrid />
        <div className="orb-bg">
          <Orb hue={0} hoverIntensity={0.3} rotateOnHover backgroundColor="#0D0B08" />
        </div>
        <SplashCursor />
        <CursorDot />
        <ProjectDetail id={view} onBack={backToMain} onNav={openProject} />
      </>
    );
  }

  return (
    <>
      <BackgroundGrid />
      <div className="orb-bg">
        <Orb hue={0} hoverIntensity={0.3} rotateOnHover backgroundColor="#0D0B08" />
      </div>
      <SplashCursor />
      <CursorDot />
      <div className="wrap">
        <div className="topbar">
          <div className="tb-l">MAAZ.AI &nbsp;//&nbsp; </div>
          <div className="tb-r">
            <div className="odot"></div><span>ONLINE</span><span className="sep">·</span><span>PK</span>
            <span className="sep">·</span><span>GMT+5</span><span className="sep">·</span><span>v3.0</span>
          </div>
        </div>

        <div className="hero-block">
          <div className="hero">
            <div className="hname">
              <DecryptedText
                text="Muhammad "
                animateOn="view"
                sequential
                speed={30}
                parentClassName=""
              />
              <span className="hacc">
                <DecryptedText text="Maaz" animateOn="view" sequential speed={30} revealDirection="end" />
              </span>
            </div>
            <div className="hrole"><span>{typedRole}</span><span className="cblink">|</span></div>
          </div>
        </div>

        <div className="marquee-wrap">
          <LogoLoop
            logos={logoItems}
            speed={60}
            direction="left"
            logoHeight={16}
            gap={26}
            fadeOut
            fadeOutColor="#0D0B08"
            ariaLabel="Tech stack"
          />
        </div>

        <div className="about-box">
          <div className="about-label">// ABOUT ME</div>
          <div className="about-text">
            CS student trying to break into AI, <strong>one bug at a time.</strong> I work on{' '}
            <strong>machine learning, deep learning, fine-tuning LLMs,</strong> building{' '}
            <strong>RAG pipelines &amp; agents</strong> — basically making computers smart-ish.
            <br /><br />
            Now I'm doing <strong>MLOps and production stuff</strong>, which sounds cool until you realize
            "production" means "if it breaks, everyone sees it." Training the model was the fun part.
            Deploying it without it crashing? That's the real boss fight.
          </div>
          <div className="about-quote">
            "I know it's hard. I picked it anyway. Ask me again in 6 months — but I'm betting I come out the
            other side as a solid MLOps engineer, or at least someone who's really good at fixing things at 2am."
          </div>
        </div>

        <div className="irow">
          <input ref={inputRef} className="qin" placeholder="query this engineer..." autoComplete="off"
            onKeyDown={e => { if (e.key === 'Enter') handleGo(); }} />
          <button className="qbtn" onClick={handleGo}>↵</button>
        </div>

        <div className="sugs">
          {SUGGESTIONS.map(s => (
            <div className="sug" key={s} onClick={() => runQuery(s)}>{s}</div>
          ))}
        </div>

        <div id="res">
          {showingLogs ? (
            <div>
              {logLines.map((l, i) => (
                <div className="logline" style={{ animationDelay: `${i * 130}ms` }} key={l}>{l}</div>
              ))}
            </div>
          ) : (
            <ResultsPanel query={query} onOpenProject={openProject} />
          )}
        </div>

        <div className="sbar">
          <span>v3.0.0</span>
          <span><span>{projects.length}</span> PROJECTS</span>
          <span><span>6</span> CERTIFICATES</span>
          <span>AVAILABLE</span>
          <span>NUTECH</span>
        </div>
      </div>
    </>
  );
}

import DecryptedText from './DecryptedText.jsx';
import { projects } from '../data/resumeData.js';

export default function ProjectDetail({ id, onBack, onNav }) {
  const project = projects.find(p => p.id === id);
  if (!project) return null;
  const prev = projects.find(p => p.id === id - 1);
  const next = projects.find(p => p.id === id + 1);

  return (
    <div className="proj-wrap">
      <div className="topbar">
        <div className="tb-l">MAAZ.AI &nbsp;// &nbsp;PROJECT DETAIL</div>
        <div className="tb-r"><div className="odot"></div><span>ONLINE</span><span className="sep">·</span><span>PK</span></div>
      </div>
      <button className="back-btn" onClick={onBack}>← BACK TO PORTFOLIO</button>
      <div className="proj-tag">{project.tag}</div>
      <div className="proj-title">
        <DecryptedText
          key={project.id}
          text={project.titleParts[0]}
          animateOn="view"
          sequential
          speed={28}
          className="hacc-title"
          parentClassName=""
        />
        {project.titleParts[1]}
      </div>
      <div className="proj-subtitle">{project.subtitle}</div>
      <div className="proj-body">
        <div className="pblock">
          <div className="pblock-label">// OVERVIEW</div>
          <div className="pblock-text">{project.overview}</div>
        </div>
        <div className="pblock">
          <div className="pblock-label">// KEY FEATURES</div>
          <div className="feat-list">
            {project.features.map(f => (
              <div className="feat-item" key={f}><div className="feat-dot"></div>{f}</div>
            ))}
          </div>
        </div>
        <div className="pblock">
          <div className="pblock-label">// METRICS</div>
          <div className="metric-row">
            {project.metrics.map(m => (
              <div className="metric" key={m.lbl}>
                <div className="metric-val">{m.val}</div>
                <div className="metric-lbl">{m.lbl}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="pblock">
          <div className="pblock-label">// TECH STACK</div>
          <div className="stack-grid">
            {project.stack.map(s => <div className="stack-chip" key={s}>{s}</div>)}
            {project.stackDim.map(s => <div className="stack-chip dim" key={s}>{s}</div>)}
          </div>
        </div>
        <div className="proj-nav">
          <div className="pnav-btn" onClick={() => (prev ? onNav(prev.id) : onBack())}>
            <div className="pnav-lbl">{prev ? 'PREV' : 'BACK'}</div>
            {prev ? `← ${prev.name}` : 'All Projects'}
          </div>
          <div className="pnav-btn right" onClick={() => (next ? onNav(next.id) : onBack())}>
            <div className="pnav-lbl">{next ? 'NEXT PROJECT' : 'DONE'}</div>
            {next ? `${next.name} →` : 'Back to Portfolio →'}
          </div>
        </div>
      </div>
    </div>
  );
}

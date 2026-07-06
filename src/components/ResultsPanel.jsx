import { useEffect, useRef } from 'react';
import { certifications, skills, contact, experience, projects } from '../data/resumeData.js';

function useTilt(active) {
  const ref = useRef(null);
  useEffect(() => {
    const cards = ref.current ? [...ref.current.querySelectorAll('.pcard,.rcard')] : [];
    const handlers = [];
    cards.forEach(card => {
      const onMove = e => {
        const r = card.getBoundingClientRect();
        const xn = (e.clientX - r.left) / r.width - 0.5;
        const yn = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(550px) rotateY(${xn * 11}deg) rotateX(${-yn * 11}deg) translateZ(8px)`;
        if (card.classList.contains('rcard')) {
          const xp = e.clientX - r.left, yp = e.clientY - r.top;
          card.style.background = `radial-gradient(circle at ${xp}px ${yp}px,#1c1810 0%,#111009 55%)`;
        }
      };
      const onLeave = () => {
        card.style.transform = 'perspective(550px) rotateY(0) rotateX(0) translateZ(0)';
        if (card.classList.contains('rcard')) card.style.background = '#111009';
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      handlers.push({ card, onMove, onLeave });
    });
    return () => handlers.forEach(({ card, onMove, onLeave }) => {
      card.removeEventListener('mousemove', onMove);
      card.removeEventListener('mouseleave', onLeave);
    });
  }, [active]);
  return ref;
}

function classifyQuery(raw) {
  const lq = raw.toLowerCase();
  if (lq.includes('cert')) return 'certs';
  if (lq.includes('built') || lq.includes('project')) return 'projects';
  if (lq.includes('skill') || lq.includes('tech')) return 'skills';
  if (lq.includes('avail') || lq.includes('hire')) return 'avail';
  if (lq.includes('contact') || lq.includes('reach')) return 'contact';
  if (lq.includes('exp') || lq.includes('work')) return 'exp';
  return 'default';
}

export default function ResultsPanel({ query, onOpenProject }) {
  const wrapRef = useTilt(query);

  useEffect(() => {
    if (!query) return;
    const bars = wrapRef.current?.querySelectorAll('.sf');
    if (!bars) return;
    const t = setTimeout(() => bars.forEach(b => (b.style.width = b.dataset.w)), 150);
    return () => clearTimeout(t);
  }, [query, wrapRef]);

  if (!query) {
    return (
      <div className="empty">
        <div className="el">// AWAITING QUERY</div>
      </div>
    );
  }

  const type = classifyQuery(query);
  const qh = (
    <div className="rq">
      &gt; query: <em>"{query}"</em>
    </div>
  );

  return (
    <div ref={wrapRef}>
      <div className="rcard">
        {qh}
        {type === 'certs' && (
          <div className="certlist">
            {certifications.map(c => (
              <div className="cti" key={c.title}>
                <div className="ctd"></div>
                <div className="ctt">{c.title}</div>
                <div className="cto">{c.org}</div>
              </div>
            ))}
          </div>
        )}

        {type === 'projects' && (
          <div className="pgrid">
            {projects.map(p => (
              <div className="pcard pcard-click" key={p.id} onClick={() => onOpenProject(p.id)}>
                <div className="pn">{p.name}</div>
                <div className="pd">{p.cardDesc}</div>
                <div className="pts">
                  {p.cardTags.map((t, i) => (
                    <span className={`pt${i === 0 ? ' h' : ''}`} key={t}>{t}</span>
                  ))}
                </div>
                <div className="pd-arrow">→ view details</div>
              </div>
            ))}
          </div>
        )}

        {type === 'skills' && (
          <div className="sbw">
            {skills.map(s => (
              <div className="srow" key={s.name}>
                <div className="sn">{s.name}</div>
                <div className="st">
                  <div className="sf" data-w={`${s.value}%`}></div>
                </div>
                <div className="sv">{s.value}</div>
              </div>
            ))}
          </div>
        )}

        {type === 'avail' && (
          <>
            <div className="arow">
              <div className="adot"></div>
              <div className="atxt">Available for work</div>
            </div>
            <div className="abio">
              Open to AI Engineer, MLOps, and LLM/RAG roles globally. Based in Islamabad, Pakistan.
            </div>
          </>
        )}

        {type === 'contact' && (
          <div className="cgrid">
            <div className="ci"><div className="cl">EMAIL</div><div className="cv2">{contact.email}</div></div>
            <div className="ci"><div className="cl">PHONE</div><div className="cv2">{contact.phone}</div></div>
            <div className="ci"><div className="cl">GITHUB</div><div className="cv2">{contact.github}</div></div>
            <div className="ci"><div className="cl">LINKEDIN</div><div className="cv2">{contact.linkedin}</div></div>
          </div>
        )}

        {type === 'exp' && (
          <div className="explist">
            {experience.map(e => (
              <div className="ei" key={e.role}>
                <div className="ey">{e.year}</div>
                <div>
                  <div className="er">{e.role}</div>
                  <div className="ec">{e.company}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {type === 'default' && (
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', color: '#A89C8C', lineHeight: 2.2 }}>
            try:&nbsp;"projects"&nbsp;·&nbsp;"skills"&nbsp;·&nbsp;"available?"&nbsp;·&nbsp;"experience"&nbsp;·&nbsp;"contact"&nbsp;·&nbsp;"certifications"
          </div>
        )}
      </div>
    </div>
  );
}

import React, { lazy, Suspense } from 'react'
import { ArrowLeft, ArrowUpRight, Github, Play } from 'lucide-react'
import { Headline } from './SplitText'
import { ProjectArt } from './ProjectArt'
import { processSteps } from '../data'

const ModelViewer = lazy(() => import('./Models').then((module) => ({ default: module.ModelViewer })))

export function CasePage({ project, next, onBack, onOpen }) {
  const { source, demo, download } = project.links || {}
  return (
    <section className="case-page shell">
      <button className="back-link glass" onClick={onBack} data-cursor="BACK"><ArrowLeft size={16} /> BACK TO PORTFOLIO</button>

      <div className={`case-hero ac-${project.accent}`}>
        <div className="case-top"><span>{project.no} / CASE FILE</span><span>{project.category}</span></div>
        <div className="case-symbol">{project.mark}</div>
        <div className="case-titles">
          <Headline as="h1" text={project.title} className="case-title" />
          <p>{project.subtitle}</p>
        </div>
      </div>

      <dl className="case-facts" data-reveal>
        <div><dt>STATUS</dt><dd>{project.status}</dd></div>
        <div><dt>DISCIPLINE</dt><dd>{project.category}</dd></div>
        <div><dt>TOOLS</dt><dd>{project.stack.join(' · ')}</dd></div>
        <div><dt>YEAR</dt><dd>2026</dd></div>
      </dl>

      <div className="case-body">
        <div><p className="eyebrow">OVERVIEW</p><Headline text={'Making the idea\n*real.*'} /></div>
        <div data-reveal>
          <p>{project.description}</p>
          <div className="case-links">
            {source && <a className="button button-dark magnetic" href={source} target="_blank" rel="noreferrer"><Github size={15} /> VIEW SOURCE</a>}
            {demo && <a className="button button-glass magnetic" href={demo} target="_blank" rel="noreferrer"><Play size={15} /> OPEN DEMO</a>}
            {download && <a className="button button-dark magnetic" href={`${import.meta.env.BASE_URL}${download}`} download>DOWNLOAD ANDROID APK ↓</a>}
          </div>
        </div>
      </div>

      <div className="case-gallery">
        {project.image && <figure className="case-render" data-clip><img src={`${import.meta.env.BASE_URL}images/${project.image}`} alt={`${project.title} — final render`} decoding="async" /><figcaption>FINAL RENDER / {project.title}</figcaption></figure>}
        {project.modelUrl && <figure className="case-model-panel" data-clip><div className="case-model-caption">INTERACTIVE MODEL · DRAG TO ROTATE · PINCH TO ZOOM</div><Suspense fallback={<div className="case-model-loading">PREPARING 3D VIEW</div>}><ModelViewer url={project.modelUrl} index={0} /></Suspense><figcaption>{project.title} — interactive 3D view</figcaption></figure>}

      </div>

      {Object.keys(project.notes || {}).length > 0 && <div className="case-process">
        <p className="eyebrow">HOW IT CAME TOGETHER</p>
        <ol>{processSteps.filter(s => project.notes[s.k]).map((s,i) => <li key={s.k}><b>0{i+1}</b><h3>{s.k}</h3><p>{project.notes[s.k]}</p></li>)}</ol>
      </div>}


      {next && <button className={`case-next ac-${next.accent}`} onClick={() => onOpen(next)} data-cursor="NEXT">
        <span>NEXT CASE FILE · {next.no}</span>
        <strong>{next.title}</strong>
        <ArrowUpRight size={28} />
      </button>}
    </section>
  )
}

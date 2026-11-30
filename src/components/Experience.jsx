import { GraduationCap } from 'lucide-react'
import { useI18n } from '../i18n/index.jsx'
import { useInView } from '../hooks/useInView'
import SectionHead from './SectionHead.jsx'

function Job({ job }) {
  const [revealRef, revealCls] = useInView()
  return (
    <li ref={revealRef} className={`job ${revealCls}`}>
      <div className="job-when">
        <p className="job-dates">{job.dates}</p>
        <p className="job-place">{job.place}</p>
        {job.kind && <span className={`job-kind ${job.kind === 'Freelance' || job.kind === 'عمل حر' ? 'job-kind--free' : ''}`}>{job.kind}</span>}
      </div>
      <div className="job-what">
        <h3>
          {job.role} <span className="job-at">· {job.company}</span>
        </h3>
        <ul>
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function Experience() {
  const { c } = useI18n()
  const e = c.experience

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead eyebrow={e.eyebrow} title={e.title} />
        <ol className="jobs">
          {e.items.map((job) => (
            <Job key={job.company} job={job} />
          ))}
        </ol>
        <div className="edu">
          <GraduationCap size={20} aria-hidden="true" />
          <div>
            <p className="edu-label">{e.education.label}</p>
            <p className="edu-degree">
              {e.education.degree}, {e.education.school}
            </p>
            <p className="edu-detail">{e.education.detail}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

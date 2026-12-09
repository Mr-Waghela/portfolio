const ProjectList = ({data}) => {
  return (
      <li className="timeline-event" data-aos="fade-up">
          <label className="timeline-event-icon"></label>
          <div className="timeline-event-copy">
              <p className="timeline-event-thumbnail">{data.period}</p>
              <div className="job-title">{data.jobTitle}</div>
              <div className="dash">{data.companyName}</div>
              <ul className="experience-highlights">
                  {data.workHighlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                  ))}
              </ul>
          </div>
      </li>
  )
}

export default ProjectList
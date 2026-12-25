import '../styles/SubmitScreen.css'

export default function ({info}){
  return (
  <div className="container submit">
    <div className="section personal">
      <span className="heading">Personal</span>
      <span>{info.personal.name}</span>
      <span>{info.personal.email}</span>
      <span>{info.personal.phone}</span>
      <span>{info.personal.city}</span>
    </div>

    <div className="section education">
      <span className="heading">Education</span>
      <div className="boxholder">
        {info.education.map((entry) => 
          (!!entry.degree) && <div className="box" key={entry.id}>
            <span className="big">{entry.degree}</span>
            <span className="med">{entry.school}</span>
            {(!!entry.city && !!entry.country) && <span className="small">{entry.city}, {entry.country}</span>}
            {(!!entry.start && !!entry.end) && <span className="small">{entry.start}-{entry.end}</span>}

          </div>)}
        </div>
    </div>

    <div className="section experience">
      <span className="heading">Experience</span>
      <div className="boxholder">
        {info.experience.map((entry) => 
          <div className="box" key={entry.id}>
            <span className="big">{entry.jobtitle}</span>
            <span className="med">{entry.company}</span>
            {(!!entry.start && !!entry.end) && <span className="small">{entry.start}={entry.end}</span>}
            <span className="desc">{entry.description}</span>
          </div>
          )}
      </div>
    </div>
  </div>
)}
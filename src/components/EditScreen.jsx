import '../styles/EditScreen.css'
import EditInput from "./EditInput"

export default function ({info, setInfo}){
  function addEducation(e){
    e.preventDefault();
    setInfo((prev) => ({...prev, education: [...prev.education,
      {
        degree: "", school: "", city: "", country: "", start: "", end: "", id: crypto.randomUUID()
      }]
    }))
  }

  function removeEducation(e, id){
    e.preventDefault();
    setInfo((prev) => ({...prev, education: prev.education.filter(x => x.id != id)}))
  }

  function addExperience(e){
    e.preventDefault();
    setInfo((prev) => ({...prev, experience: [...prev.experience,
      {
        jobtitle: "", company: "", start: "", end: "", description: "", id: crypto.randomUUID()
      }]
    }))
  }

  return (<div className="container">

  <h1>Personal Information</h1>

  <form>
    <label> Name
      <input value={info.personal.name} onChange={(e) => setInfo(prev => ({...prev, personal: {...prev.personal, name: e.target.value}}))}/>
    </label>
    <label> Email
      <input value={info.personal.email} onChange={(e) => setInfo(prev => ({...prev, personal: {...prev.personal, email: e.target.value}}))}/>
    </label>
    <label> Phone
      <input value={info.personal.phone} onChange={(e) => setInfo(prev => ({...prev, personal: {...prev.personal, phone: e.target.value}}))}/>
    </label>
    <label> Address
      <input value={info.personal.city} onChange={(e) => setInfo(prev => ({...prev, personal: {...prev.personal, city: e.target.value}}))}/>
    </label>
  </form>

  <h1>Education</h1>

    {info.education.map((entry, index) => {
      return (<div key={entry.id} className="form-holder">
          {(info.education.length >= 2) && <span>{index+1}. <button onClick={(e) => removeEducation(e, entry.id)}>X</button></span>}
          <form>
            {
              Object.keys(entry).map((key) => 
                key !== "id"
                ?<label key={key}>{key.charAt(0).toUpperCase() + key.slice(1)}
                  <EditInput entry={entry} infotype="education" property={key} info={info} setInfo={setInfo}/>
                </label>
                : null
              )
            }
          </form>
        </div>
      )
    })}
  <button onClick={(e) => addEducation(e)}>+</button>



  <h1>Experience</h1>
  {info.experience.map((entry, index) => {
    return (
      <form key={entry.id}>
        {
          Object.keys(entry).map((key) => 
            key !== "id"
            ?<label key={key}>{key.charAt(0).toUpperCase() + key.slice(1)}
              <EditInput entry={entry} infotype="experience" property={key} info={info} setInfo={setInfo}/>
            </label>
            : null
          )
        }
      </form>
    )
  })}
  <button onClick={(e) => addExperience(e)}>+</button>

  </div>)
}
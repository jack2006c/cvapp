export default function({ entry, infotype, property, info, setInfo}) {
  const index = info[infotype].findIndex(x => x.id === entry.id);

  return (
    <input 
      value={entry[property]} 
      onChange={(e) => setInfo(prev => {
        return {
          ...prev, 
          [infotype]: prev[infotype].map((prevEd, edIndex) => {
            return (edIndex === index) ? {...prevEd, [property]: e.target.value} : prevEd
          })
        }
      })}
    />
  )
}
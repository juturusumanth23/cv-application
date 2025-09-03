function Section({state, title, value}) {
  return (
    <div>
      {state[title][value]}
    </div>
  )
}


function Preview({state}) {
  return (
    
    Object.keys(state).map(title => (
      <div key={title}>
          <h2>{title}</h2>
          {Object.keys(state[title]).map(element => (
            <Section key= {element} state={state} title={title} value={element} />
          ))}
      </div>
    ))
  )
}

export default Preview;
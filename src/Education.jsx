function Education({educationInfo, onChange}) {
  return (
    <div>
      <label>
        School Name:{' '}
        <input
          type="text"
          value={educationInfo.schoolName}
          onChange={(e)=>onChange(e,"schoolName")}
        />
      </label>
      <label>
        Title of Study:{' '}
        <input
          type="text"
          value={educationInfo.studyTitle}
          onChange={(e)=>onChange(e,"studyTitle")}
        />
      </label>
      <label>
        Date of Study:{' '}
        <input
          type="date"
          value={educationInfo.studyDate}
          onChange={(e)=>onChange(e,"studyDate")}
        />
      </label>
    </div>
  )
}

export default Education;
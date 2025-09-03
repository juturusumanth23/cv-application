function Experience({experienceInfo, onChange}) {
  return (
    <div>
      <label>
        Company Name:{' '}
        <input
          type="text"
          value={experienceInfo.companyName}
          onChange={(e)=>onChange(e,"companyName")}
        />
      </label>
      <label>
        Position Title:{' '}
        <input
          type="text"
          value={experienceInfo.positionTitle}
          onChange={(e)=>onChange(e,"positionTitle")}
        />
      </label>
      <label>
        Main Responsibilities of Your Jobs:{' '}
        <input
          type="text"
          value={experienceInfo.responsibilities}
          onChange={(e)=>onChange(e,"responsibilities")}
        />
      </label>
      <label>
        Date From:{' '}
        <input
          type="date"
          value={experienceInfo.fromDate}
          onChange={(e)=>onChange(e,"fromDate")}
        />
      </label>
      <label>
        Date Until:{' '}
        <input
          type="date"
          value={experienceInfo.toDate}
          onChange={(e)=>onChange(e,"toDate")}
        />
      </label>
    </div>
  )
}

export default Experience;
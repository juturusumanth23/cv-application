function InputItem({label,type,value,onChange,onChangeValue}) {
  return (
    <label>
      {label}{': '}
      <input
        type={type}
        value={value}
        onChange={(e)=>onChange(e,onChangeValue)}
      />
    </label>
  )
}

function Profile({profileInfo, onChange}) {
  return (
    <div>
      <InputItem
        label="First Name"
        type="text"
        value={profileInfo.firstName}
        onChange={onChange}
        onChangeValue="firstName"
      />
      <InputItem
        label="Email"
        type="email"
        value={profileInfo.email}
        onChange={onChange}
        onChangeValue="email"
      />
      <InputItem
        label="Phone Number"
        type="number"
        value={profileInfo.phone}
        onChange={onChange}
        onChangeValue="phone"
      />
    </div>
  )
}

export default Profile;
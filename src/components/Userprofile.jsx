import React from 'react'

const Userprofile = ({name,email,bio}) => {
  const[hide,setHide]=React.useState(false);
  return (
    <div>
      <h2>{name}</h2>
      <button onClick={() => setHide(!hide)}>{hide ? 'Show' : 'Hide'} Details</button>
      {!hide && (
        <>
          <p>{email}</p>
          <p>{bio}</p>
        </>
      )}
    </div>
  )
}

export default Userprofile
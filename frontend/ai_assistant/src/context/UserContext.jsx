import React from 'react'

export const userContext= React.createContext();

const UserContext = ({children}) => {
  const serverurl = "http://localhost:3000"; // Example server URL, replace with actual
  const data={
    serverurl,
  };

  return (
    <div>
      <userContext.Provider value={data}>
        {children}
      </userContext.Provider>
        
    </div>
  )
}

export default UserContext
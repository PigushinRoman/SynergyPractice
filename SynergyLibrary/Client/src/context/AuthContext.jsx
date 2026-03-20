import { createContext, useEffect, useState } from 'react';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading,setLoader] = useState(true);

  useEffect(function(){
    fetch("http://127.0.0.1:3333/user",{
        method:"POST",
        credentials:"include"
      })
      .then(response=>response.json())
      .then(data=>
      {
        if(data.response)
        {
          setUser(null);
        }
        else{
          setUser(data)
        }
      }
      )
      .catch(()=>{
        setLoader(false)
        setUser(null)})
      .finally(()=>setLoader(false));
  },[])
  
  return (
    <AuthContext.Provider value={{ user, setUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export {AuthContext,AuthProvider}

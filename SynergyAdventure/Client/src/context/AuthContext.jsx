import { createContext, useEffect, useState } from 'react';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading,setLoader] = useState(true);

  useEffect(() => {
  const fetchData = async () => {

    try {

      const response = await fetch('http://127.0.0.1:3000/user/auth', {
        
        method: 'POST',
        credentials: 'include'
      });
  
      if (!response.ok) {

        return;
      }

      const data = await response.json();
      setUser(data);

    } 
    
    catch (error) {
      setUser(null);
    } 
    
    finally {

      setLoader(false);
    }
  };

  fetchData();
}, []);
  
  return (
    <AuthContext.Provider value={{ user, setUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export {AuthContext,AuthProvider}

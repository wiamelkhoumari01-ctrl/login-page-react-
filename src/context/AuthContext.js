import {createContext,useState,useEffect }from "react";
import {loginRequest,logoutRequest,isAuthenticated }from "../services/api";

export const AuthContext=createContext();

export function AuthProvider({children}){
  const [user,setUser]=useState(null); 
  const [loading,setLoading]=useState(true);

  // Vérifie l’auth au chargement de l’app
  useEffect(()=>{
    const checkAuth=()=>{
      const auth=isAuthenticated();
      if(auth)setUser(auth);
      setLoading(false);
    };
    checkAuth();
  }, []);

  // Fonction LOGIN
  const login=async(username, password)=>{
    setLoading(true);
    const response=await loginRequest(username,password);
    setLoading(false);
    if(response.success){
      setUser({username});
    }
    return response;
  };

  // Fonction LOGOUT
  const logout =async()=>{
    await logoutRequest();
    setUser(null);
  };

  return(
    <AuthContext.Provider value={{user,login,logout,loading}}>
      {children}
    </AuthContext.Provider>
  );
}

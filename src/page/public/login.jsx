import {useContext,useState}from "react";
import {AuthContext}from "../../context/AuthContext";
import {useNavigate}from "react-router-dom";
import "./login.css";

export default function Login(){
  const {login,loading}=useContext(AuthContext);
  const navigate=useNavigate();

  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");

  async function handleSubmit(e){
    e.preventDefault();

    if(username.length < 3){
      setError("Nom d'utilisateur trop court");
      return;
    }
    if(password.length < 3){
      setError("Mot de passe trop court");
      return;
    }

    setError("");

    const response=await login(username,password);

    if(response.success){
      navigate("/admin/dashboard");
    } else{
      setError(response.message);
    }
  }

  return(
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Connexion</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <div className="remember-container">
          <input type="checkbox" id="remember" />
          <label htmlFor="remember">Se souvenir de moi</label>
        </div>

        <button type="submit" disabled={loading}>
          {loading?"Connexion...":"Se connecter"}
        </button>
      </form>
    </div>
  );
}



import axios from 'axios';
import toast from 'react-hot-toast';/* 
   Version pour backend réel :*/
   export const loginRequest=async(username,password)=>{
     try{
       const response=await fetch("http://localhost:8000/api/login",{
         method:"POST",
         headers:{"Content-Type":"application/json"},
         body:JSON.stringify({username,password}),
       });//envoi d’une requête HTTP et les identifiants au serveur.

       const data=await response.json();//récupère la réponse token/user

       if(!response.ok){
         return {success:false,message:data.message};
       }//non reponce ca veut dire que makinch les donner fserveur donc le serveur revoi un errer on stop

       //else Sauvegarde token dans le navigateur.
       localStorage.setItem("token",data.token);
       return { success:true};

     } 
     catch(err){
       return {success:false,message:"Erreur serveur"};
     }
    };


// Version TEST(aucun backend requis)
// export const loginRequest=async(username,password)=>{
//   // SIMULATION API
//   return new Promise((resolve)=>{
//     setTimeout(()=>{
//       if(username==="admin" && password==="1234"){
//         localStorage.setItem("token","FAKE_TOKEN_12345");
//         resolve({success:true});
//       } 
//         else{
//         resolve({success:false,message:"Identifiants incorrects"});
//       }
//     },1000); // loading 1s
//   });
// };

// Deconnection
export const logoutRequest=()=>{
  localStorage.removeItem("token");
};

// Vérifier token existe si un user est connecte
export const isAuthenticated=()=>{
  const token=localStorage.getItem("token");
  if(!token) return false;
  return {username:"admin"}; // fake user
};



// Base configuration
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Create axios instance
const instance = axios.create({ 
  baseURL: API_URL 
});

// Add token to requests
instance.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Handling errors globally with toast
instance.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data?.message;

      switch (status) {
        case 401:
          // Only show toast if not a login attempt
          if (!error.config.url.includes('/login')) {
            toast.error('Session expirée. Veuillez vous reconnecter.');
          }
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
          break;
        
        case 403:
          toast.error('Accès non autorisé');
          break;
        
        case 404:
          toast.error('Ressource non trouvée');
          break;
        
        case 422:
          toast.error(message || 'Erreur de validation');
          break;
        
        case 500:
          toast.error('Erreur serveur. Veuillez réessayer.');
          break;
        
        default:
          // Don't show toast for login errors (handled in login component)
          if (!error.config.url.includes('/login')) {
            toast.error(message || 'Une erreur est survenue');
          }
      }
    } else if (error.request) {
      toast.error('Impossible de contacter le serveur.');
    }
    
    return Promise.reject(error);
  }
);

// ============== AUTH API ==============
export const auth = {
  // Public
  login: (username, password) => instance.post('/auth/login', { username, password }),
  register: (userData) => instance.post('/auth/register', userData),
  
  // Protected
  logout: () => instance.post('/auth/logout'),
  getUser: () => instance.get('/user'),
};

// ============== USERS API (Admin only) ==============
export const users = {
  createAdmin: (userData) => instance.post('/users/create-admin', userData),
  getAll: () => instance.get('/users'),
  getById: (id) => instance.get(`/users/${id}`),
  update: (id, data) => instance.put(`/users/${id}`, data),
  delete: (id) => instance.delete(`/users/${id}`),
};

// ============== CATEGORIES API ==============
export const categories = {
  // Public
  getAll: () => instance.get('/categories'),
  getById: (id) => instance.get(`/categories/${id}`),
  
  // Protected
  create: (data) => instance.post('/categories', data),
  update: (id, data) => instance.put(`/categories/${id}`, data),
  delete: (id) => instance.delete(`/categories/${id}`),
};

// ============== EVENTS/ACTIVITES API ==============
export const events = {
  // Public
  getAll: (params) => instance.get('/activites', { params }),
  getById: (id) => instance.get(`/activites/${id}`),
  search: (query) => instance.get('/activites/search', { params: { q: query } }),
  
  // Protected
  getHistory: () => instance.get('/activites/histoire'),
  create: (formData) => instance.post('/activites', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, data) => instance.put(`/activites/${id}`, data),
  delete: (id) => instance.delete(`/activites/${id}`),
};

// Images
export const images = {
  add: (activiteId, formData) => instance.post(`/activites/${activiteId}/images`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (imageId) => instance.delete(`/activites/images/${imageId}`),
  setPrimary: (imageId) => instance.put(`/activites/images/${imageId}/set-primary`),
};

export default instance;
import {useEffect,useState} from "react";
import {events} from "../../services/api";
import {useNavigate} from "react-router-dom";
import toast from "react-hot-toast";
import "./styleadmin.css";

export default function ManageEvents() {
  const [eventsList,setEventsList]=useState([]);
  const [loading, setLoading]=useState(true);
  const [search,setSearch]=useState("");
  const [eventToDelete,setEventToDelete]=useState(null);

  const navigate=useNavigate();

  // FETCH EVENTS
  const fetchEvents=async()=>{
    try{
      setLoading(true);
      const response=await events.getAll();
      setEventsList(response.data);
    } 
    catch(error){
      toast.error("Erreur lors du chargement des événements");
    } 
    finally{
      setLoading(false);
    }
  };

  // Charger les événements au montage
  useEffect(()=>{
    fetchEvents();
  },[]);

  // DELETE EVENT
  const confirmDelete=async()=>{
    if (!eventToDelete) return;

    try{
      await events.delete(eventToDelete.id);
      toast.success("Événement supprimé avec succès");

      // Met à jour l'UI sans recharger la page
      setEventsList(prev=>
        prev.filter(event=>event.id!==eventToDelete.id)
      );
    } 
    catch(error){
      toast.error("Erreur lors de la suppression");
    } 
    finally{
      setEventToDelete(null);
    }
  };

  // FILTER EVENTS (SEARCH)
  const filteredEvents=eventsList.filter(event=>
    event.titre.toLowerCase().includes(search.toLowerCase())
  );

  // RENDER
  if(loading){
    return <p>Chargement des événements...</p>;
  }

  if(!eventsList.length){
    return <div className="empty-state" >Aucun événement disponible.</div>;
  }

  return(
    <div className="container mt-5">
      <h1>Gestion des événements</h1>

      {/* SEARCH */}
      <input
        type="text" className="form-control search-input mb-4"
        placeholder="Rechercher un événement..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      {/* EVENTS TABLE */}
      <div className="card green-card">
      <table className="table mb-0" >
        <thead>
          <tr>
            <th>Image</th>
            <th>Titre</th>
            <th>Catégorie</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEvents.map(event=>(
            <tr key={event.id}>
              <td>
                {event.image_principale &&(
                  <img
                    src={event.image_principale}
                    alt={event.titre}
                     className="event-thumb"
                  />
                )}
              </td>

              <td>{event.titre}</td>
              <td>{event.categorie?.nom || "—"}</td>
              <td>{event.date}</td>

              <td>
                <button className="btn btn-green me-2" onClick={()=>navigate(`/admin/events/edit/${event.id}`)}>
                  Modifier
                </button>

                <button  className="btn btn-outline-green" onClick={()=>setEventToDelete(event)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      {/* DELETE CONFIRMATION */}
      {eventToDelete &&(
        <div>
          <p>
            Confirmer la suppression de :
            <strong> {eventToDelete.titre}</strong> ?
          </p>

          <button onClick={confirmDelete}>Oui, supprimer</button>
          <button onClick={()=>setEventToDelete(null)}>Annuler</button>
        </div>
      )}
    </div>
  );
}



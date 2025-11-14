import { useSelector, useDispatch } from "react-redux";
import { ajouter, modifier, supprimer } from './Config/action';
function App() {
  const employes = useSelector((state) => state.employes);
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(ajouter({ nom: "Ali", poste: "Dev", salaire: 8000 }));
  };

  const handleEdit = (id) => {
    dispatch(modifier(id, { salaire: 9500 }));
  };

  const handleDelete = (id) => {
    dispatch(supprimer(id));
  };

  return (
    <div className="App">
      <h2>Liste des employés</h2>
      <button onClick={handleAdd}>Ajouter</button>
      <ul>
        {employes.map((emp) => (
          <li key={emp.id}>
            {emp.nom} - {emp.poste} - {emp.salaire}dh
            <button onClick={() => handleEdit(emp.id)}> Modifier</button>
            <button onClick={() => handleDelete(emp.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

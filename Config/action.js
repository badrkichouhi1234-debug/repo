// Actions simples (اختيارية)
export const Incrementer = () => ({ type: "Incrementer" });
export const Decrementer = () => ({ type: "Decrementer" });
export const Reset = () => ({ type: "Reset" });

// Ajouter un employé
export const ajouter = (employe) => {
  return {
    type: "ajouter",
    payload: employe, // { nom, poste, salaire }
  };
};

// Modifier un employé
export const modifier = (id, data) => {
  return {
    type: "modifier",
    payload: { id, data }, // id الموظف والمعلومات الجديدة
  };
};

// Supprimer un employé
export const supprimer = (id) => {
  return {
    type: "supprimer",
    payload: id, // رقم الموظف اللي بغينا نحيدوه
  };
};

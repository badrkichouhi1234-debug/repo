const initialState = {
  employes: [],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "ajouter":
      return {
        ...state,
        employes: [
          ...state.employes,
          { id: Date.now(), ...action.payload },
        ],
      };

    case "modifier":
      return {
        ...state,
        employes: state.employes.map((emp) =>
          emp.id === action.payload.id ? { ...emp, ...action.payload.data } : emp
        ),
      };

    case "supprimer":
      return {
        ...state,
        employes: state.employes.filter((emp) => emp.id !== action.payload),
      };

    default:
      return state;
  }
};

export default reducer;

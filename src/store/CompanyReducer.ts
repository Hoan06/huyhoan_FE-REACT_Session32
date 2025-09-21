const initCompany: string = "Rikkei Academy";

type Action = { type: "CHANGE_COMPANY"; payload: string };

function companyReducer(state = initCompany, action: Action): string {
  switch (action.type) {
    case "CHANGE_COMPANY":
      return action.payload;
    default:
      return state;
  }
}

export default companyReducer;

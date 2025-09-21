const initNumbers: number[] = [];

type Action = { type: "ADD_RANDOM"; payload: number };

function randomReducer(state = initNumbers, action: Action): number[] {
  switch (action.type) {
    case "ADD_RANDOM":
      return [...state, action.payload];
    default:
      return state;
  }
}

export default randomReducer;

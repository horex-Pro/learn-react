import { useReducer, useState } from "react";
import "./App.css";

const initiaState = 0;

function reducerFunction(state, action) {
  switch (action.type) {
    case "increment":
      return state + action.payload;

    case "decrement":
      return state + action.payload;

    case "reset":
      return initiaState;

    default:
      break;
  }
}

function App() {
  // const [count, setCount] = useState(initiaState);
  const [state, dispatch] = useReducer(reducerFunction, initiaState);
  return (
    <div>
      <h1>hello react</h1>
      <h2>{state}</h2>
      <button onClick={() => dispatch({ type: "increment", payload: 1 })}>
        +
      </button>
      <button onClick={() => dispatch({ type: "increment", payload: 10 })}>
        +10
      </button>
      <button onClick={() => dispatch({ type: "increment", payload: 100 })}>
        +100
      </button>
      <button onClick={() => dispatch({ type: "decrement", payload: -1 })}>
        -
      </button>
      <button onClick={() => dispatch({ type: "decrement", payload: -10 })}>
        -10
      </button>
      <button onClick={() => dispatch({ type: "decrement", payload: -100 })}>
        -100
      </button>
      <button onClick={() => dispatch({ type: "reset" })}>reset</button>
    </div>
  );
}

export default App;

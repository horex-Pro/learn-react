import { useEffect, useReducer, useState } from "react";
import "./App.css";

// const initiaState = 0;

// function reducerFunction(state, action) {
//   switch (action.type) {
//     case "increment":
//       return state + action.payload;

//     case "decrement":
//       return state + action.payload;

//     case "reset":
//       return initiaState;

//     default:
//       break;
//   }
// }

const initialState = { loading: false, data: null, errors: false };

function commentsReducer(state, action) {
  switch (action.type) {
    case "loading":
      return { loading: true, data: null, errors: false };
    case "succefull":
      return { loading: false, data: action.payload, errors: false };

    case "failed":
      return { loading: false, data: null, errors: action.payload };

    default:
      return "invalid type";
  }
}

function App() {
  // const [count, setCount] = useState(initiaState);
  // const [state, dispatch] = useReducer(reducerFunction, initiaState);

  const [comments, dispatch] = useReducer(commentsReducer, initialState);

  console.log(comments);

  useEffect(() => {
    async function getComments() {
      try {
        dispatch({ type: "loading" });
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/comments",
        );

        const data = await response.json();
        dispatch({ type: "succefull", payload: data });
      } catch (error) {
        dispatch({ type: "failed", payload: error });
      }
    }

    getComments();
  }, []);

  if (comments.loading) return <p>loading comments...</p>;
  if (comments.data)
    return (
      <div>
        {comments.data.map((comment) => (
          <p>{comment.body}</p>
        ))}
      </div>
    );

  if (comments.errors) return <p>{comments.errors.message}</p>;
}

export default App;

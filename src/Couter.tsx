import { useState } from "react";

const Couter = () => {
  const [counter, setCounter] = useState(0);
  let count = 0;
  return (
    <div>
      <h1>{counter}</h1>
      <h2>{count}</h2>
      <button onClick={() => setCounter(counter + 1)}>+1</button>
      <button onClick={() => setCounter(counter > 0 ? counter - 1 : counter)}>
        -1
      </button>
      <button onClick={() => setCounter(0)}>reset</button>
      <button
        onClick={() => {
          setCounter(counter + 1);

          setCounter((prev) => prev + 1);
          setCounter((prev) => prev + 1);
        }}
      >
        +3
      </button>

      <button
        onClick={() => {
          count += 1;
          console.log(count);
        }}
      >
        count +1
      </button>
    </div>
  );
};

export default Couter;

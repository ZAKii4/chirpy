import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  function addThree() {
    // Setter fonctionnel : chaque appel part du résultat du précédent
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  return <button type="button" onClick={addThree}>+3 ({count})</button>;
}

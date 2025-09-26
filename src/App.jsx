import Counter from "./components/Counter.jsx";
import Toggle from "./components/Toggle.jsx";
import Timer from "./components/Timer.jsx";
import Users from "./components/Api.jsx";

import React from "react";
function App() {

  return (
    <>
      <h1>My Counter App</h1>
      <Counter />
      <Toggle />
      <Timer></Timer>
      <Users />
    </>
  )
}

export default App

/* import React from "react"; */
import Greeting from "./component/Greeting";
import Counter from "./component/Counter";

const App: React.FC = () => {
  return (
    <div>
      {/* Render Greeting component */}
      <Greeting name="John" />

      {/* Render Counter component */}
      <Counter />
    </div>
  );
};

export default App;

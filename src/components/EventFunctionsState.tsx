import React, { useState } from "react";

function EventFunctionsState() {
  const [name, setName] = useState("Kshitij");
  //   const sayHello = (name) => {
  //     alert(`Hello ${name}`);
  //   };
  return (
    <div>
      <h2>Event Functions & State</h2>
      <h2>My name is : {name}</h2>
      <button onClick={() => setName("Kshitij Mandave")}>Click Me</button>
    </div>
  );
}

export default EventFunctionsState;

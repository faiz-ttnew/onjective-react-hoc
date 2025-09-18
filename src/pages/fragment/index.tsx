import React from "react";

const items = ["Apple", "Banana", "Cherry"];
function Fragment() {
   return (
      <>
          <h1>Fragment</h1>
          <br />
          <hr />
         {items.map((item, index) => (
            <React.Fragment key={index}>
               <h3>{item}</h3>
               <p>Delicious fruit!</p>
            </React.Fragment>
         ))}
      </>
   );
};

export default Fragment
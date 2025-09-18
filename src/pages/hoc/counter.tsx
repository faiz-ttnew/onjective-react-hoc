import { useState } from 'react'

const Counter = () => {
   const [count, setCount] = useState<number>(0);

   return (
      <>
         <h2>Count: {count}</h2>
         <br />
         <button onClick={() => setCount(prev => (prev + 1))}
            style={{ padding: '8px', cursor: 'pointer' }}>Update</button>
      </>
   )
}

export default Counter
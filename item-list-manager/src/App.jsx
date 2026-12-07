import { useState } from 'react'
import './App.css'

function App() {
    const [items, setItems] = useState([]);
    items.push("Apple", "Banana");
    
  return (
    <>
      <h2>Hello</h2>
      {items.map((item) => item)}
    </>
  )
}

export default App

import { useState } from 'react'
import './App.css'

function App() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const handleAddItem = () => {
    if (input.trim().length === 0)
      return;
    setItems((prev) => [...prev, input]);
    setInput("");
  }

  return (
    <>
      <div className="App">
        <h3>Item List</h3>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter item"
        />
        <button onClick={handleAddItem} >
          Add Item
        </button>
        <ul>
          {items.map((item, index) => (
            <li key={index} >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App

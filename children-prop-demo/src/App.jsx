import Button from "./components/Button"

function App() {
  return (
    <>
      <h3>This is the demo of children prop in react</h3>
      <Button textColor={"blue"}><span>⬅️</span>Previous</Button>
      <Button textColor={"blue"}>Next<span>➡️</span></Button>
    </>
  )
}

export default App

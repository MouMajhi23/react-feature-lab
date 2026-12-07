import './App.css'

function App() {
  const date = new Date();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  return (
    <>
      <h1>App Component: Analog Clock</h1>
      <p>Hours: {hours}</p>
      <p>Minutes: {minutes}</p>
      <p>Seconds: {seconds}</p>
    </>
  )
}

export default App

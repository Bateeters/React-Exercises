import './css/App.css';
import Name from './components/Name'
import Button from './components/Button'
import Greeting from './components/Greeting'
import Home from './pages/Home'
import Profile from './pages/Profile';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';

function App() {
  const name = ""
  const btn2 = "Button #2"

  return (
    <div>
      <Name user="one cool dude"></Name>
      <Button btnText="Button #1"></Button>
      <Button btnText={btn2}></Button>
      <Greeting display={{greeting: `Hello there ${name}.`, additional: "Nice weather today, isn't it?"}} />

      <hr /> {/* ================ Conditional Rendering ================= */}
      <h1>Conditional Rendering section</h1>
      {name === "" ? ( // if statement checking to see if name is empty or not
        <Greeting display = {{greeting: "What is your name?"}}/>
      ):(
        <Greeting display = {{greeting:`Hello there ${name}.`, additional: "It's nice to meet you! Nice weather today, isn't it?"}}/>
      )}

      <hr /> {/* ================ using .map() ================= */}
      <h1>Using .map() and search with state</h1>
      <Home />
      <hr /> {/* ====================== Page Routing =============== */}
      <h1>Page Routing Section</h1>
      <div>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/profile" element={<Profile/>}/>
        </Routes>
      </div>
    </div>
  )
}

export default App

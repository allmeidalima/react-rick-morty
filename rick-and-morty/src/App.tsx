import './App.css'
import { Route, Routes } from 'react-router'
import Home from './pages/home'
import CharacterDetails from './components/character/characterCompenent'
// import NotFound from './pages/notfound'

function App() {

  return (
    <>
      <Routes>
          <Route index element={<Home/>}/>
          <Route path="/character/:name/:id" element={<CharacterDetails />} />
      </Routes>
    </>
  )
}

export default App

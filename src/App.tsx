import { Outlet } from "react-router-dom"

import Header from './components/layout/Header'

import './styles/style.scss'

function App() {


  return (
    <>
      <Header />
      <div id="container">
        <Outlet />
      </div>
    </>
  )
}

export default App

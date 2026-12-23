import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Discover from './pages/Discover.jsx'
import ReportItem from './pages/ReportItem.jsx'
import ItemDetails from './pages/ItemDetails.jsx'
import MyReports from './pages/MyReports.jsx'
import Profile from './pages/Profile.jsx'
//import { Link } from 'react-router-dom'
//import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HashRouter, Routes, Route, Link } from 'react-router-dom'


//function Home() {
//  return <h1>TraceIt Home</h1>
//}

function App() {
  return (
    <HashRouter>
    <nav>
  <Link to="/">Home</Link>{' | '}
  <Link to="/discover">Discover</Link>{' | '}
  <Link to="/report">Report an item</Link>{' | '}
  <Link to="/my-reports">My Reports</Link>{' | '}
  <Link to="/profile">Profile</Link>{' | '}
  <Link to="/login">Login</Link>{' | '}
  <Link to="/register">Register</Link>
</nav>
      <Routes>      
        <Route path="/report" element={<ReportItem />} />
       <Route path="/my-reports" element={<MyReports />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/items/:id" element={<ItemDetails />} />
      </Routes>
    </HashRouter>
  )
}

export default App

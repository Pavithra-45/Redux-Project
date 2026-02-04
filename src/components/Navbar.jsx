import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

function Navbar() {
  const allUsers = useSelector((state)=>state.app.users)
  return (
    <div>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <div className="container-fluid">
    <h3 className="navbar-brand">RTK</h3>

    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link to="/" className="nav-link active" aria-current="page" >Create Post</Link>
        </li>
        
        <li className="nav-item">
          <Link to="/read" className="nav-link active" aria-current="page">Personal Info ({allUsers.length})
          </Link>
        </li>
        
       
        
      </ul>
      <form className="d-flex mx-auto w-50" >
        <input className="form-control me-2"  type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar

const Navbar = ({setcategory}) => {
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-light navbar navbar-dark bg-dark">
  <div className="container-fluid">
    <a className="navbar-brand" href="#"><span className="badge bg-light text-dark fs-4">NewsMag</span></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0 cursor-ponter">
        <li className="nav-item">
          <div className="nav-link" onClick={()=>setcategory("technology")} >Technology</div>
        </li>
         <li className="nav-item">
          <div className="nav-link" onClick={()=>setcategory("business")} >Business</div>
        </li>
         <li className="nav-item">
          <div className="nav-link" onClick={()=>setcategory("health")} >Health</div>
        </li>
         <li className="nav-item">
          <div className="nav-link" onClick={()=>setcategory("sports")} >Sports</div>
        </li>
         <li className="nav-item">
          <div className="nav-link" onClick={()=>setcategory("entertainment")} >Entertaiment</div>
        </li>

      </ul>
    </div>
  </div>
</nav>
    </>
  )
}

export default Navbar
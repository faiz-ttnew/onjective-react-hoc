import { Link, Outlet } from 'react-router-dom';
import './style.css'

const Header = () => {
   return (
      <>
         <header className="header">
            <div className="logo">
               <Link to="/">Objective</Link>
            </div>
            <nav className="nav">
               <ul className="nav-list">
                  <li className="nav-item">
                     <Link to="/" className="nav-link">Fragment</Link>
                  </li>
                  <li className="nav-item">
                     <Link to="/hoc" className="nav-link">Higher Order Component</Link>
                  </li>
               </ul>
            </nav>
         </header>
         <main style={{ padding: "1rem" }}>
            <Outlet />
         </main>
      </>
   );
};

export default Header;
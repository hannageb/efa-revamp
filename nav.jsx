import './nav.css';
import {NavLink} from "react-router-dom";

/* reference for navigation bar: 
* https://www.youtube.com/watch?v=PwWHL3RyQgk&ab_channel=Skillthrive
*/

function Navigation() {
  return (
    <header>
      <nav>
        <div className="nav-left">
        <NavLink to="/"><img src="efa-logo.svg" alt="icon" className="icon"></img></NavLink>
        <ul className="nav_links">
          <li><NavLink to="/squad" style={({isActive}) => (
            isActive ? {fontDecoration: 'underline',} :{})}>Squad</NavLink></li>
          <li><NavLink to="fixtures" style={({isActive}) => (
            isActive ? {fontDecoration: 'underline',}:{})}>Fixtures</NavLink></li>
          <li><NavLink to="legacy" style={({isActive}) => (
            isActive ? {fontDecoration: 'underline',} : {})}>Legacy</NavLink></li>
          </ul>
        </div>
          <p style={{color: 'whitesmoke', fontWeight: '400px'}}>EGYPTIAN FOOTBALL ASSOCIATION</p>
        <div className="nav-right">
          <ul className="nav_links">
          <li><NavLink to="clubs" style={({isActive}) => (
            isActive ? {fontDecoration: 'underline',} : {})}>Clubs</NavLink></li>
          <li><NavLink to="news" style={({isActive}) => (
            isActive ? {fontDecoration: 'underline',} : {})}>News</NavLink></li>
          <li><NavLink to="gallery" style={({isActive}) => (
          isActive ? {fontDecoration: 'underline',} : {})}>Gallery</NavLink></li>
        </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navigation;

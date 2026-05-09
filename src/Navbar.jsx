import {Link,NavLink} from 'react-router-dom'

function Navbar() {
    return (
        <header className= "header">             
            <nav className= "nav-items">                
                <img className= "image-logo" src='/lotus.jpg' alt= "Comp logo" /> 
                <Link to="/">Home</Link> | {"  "}        
                <Link to="/Order">Order</Link> | {"  "}
                <NavLink to ="/Contact">Contact</NavLink>  
            </nav>
        </header>    
    )
}
export default Navbar; 

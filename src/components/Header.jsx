import {Link} from 'react-router-dom'
import './Header.css'
export const Header = ({cart}) => {
  return (
    <div className="navbar">
        <div className="logo">food card</div>
        <ul>
            <li>
                <Link to={"/"} >home</Link>
            </li>
             <li>
                <Link to={"/card"} className="countcard"><span>{cart.length}</span> view card</Link>
            </li>
        </ul>
    </div>
  )
}
export default Header;
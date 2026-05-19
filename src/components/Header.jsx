import { NavLink } from "react-router";
import Search from "./Search";

const Header = () => {
  

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        
        <img width="80px" className="p-2" src="https://tse3.mm.bing.net/th/id/OIP.9d7jVfTyC98GnJW3eH8VJQHaHa?pid=Api&P=0&h=180" alt=""></img>
        
        
        {/* Navigation */}
        <nav>
          <ul className="flex gap-4 items-center">
            <li>
              <NavLink to="/" className={({isActive})=>isActive?"text-white bg-blue-600 px-4 py-2 rounded-md":""}>
                Home
              </NavLink>
            </li>
            <NavLink to="/contacts" className={({isActive})=>isActive?"text-white bg-blue-600 px-4 py-2 rounded-md":""}>
                Contacts
              </NavLink>
            <li>
              <NavLink to="/products" className={({isActive})=>isActive?"text-white bg-blue-600 px-4 py-2 rounded-md":""}>
                Products
              </NavLink>
              
            <li>
              
            </li>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
};

export default Header;
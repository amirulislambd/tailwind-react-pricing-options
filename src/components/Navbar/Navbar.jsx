import React from "react";
import Link from "./Link";

const navData = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "All Meals", path: "/meals" },
  { id: 3, name: "Categories", path: "/categories" },
  { id: 4, name: "Favorites", path: "/favorites" },
  { id: 5, name: "About Us", path: "/about" },
];

const Navbar = () => {
  return (
    <div>
      <ul className='flex gap-2 justify-center'>
        {navData.map((route) => (
          <Link key={route.id} route={route}></Link>
        ))}
      </ul>

      {/* <ul className="flex gap-2">
        {navData.map((rout) => (
          <li>
            <a href={rout.path}>{rout.name}</a>
            
          </li>
        ))}
      </ul> */}
    </div>
  );
};

export default Navbar;

import React from 'react'
import logo from "../img/logo-mcc.svg";
import { Link, useLocation } from 'react-router-dom';
const Navbar = ({ navigationItems }) => {
    const location = useLocation();

  return (
    <div className="fixed top-0 left-0 w-full h-20 bg-white/10 backdrop-blur-md z-50 flex items-center justify-center px-4 md:px-8 py-2">
            <div className="flex h-full w-[75%] items-center justify-between gap-4">
                <Link to="/portfolio" className="h-full flex items-center" viewTransition>
                    <h1 className="text-white text-2xl font-bold">Marcos Casas</h1>
                </Link>
                <div className="flex gap-8 ml-8">
                    {navigationItems.map(({ path, label }) => (
                        <Link
                            key={path}
                            to={path}
                            className={`${location.pathname === path ? 'text-[#08fdd8]' : 'text-white'} hover:text-[#08fdd8] transition-colors font-medium tracking-wider uppercase text-xs`}
                            viewTransition
                        >
                            {label}
                        </Link>
                    ))}
                </div>
            </div>
    </div>
  )
}

export default Navbar
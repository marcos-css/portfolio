
import Home from './components/pages/Home';
import Contact from './components/pages/Contact';
import { Navigate, Outlet } from 'react-router-dom';
import Context from './context/Context';
import Portfolio from './components/pages/Portfolio';
import Experience from './components/pages/Experience';
import EffectsToggle from './components/EffectsToggle';
import Menu from './components/Menu';
import Navbar from './components/Navbar';

export function AppLayout() {
  const navigationItems = routes[0].children.filter(
    ({ label }) => Boolean(label)
  );

  return (
    <div className="App">
      <Context>
        <div className="hidden md:block">
          <Navbar navigationItems={navigationItems} />
        </div>
        <div className="md:hidden">
          <Menu navigationItems={navigationItems} />
        </div>
        <Outlet />
        <EffectsToggle />
      </Context>
    </div>
  );
}

export const routes = [
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <Navigate to="/portfolio" replace /> },
      { path: "/portfolio", label: "About me", element: <Home /> },
      { path: "/portfolio/projects", label: "Portfolio", element: <Portfolio /> },
      { path: "/portfolio/experience", label: "Experience", element: <Experience /> },
      { path: "/portfolio/contact", label: "Contact", element: <Contact /> },
    ],
  },
];

export default AppLayout;

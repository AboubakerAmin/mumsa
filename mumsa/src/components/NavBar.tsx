import { Link } from "react-router-dom";
import logo from "../assets/images/Picture1.png"

export default function NavBar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        
        <div className="flex items-center">
    
          <Link to="/" className="text-xl font-semibold tracking-tight text-slate-900">
           <img src={logo} alt="MUMSA logo" className="h-10 w-auto object-contain" />
          </Link>
        </div>

        <ul className="flex items-center gap-8 text-sm font-medium text-slate-600">
          
          <li><Link to="/" className="hover:text-slate-900">Home</Link></li>
          <li><Link to="/profile" className="hover:text-slate-900">Profile</Link></li>
          <li><Link to="/announcements" className="hover:text-slate-900">Announcements</Link></li>
          <li><Link to="/about" className="hover:text-slate-900">About</Link></li>
        </ul>

        <div className="flex items-center">
          
          <Link to="/login" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
            Go to portal
          </Link>
        </div>
        
      </div>
    </nav>
  );
}
import { Link } from "react-router-dom";
import logo from '../assets/images/Picture1.png';


export default function LoginPage() {
  return (
   
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      
      <Link to="/" className=" bg-blue-500 rounded p-2">Back</Link>
      <div className="w-full max-w-md space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        
        
        <div className="flex flex-col items-center text-center">
          
          <img src={logo} alt="MUMSA logo" className="h-16 w-auto mb-4 object-contain" />
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Portal Sign In
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Access your student dashboard
          </p>
        </div>

        
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              University Email
            </label>
            <input 
              type="email" 
              required
              placeholder="regnumber@mzuni.ac.mw" 
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Password
            </label>
            <input 
              type="password" 
              required
              placeholder="••••••••" 
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
            />
          </div>

          
          <div className="flex items-center justify-between text-sm pt-1">
            <label className="flex items-center text-slate-600">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
              <span className="ml-2 text-xs font-medium">Remember me</span>
            </label>
            <Link to="/forgot-password" className="text-xs font-semibold text-blue-600 hover:text-blue-500 transition-colors">
              Forgot Password?
            </Link>
          </div>

          
          <button 
            type="submit"
            className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 mt-2"
          >
            Log in
          </button>
        </form>

        
        <div className="text-center text-xs text-slate-500 border-t border-slate-100 pt-5 mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
            Register here
          </Link>
        </div>
        
      </div>
    </div>
  );
}
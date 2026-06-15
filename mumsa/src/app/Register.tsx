import { Link } from "react-router-dom";
import logo from '../assets/images/Picture1.png';

export default function RegisterPage() {
  return (
    
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      
      <Link to="/" className=" bg-blue-500 rounded p-2">Back</Link> 
      
      <div className="w-full max-w-lg space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        
        
        <div className="flex flex-col items-center text-center">
          <img src={logo} alt="MUMSA logo" className="h-16 w-auto mb-4 object-contain" />
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Create your account
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Join the Mzuzu University Muslim Students Association portal
          </p>
        </div>

        
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Full Name
              </label>
              <input 
                type="text" 
                required
                placeholder="e.g., Ahmad Phiri" 
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
              />
            </div>

            <div>
 
  <label htmlFor="levelOfStudy" className="block text-sm font-medium text-slate-700 mb-1.5">
    Level Of Study
  </label>
  
  
  <select 
    name="levelOfStudy" 
    id="levelOfStudy"
    defaultValue=""
    required
    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all cursor-pointer"
  >
    
    <option value="" disabled hidden>Select your year of study</option>
    <option value="1">Year 1</option>
    <option value="2">Year 2</option>
    <option value="3">Year 3</option>
    <option value="4">Year 4</option>
    <option value="5">Year 5 (Engineering / Specialized programs)</option>
  </select>
</div>
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              University Email
            </label>
            <input 
              type="email" 
              required
              placeholder="name@mzuni.ac.mw" 
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
            />
          </div>

          {/* Password Input */}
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

          {/* Confirm Password Input */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Confirm Password
            </label>
            <input 
              type="password" 
              required
              placeholder="••••••••" 
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
            />
          </div>

          {/* Terms & Conditions Checkbox */}
          <div className="flex items-start text-sm pt-1">
            <input 
              type="checkbox" 
              required
              className="h-4 w-4 mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500" 
            />
            <span className="ml-2 text-xs text-slate-600 leading-normal">
              I agree to abide by the MUMSA constitution and campus community guidelines.
            </span>
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 mt-4"
          >
            Create Account
          </button>
        </form>


        <div className="text-center text-xs text-slate-500 border-t border-slate-100 pt-5 mt-4">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
            Log in here
          </Link>
        </div>
        
      </div>
    </div>
  );
}
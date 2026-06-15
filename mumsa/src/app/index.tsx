import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import HeroSection from "../components/HeroSection";
import Login from "./Login";
import RegisterPage from "./Register";
import Dashboard from "./Dashboard";
import ExecutiveDashboard from "./Executive";

const ProfilePage = () => <div className="p-20 text-center text-xl font-semibold text-slate-700">👤 Profile Dashboard coming soon.</div>;
const AnnouncementsPage = () => <div className="p-20 text-center text-xl font-semibold text-slate-700">📢 Latest MUMSA Announcements coming soon.</div>;
const AboutPage = () => <div className="p-20 text-center text-xl font-semibold text-slate-700">ℹ️ About Mzuzu University MSA coming soon.</div>;

// This layout now ONLY applies to public/app browsing pages
function AppLayout() {
  return (
    <div className="min-h-screen w-full bg-slate-50 flex flex-col">
      <NavBar />
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  );
}

const router = createBrowserRouter([
  {
    
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <HeroSection />,
      },
      {
        path: "/profile",
        element: <ProfilePage />,
      },
      {
        path: "/announcements",
        element: <AnnouncementsPage />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
    ],
  },
  

  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <RegisterPage />
  },{
    path:"/dashboard",
    element:<Dashboard/>
  },
  {
    path:"/executive",
    element:<ExecutiveDashboard/>
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
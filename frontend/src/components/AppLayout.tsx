
import { NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { LayoutDashboard, Tag, ChartColumn, ReceiptTextIcon, LogOutIcon } from "lucide-react"
import { useAuth } from "../contexts/AuthContext";

const linkBase = 'flex items-center gap-3 px-4 py-3 rounded-xl';
const linkActive = 'bg-white text-[#073E34] font-bold focus:outline-green';
const linkInactive = 'text-[#FAFAFA] hover:bg-[#38645c]';

const pageNames: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/categories': 'Categorias',
    '/transactions': 'Transações'
};

function getInitials(name: string): string {
   return name.split(' ').map((primeira)=> primeira.charAt(0)).slice(0,2).join('').toUpperCase()
}

export function AppLayout() {
    const {user, logout} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
  
    const pagina = pageNames[location.pathname]

  function handleLogout() {
    logout()
    navigate("/login")
  }

  return (
    <div className="flex min-h-screen bg-gray-200">
    
      <aside className="w-65 bg-[#073E34] text-white flex flex-col p-4">

        <div className="flex gap-6 p-8 -ml-5.5">
            <div className="bg-white p-2 rounded-xl">
                <ChartColumn color="#073E34"/>
            </div>
            <h1 className="text-xl font-bold mt-1.5">FinTrack</h1>
        </div>

        <nav className="flex flex-col gap-2 mt-4">
          <NavLink to="/dashboard" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>
            <LayoutDashboard className="shrink-0" size={20}/>
            <span className="text-md">Dashboard</span>
          </NavLink>
          <NavLink to="/transactions" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>
            <ReceiptTextIcon className="shrink-0" size={20}/>
            <span className="text-md">Transações</span>
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}>
            <Tag className="shrink-0" size={20}/>
            <span className="text-md">Categorias</span>
          </NavLink>
        </nav>

        <div className="mt-auto p-2 -ml-2">
          <button onClick={handleLogout} className={`${linkBase} w-full`}>
            <LogOutIcon size={20}/>
            <span>Sair</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex-col">

        <header className="flex place-content-between bg-white p-8 border-[#E2E8F0] border-b">

          <p className="text-[#90A1B9] text-md items-center flex">
            FinTrack / <span className="text-gray-600 font-bold">{pagina}</span>
          </p>

          <div className="flex gap-2 items-center">
            <div className="text-right">
                <p className="text-gray-600 font-bold">{user?.name}</p>
                <p className="text-[#90A1B9] text-sm">{user?.email}</p>
            </div>
            <div className="bg-[#073E34] p-4 rounded-full items-center text-white">
              {getInitials(user?.name ?? '')}
            </div>
          </div>
        </header>

        <main className="w-fit  mt-8 ml-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
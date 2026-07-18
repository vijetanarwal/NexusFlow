import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />
      <main className="flex-1 px-8 py-6 max-w-6xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  );
}
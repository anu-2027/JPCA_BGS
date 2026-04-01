import { Outlet } from "react-router-dom";
import AppSidebar from "./Sidebar";
import SecurityStatusBar from "./SecurityStatusBar";

const AppLayout = () => {
  return (
    <div className="min-h-screen cyber-grid">
      <AppSidebar />
      <main className="pl-16 lg:pl-56">
        <div className="px-4 py-4 lg:px-8">
          <SecurityStatusBar />
          <div className="mt-6">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AppLayout;

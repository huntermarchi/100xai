import { Outlet } from "react-router";
import { Navigation } from "./Navigation";
import { Toaster } from "./ui/sonner";

export function Root() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <Outlet />
      <Toaster theme="dark" />
    </div>
  );
}
import { Outlet } from 'react-router-dom';
import { Header } from './header';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_15%,oklch(from_var(--primary)_l_c_h/0.12),transparent_34%),radial-gradient(circle_at_80%_0%,oklch(0.75_0.18_225/0.12),transparent_28%)]" />
      <div className="flex min-h-screen flex-1 flex-col">
        <Header />
        <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-6 md:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

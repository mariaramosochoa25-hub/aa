import Sidebar from './Sidebar';

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:ml-60 min-h-screen p-4 md:p-6 pt-16 lg:pt-6">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;

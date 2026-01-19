import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import logo from "@/assets/logo_bonistar.png";

const Index = () => {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-bonistar-blue via-bonistar-blue-dark to-bonistar-blue-darker">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <img src={logo} alt="Bonistar" className="h-12 w-auto" />
        <Button
          variant="ghost"
          onClick={signOut}
          className="text-white hover:bg-white/10"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </Button>
      </header>

      {/* Main content */}
      <main className="flex flex-col items-center justify-center px-6 pt-20">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-12 text-center max-w-lg">
          <h1 className="text-3xl font-bold text-white mb-4">
            Bem-vindo à Bonistar!
          </h1>
          <p className="text-white/70 mb-6">
            Você está logado como <span className="text-bonistar-gold font-medium">{user?.email}</span>
          </p>
          <p className="text-white/50 text-sm">
            Comece a construir seu aplicativo a partir daqui.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Index;

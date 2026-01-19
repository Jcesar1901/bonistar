import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import logo from "@/assets/logo_bonistar3.png";

const Auth = () => {
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Função para formatar CPF enquanto digita
  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 11) {
      return numbers
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }
    return cpf;
  };

  // Função para validar CPF
  const validateCPF = (cpf: string): boolean => {
    const numbers = cpf.replace(/\D/g, "");
    
    if (numbers.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(numbers)) return false;
    
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(numbers.charAt(i)) * (10 - i);
    }
    let remainder = 11 - (sum % 11);
    let digit1 = remainder >= 10 ? 0 : remainder;
    
    if (digit1 !== parseInt(numbers.charAt(9))) return false;
    
    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(numbers.charAt(i)) * (11 - i);
    }
    remainder = 11 - (sum % 11);
    let digit2 = remainder >= 10 ? 0 : remainder;
    
    return digit2 === parseInt(numbers.charAt(10));
  };

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setCpf(formatted);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cpf || !password) {
      toast({
        variant: "destructive",
        title: "Campos obrigatórios",
        description: "Por favor, preencha CPF e senha.",
      });
      return;
    }

    if (!validateCPF(cpf)) {
      toast({
        variant: "destructive",
        title: "CPF inválido",
        description: "Por favor, digite um CPF válido.",
      });
      return;
    }

    setLoading(true);

    const cpfNumbers = cpf.replace(/\D/g, "");

    const { error } = await supabase.auth.signInWithPassword({
      email: `${cpfNumbers}@bonistar.com.br`,
      password,
    });

    if (error) {
      let errorMessage = "Ocorreu um erro ao fazer login.";
      
      if (error.message.includes("Invalid login credentials")) {
        errorMessage = "CPF ou senha incorretos.";
      } else if (error.message.includes("Email not confirmed")) {
        errorMessage = "Por favor, confirme seu cadastro antes de fazer login.";
      }

      toast({
        variant: "destructive",
        title: "Erro no login",
        description: errorMessage,
      });
    } else {
      toast({
        title: "Login realizado!",
        description: "Bem-vindo de volta!",
      });
      navigate("/");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header with Logo */}
      <div className="w-full border-b border-gray-300 shadow-sm" style={{ paddingTop: '1px', paddingBottom: '1px' }}>
        <div className="flex justify-center">
          <div className="relative max-w-[150px] w-full">
            <img 
              src={logo} 
              alt="Bonistar" 
              className="w-full h-auto"
              style={{ filter: 'brightness(0) saturate(100%) invert(24%) sepia(75%) saturate(1453%) hue-rotate(199deg) brightness(92%) contrast(88%)' }}
            />
          </div>
        </div>
      </div>

      {/* Login form container */}
      <div className="flex-1 flex items-center justify-center p-10">
        <div className="relative z-10 w-full max-w-sm">
          {/* Form with glassmorphism effect */}
          <form onSubmit={handleLogin} className="bg-white/80 backdrop-blur-sm p-8 rounded-lg">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Bem-vindo</h2>
            
            <label className="block text-sm font-medium text-gray-700 mb-2">CPF</label>
            <input
              type="text"
              placeholder="CPF"
              value={cpf}
              onChange={handleCPFChange}
              maxLength={14}
              className="w-full border border-gray-300 px-4 py-3 rounded-md text-gray-700 placeholder:text-gray-400 mb-4 focus:outline-none focus:border-gray-400 transition-colors"
              style={{ backgroundColor: '#e3f2fd' }}
            />

            <label className="block text-sm font-medium text-gray-700 mb-2">Senha</label>
            <input
              type="password"
              placeholder="SENHA"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-md text-gray-700 placeholder:text-gray-400 mb-6 focus:outline-none focus:border-gray-400 transition-colors"
              style={{ backgroundColor: '#e3f2fd' }}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full text-white font-semibold py-3 px-4 rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:opacity-90"
              style={{ backgroundColor: '#2f4994' }}
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full border-t border-gray-300 shadow-sm" style={{ paddingTop: '0.2px', paddingBottom: '0.2px' }}>
        <div className="text-center" style={{ paddingTop: '0.2rem', paddingBottom: '0.2rem' }}>
          <div className="flex items-center justify-center gap-2 text-gray-600 text-sm">
            <span>Desenvolvido com a tecnologia</span>
            <img 
              src={logo} 
              alt="Bonistar" 
              className="h-12 inline-block"
              style={{ filter: 'brightness(0) saturate(100%) invert(24%) sepia(75%) saturate(1453%) hue-rotate(199deg) brightness(92%) contrast(88%)' }}
            />
            <span>StarCore 2026 ©</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;

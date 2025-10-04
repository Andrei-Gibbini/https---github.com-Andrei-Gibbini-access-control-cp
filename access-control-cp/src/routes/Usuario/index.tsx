import { useEffect, useState } from "react";
import type { TipoUsuario } from "../../types/tipoUsuario";
import { useNavigate } from "react-router-dom";

export default function Usuario() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState<TipoUsuario | null>(null);

  useEffect(() => {
    const usuarioString = localStorage.getItem("usuario");

    if (usuarioString) {
      const usuarioObj = JSON.parse(usuarioString);
      setUsuario(usuarioObj);
    } else {
      alert("Você precisa estar logado para acessar esta página.");
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  return (
    <main className="usuario-container">
      <h1 className="usuario-header-title">Página do Usuário</h1>

      {usuario ? (
        <div className="usuario-card">
          <h2 className="usuario-welcome-title">
            Bem-vindo(a), {usuario.nome}!
          </h2>

          <div className="usuario-details">
            <p>
              <strong>Nome Completo:</strong> {usuario.nome}
            </p>
            <p>
              <strong>E-mail:</strong> {usuario.email}
            </p>
          </div>

          <button onClick={handleLogout} className="logout-button">
            Sair do Sistema
          </button>
        </div>
      ) : (
        <p className="loading-text">Verificando credenciais...</p>
      )}
    </main>
  );
}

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
    localStorage.removeItem('usuario');
        navigate('/');
  };

  return (
    <main>
      <h1>Página do Usuário</h1>
      <p>
        Os dados de {usuario ? usuario.nome : "perfil"} aparecerão aqui após a
        autenticação.
      </p>
      <button onClick={handleLogout}>Sair</button>
    </main>
  );
}

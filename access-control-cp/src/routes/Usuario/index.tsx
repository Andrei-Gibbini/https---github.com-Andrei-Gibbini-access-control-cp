import { useEffect, useState } from "react";
import type { TipoUsuario } from "../../types/tipoUsuario";


export default function Usuario() {

    const [usuario, setUsuario] = useState<TipoUsuario | null>(null);

    useEffect(() => {


    }, []);


    const handleLogout = () => {
        alert("Simulação de Logout.");
    };

    return (
        <main>
            <h1>Página do Usuário</h1>
            <p>Os dados de {usuario ? usuario.nome : 'perfil'} aparecerão aqui após a autenticação.</p>
            <button onClick={handleLogout}>Sair</button>
        </main>
    );
}
import { useForm } from 'react-hook-form';
import type { TipoUsuarioLogin } from '../../types/tipoUsuario';
import { Link } from 'react-router-dom';



export default function Login() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<TipoUsuarioLogin>({
        mode: "onSubmit",
    });

    const onSubmit = (data: TipoUsuarioLogin) => {
        console.log("Dados de login:", data);
        alert('Simulação de Login. Próxima Etapa: Check User.');
    };

    return (
        <main>
            <h1>Login de Usuário</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="nomeUsuario">Nome de Usuário:</label>
                    <input
                        id="nomeUsuario"
                        type="text"
                        {...register('nomeUsuario', { required: true })}
                    />
                </div>

                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        id="email"
                        type="email"
                        {...register('email', { required: true })}
                    />
                </div>

                <div>
                    <button type="submit">Entrar</button>
                </div>
            </form>
            <p className="login-prompt">
                Não tem conta?
                <Link to="/cadastro" className="login-link">
                    Cadastre-se aqui
                </Link>
            </p>
        </main>
    );
}
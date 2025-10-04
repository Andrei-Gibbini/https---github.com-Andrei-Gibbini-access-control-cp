import { useForm, type SubmitHandler } from 'react-hook-form';
import type { TipoUsuarioLogin } from '../../types/tipoUsuario';
import { Link, useNavigate } from 'react-router-dom';



export default function Login() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<TipoUsuarioLogin>({
        mode: "onSubmit",
    });

    const checarUsuario = async (data: TipoUsuarioLogin) => {
        const url = `http://localhost:3001/usuarios?nomeUsuario=${data.nomeUsuario}&email=${data.email}`;
        try {
            const resp = await fetch(url);
            if (!resp.ok) {
                throw new Error("Falha na consulta ao servidor.");
            }
            const users = await resp.json();
            if (users.length === 1) {
                localStorage.setItem('usuario', JSON.stringify(users[0]));
                return true;
            }
            return false;
        } catch (error) {
            console.error("Erro na requisição de login:", error);
            return false;
        }
    };

    const onSubmit: SubmitHandler<TipoUsuarioLogin> = async (data) => {
        const successo = await checarUsuario(data);

        if (successo) {
            alert('Login realizado com sucesso!');
            navigate('/usuario');
        } else {

            alert('Credenciais inválidas. Tente novamente!');
        }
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
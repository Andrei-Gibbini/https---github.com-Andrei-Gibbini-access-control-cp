import { useForm, type SubmitHandler } from "react-hook-form";
import type { TipoUsuarioLogin } from "../../types/tipoUsuario";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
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
        localStorage.setItem("usuario", JSON.stringify(users[0]));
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
      alert("Login realizado com sucesso!");
      navigate("/usuario");
    } else {
      alert("Credenciais inválidas. Tente novamente!");
    }
  };

  return (
    <main className="main-container">
      <div className="form-container">
        <h1 className="form-title">Login de Usuário</h1>
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="form-label" htmlFor="nomeUsuario">
              Nome de Usuário:
            </label>
            <input
              id="nomeUsuario"
              type="text"
              className="form-input"
              {...register("nomeUsuario", {
                required: "O nome de usuário é obrigatório",
                minLength: {
                  value: 3,
                  message: "O nome de usuário deve ter no mínimo 3 caracteres.",
                },
              })}
            />
            {errors.nomeUsuario && (
              <p className="error-message">{errors.nomeUsuario.message}</p>
            )}
          </div>

          <div>
            <label className="form-label" htmlFor="email">
              Email:
            </label>
            <input
              id="email"
              type="email"
              className="form-input"
              {...register("email", {
                required: "O e-mail é obrigatório",
              })}
            />
            {errors.email && (
              <p className="error-message">{errors.email.message}</p>
            )}
          </div>

          <div>
            <button className="submit-button" type="submit">
              Entrar
            </button>
          </div>
        </form>
        <p className="login-prompt">
          Não tem conta?
          <Link to="/cadastro" className="login-link">
            Cadastre-se aqui
          </Link>
        </p>
      </div>
    </main>
  );
}

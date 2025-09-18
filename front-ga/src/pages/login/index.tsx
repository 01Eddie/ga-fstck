import LoginForm from "@/modules/Login/LoginForm";
import LoginModule from "@/modules/Login/LoginModule";

const Login = () => {
return (
    <LoginModule
        imageSrc="/login-portada.png"
        linkHref="/registro"
        linkText="Crear una cuenta"
    >
        <LoginForm />
    </LoginModule>
    );
}

export default Login;
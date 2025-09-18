import { Button, Typography, Form, Input, Checkbox } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useRouter } from "next/router";
import api from "@/common/lib/api";

export default function LoginForm() {
  const router = useRouter();

  const onFinish = async (values: any) => {
    const sanitize = (str: string) => str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    console.log({
      email: sanitize(values.email),
      password: sanitize(values.password),
      remember: values.remember || false,
    });

    const payload = {
      correo: sanitize(values.email),
      contrasena: sanitize(values.password),
    };

    const res = await api.post("/auth/login", payload, {
      headers: { 
        "Content-Type": "application/json", 
      },
    });

    if (res.status === 200) {
      const data = res.data;
      localStorage.setItem("token", data.access_token);
      // document.cookie = `token=${data.token}; path=/;`

      router.push("/dashboard");
    } else {
      alert("Credenciales inválidas");
    }
  };

  return (
    <>
      <Typography.Title level={3}>Sign Up</Typography.Title>
      <Form name="login" onFinish={onFinish} layout="vertical">
        <Form.Item
          name="email"
          label="Correo"
          rules={[
            { required: true, message: "Ingresa tu correo" },
            { type: "email", message: "Formato de correo inválido" },
          ]}
        >
          <Input
            prefix={<UserOutlined />}
            placeholder="Correo"
            variant="underlined"
          />
        </Form.Item>

        <Form.Item
          name="password"
          label="Contraseña"
          rules={[{ required: true, message: "Ingresa tu contraseña" }]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Contraseña"
            variant="underlined"
          />
        </Form.Item>

        <Form.Item name="remember" valuePropName="checked">
          <Checkbox>Recuérdame</Checkbox>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Iniciar Sesión
          </Button>
        </Form.Item>
      </Form>
    </>
  );
}
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Form, Input, Button, Select, Modal } from "antd";
import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import api from "@/common/lib/api";

const { Option } = Select;

const RegistroForm = () => {
  const [form] = Form.useForm();
  const router = useRouter();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const sanitize = (str: string) =>
    str.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const onFinish = async (values: any) => {
    try {
      const sanitizedData = Object.fromEntries(
        Object.entries(values).map(([k, v]) => [k, sanitize(String(v))])
      );

      const payload = {
        usuario: sanitizedData.username,
        correo: sanitizedData.email,
        nombre: sanitizedData.nombre,
        apellidoPaterno: sanitizedData.apellidoPaterno,
        apellidoMaterno: sanitizedData.apellidoMaterno,
        tipoUsuario: sanitizedData.tipoUsuario,
        contrasena: sanitizedData.password,
      };
  
      const res = await api.post("/users", payload, {
        headers: { "Content-Type": "application/json" },
      });
      setIsModalVisible(true);
      form.resetFields();

      return res.data;
    }
    catch (error) {
      console.error("Error al procesar el formulario:", error);
      return;
    }
  };

  const handleRedirect = () => {
    setIsModalVisible(false);
    router.push("/login");
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  return (
    <>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item
          name="username"
          label="Usuario"
          rules={[{ required: true, message: "Ingresa tu usuario" }]}
        >
          <Input prefix={<UserOutlined />} placeholder="Usuario" variant="underlined" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Correo"
          rules={[
            { required: true, message: "Ingresa tu correo" },
            { type: "email", message: "Formato de correo inválido" },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="Correo" variant="underlined" />
        </Form.Item>

        <Form.Item
          name="nombre"
          label="Nombre"
          rules={[{ required: true, message: "Ingresa tu nombre" }]}
        >
          <Input placeholder="Nombre" variant="underlined" />
        </Form.Item>

        <Form.Item
          name="apellidoPaterno"
          label="Apellido Paterno"
          rules={[{ required: true, message: "Ingresa tu apellido paterno" }]}
        >
          <Input placeholder="Apellido Paterno" variant="underlined" />
        </Form.Item>

        <Form.Item
          name="apellidoMaterno"
          label="Apellido Materno"
          rules={[{ required: true, message: "Ingresa tu apellido materno" }]}
        >
          <Input placeholder="Apellido Materno" variant="underlined" />
        </Form.Item>

        <Form.Item
          name="tipoUsuario"
          label="Tipo de Usuario"
          rules={[{ required: true, message: "Selecciona un tipo de usuario" }]}
        >
          <Select placeholder="Selecciona un tipo">
            <Option value="administrador">Administrador</Option>
            <Option value="cliente">Cliente</Option>
            <Option value="usuario">Usuario</Option>
            <Option value="director">Director</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="password"
          label="Contraseña"
          rules={[{ required: true, message: "Ingresa tu contraseña" }]}
          hasFeedback
        >
          <Input.Password prefix={<LockOutlined />} placeholder="Contraseña" variant="underlined" />
        </Form.Item>

        <Form.Item
          name="confirmPassword"
          label="Confirmar Contraseña"
          dependencies={["password"]}
          hasFeedback
          rules={[
            { required: true, message: "Confirma tu contraseña" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Las contraseñas no coinciden"));
              },
            }),
          ]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="Confirmar Contraseña" variant="borderless" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Registrar
          </Button>
        </Form.Item>
      </Form>

      <Modal
        title="Usuario registrado"
        open={isModalVisible}
        onOk={handleRedirect}
        onCancel={handleCancel}
        okText="Ir a login"
        cancelText="Cancelar"
      >
        <p>El usuario fue registrado exitosamente. ¿Deseas ir al login?</p>
      </Modal>
    </>
  );
}

export default RegistroForm;
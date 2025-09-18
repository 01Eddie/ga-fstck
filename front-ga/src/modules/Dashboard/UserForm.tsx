import { useEffect, useState } from "react";
import { Table, Input, Button, Modal, Form, Switch, ConfigProvider, theme } from "antd";
import { EditOutlined, DeleteOutlined, SearchOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import api from "@/common/lib/api";
import { updateUser } from "@/common/services/userService";

type User = {
  id: number;
  usuario: string;
  correo: string;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
};
  
const UserForm = () => {
    const [form] = Form.useForm();

    const [data, setData] = useState<User[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [isDark, setIsDark] = useState(false);
  
    const fetchUsers = async () => {
      setLoading(true);
      const res = await api.get(`/users?page=${page}&pageSize=${pageSize}&search=${search}`, {
        headers: { "Content-Type": "application/json" },
      });
      const result = res.data;

      setData(result.data);
      setTotal(result.total);
      setLoading(false);
    };
  
    useEffect(() => {
      fetchUsers();
    }, [page, pageSize, search]);
  
    const handleDelete = (id: number) => {
      Modal.confirm({
        title: "¿Eliminar usuario?",
        content: "Esta acción no se puede deshacer",
        onOk: () => {
          setData((prev) => prev.filter((u) => u.id !== id));
          fetchUsers();
        },
      });
    };
  
    const handleEdit = (user: User) => {
      setEditingUser(user);
    };
  
    const handleSave = async (values: Partial<User>) => {
      setData((prev) =>
        prev.map((u) => (u.id === editingUser?.id ? { ...u, ...values } : u))
      );

      const payload = {
        usuario: values.usuario,
        correo: values.correo,
        nombre: values.nombre,
        apellidoPaterno: values.apellidoPaterno,
        apellidoMaterno: values.apellidoMaterno,
      };
      
      await updateUser(Number(editingUser?.id), payload);
      await fetchUsers();

      setEditingUser(null);
    };

    const columns: ColumnsType<User> = [
      { title: "ID", dataIndex: "id", sorter: (a, b) => a.id - b.id },
      { title: "Usuario", dataIndex: "usuario", sorter: (a, b) => a.usuario.localeCompare(b.usuario) },
      { title: "Correo", dataIndex: "correo", sorter: (a, b) => a.correo.localeCompare(b.correo) },
      {
        title: "Nombre completo",
        render: (_, record) => `${record.nombre} ${record.apellidoPaterno} ${record.apellidoMaterno}`,
        sorter: (a, b) =>
          `${a.nombre} ${a.apellidoPaterno} ${a.apellidoMaterno}`.localeCompare(
            `${b.nombre} ${b.apellidoPaterno} ${b.apellidoMaterno}`
          ),
      },
      {
        title: "Acciones",
        render: (_, record) => (
          <>
            <Button
              icon={<EditOutlined />}
              type="link"
              onClick={() => handleEdit(record)}
            />
            {/* <Button
              icon={<DeleteOutlined />}
              type="link"
              danger
              onClick={() => handleDelete(record.id)}
            /> */}
          </>
        ),
      },
    ];
  
    return (
      <ConfigProvider theme={{ algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm }}>
        <div style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <Input.Search
              placeholder="Buscar por nombre completo..."
              allowClear
              enterButton={<SearchOutlined />}
              onSearch={(val) => {
                setSearch(val);
                setPage(1);
              }}
              style={{ maxWidth: 300 }}
            />
            <Switch
              checkedChildren="Dark"
              unCheckedChildren="Light"
              checked={isDark}
              onChange={() => setIsDark(!isDark)}
            />
          </div>
          <Table
            columns={columns}
            dataSource={data}
            rowKey="id"
            loading={loading}
            pagination={{
              current: page,
              pageSize,
              total,
              showSizeChanger: true,
              onChange: (p, ps) => {
                setPage(p);
                setPageSize(ps);
              },
            }}
            scroll={{ x: "max-content" }}
          />
  
          <Modal
            open={!!editingUser}
            title="Editar usuario"
            onCancel={() => {
              setEditingUser(null)
              form.resetFields()
            }}
            footer={null}
            destroyOnHidden={true}
          >
            {editingUser && (
              <Form
                initialValues={editingUser}
                onFinish={handleSave}
                layout="vertical"
              >
                <Form.Item name="usuario" label="Usuario">
                  <Input />
                </Form.Item>
                <Form.Item name="correo" label="Correo">
                  <Input />
                </Form.Item>
                <Form.Item name="nombre" label="Nombre">
                  <Input />
                </Form.Item>
                <Form.Item name="apellidoPaterno" label="Apellido Paterno">
                  <Input />
                </Form.Item>
                <Form.Item name="apellidoMaterno" label="Apellido Materno">
                  <Input />
                </Form.Item>
                <Button type="primary" htmlType="submit">
                  Guardar
                </Button>
              </Form>
            )}
          </Modal>
        </div>
      </ConfigProvider>
    );
  }
  
  export default UserForm;
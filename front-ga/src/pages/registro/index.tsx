import { Row, Col } from "antd";
import RegistroForm from "@/modules/Registro/RegistroForm";
import RegistroModule from "@/modules/Registro/RegistroModule";

const Registro = () => {  
  return (
    <Row
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f0f2f5",
        padding: "1rem",
      }}
    >
      <Col xs={24} sm={20} md={14} lg={10} xl={8}>
        <RegistroModule title="Crear Cuenta">
          <RegistroForm />
        </RegistroModule>
      </Col>
    </Row>
  )
}

export default Registro;
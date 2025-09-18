import { ReactNode } from "react";
import { Row, Col, Typography, Grid } from "antd";

const { useBreakpoint } = Grid;

interface Props {
  children: ReactNode;
  imageSrc: string;
  linkHref: string;
  linkText: string;
}

const LoginModule = ({ children, imageSrc, linkHref, linkText }: Props) => {
  const screens = useBreakpoint();

  return (
    <Row style={{ minHeight: "100vh" }}>
      {screens.md && (
        <Col
          md={12}
          style={{
            background: "#f5f5f5",
            textAlign: "center",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={imageSrc}
            alt="Login"
            style={{ maxWidth: "80%", marginBottom: "1rem" }}
          />
          <Typography.Link href={linkHref}>
            {linkText}
          </Typography.Link>
        </Col>
      )}

      <Col xs={24} md={12} style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "2rem" }}>
      <div style={{ width: "100%", maxWidth: 400 }}>{children}</div>
      </Col>
  </Row>
  );
}

export default LoginModule;
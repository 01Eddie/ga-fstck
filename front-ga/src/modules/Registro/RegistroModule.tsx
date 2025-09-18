import { Card, Typography } from "antd";

interface Props {
    children: React.ReactNode;
    title: string;
  }
  
  export default function RegistroModule({ children, title }: Props) {
    return (
      <Card
        style={{ width: "100%", boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}
      >
        <Typography.Title level={3} style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          {title}
        </Typography.Title>
        {children}
      </Card>
    );
  }
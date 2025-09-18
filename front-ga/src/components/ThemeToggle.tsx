import React from "react";
import { Switch, Tooltip } from "antd";
import { BulbOutlined } from "@ant-design/icons";

type Props = { dark: boolean; onToggle: (d: boolean) => void };

const ThemeToggle: React.FC<Props> = ({ dark, onToggle }) => {
  return (
    <Tooltip title="Cambiar tema">
      <Switch
        checkedChildren={<BulbOutlined />}
        unCheckedChildren={<BulbOutlined />}
        checked={dark}
        onChange={(v) => onToggle(v)}
      />
    </Tooltip>
  );
};

export default ThemeToggle;
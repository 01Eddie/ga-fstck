import { NextApiRequest, NextApiResponse } from "next";

type User = {
  id: number;
  usuario: string;
  correo: string;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  contrasena: string;
  tipoUsuario: string;
  createdAt: string;
  updatedAt: string;
};

const mockUsers: User[] = Array.from({ length: 105 }, (_, i) => ({
  id: i + 1,
  usuario: `user${i + 1}`,
  correo: `user${i + 1}@example.com`,
  nombre: `Nombre${i + 1}`,
  apellidoPaterno: `ApellidoP${i + 1}`,
  apellidoMaterno: `ApellidoM${i + 1}`,
  contrasena: "hashedpassword",
  tipoUsuario: i % 2 === 0 ? "admin" : "user",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}));

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { page = 1, pageSize = 10, search = "" } = req.query;

  let filtered = mockUsers.filter((u) =>
    `${u.nombre} ${u.apellidoPaterno} ${u.apellidoMaterno}`
      .toLowerCase()
      .includes((search as string).toLowerCase())
  );

  const start = (Number(page) - 1) * Number(pageSize);
  const paginated = filtered.slice(start, start + Number(pageSize));

  res.status(200).json({
    data: paginated,
    total: filtered.length,
  });
}
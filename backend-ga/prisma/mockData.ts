import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1. Crear permisos
  const perm1 = await prisma.permission.create({
    data: { name: 'create_user', description: 'Permite crear usuarios' },
  });

  const perm2 = await prisma.permission.create({
    data: { name: 'delete_user', description: 'Permite eliminar usuarios' },
  });

  // 2. Crear roles
  const adminRole = await prisma.role.create({
    data: { name: 'administrador', description: 'Administrador del sistema' },
  });

  const clientRole = await prisma.role.create({
    data: { name: 'cliente', description: 'Usuario cliente' },
  });

  // 3. Asignar permisos a rol admin
  await prisma.rolePermission.createMany({
    data: [
      { roleId: adminRole.id, permissionId: perm1.id },
      { roleId: adminRole.id, permissionId: perm2.id },
    ],
  });

  // 4. Crear usuarios
  const user1 = await prisma.user.create({
    data: {
      usuario: 'admin01',
      correo: 'admin@example.com',
      nombre: 'Eddie',
      apellidoPaterno: 'Perez',
      apellidoMaterno: 'Lopez',
      contrasena: 'hashedpassword123',
      tipoUsuario: 'administrador',
    },
  });

  const user2 = await prisma.user.create({
    data: {
      usuario: 'cliente01',
      correo: 'cliente@example.com',
      nombre: 'Juan',
      apellidoPaterno: 'Martinez',
      apellidoMaterno: 'Garcia',
      contrasena: 'hashedpassword456',
      tipoUsuario: 'cliente',
    },
  });

  // 5. Asignar roles a usuarios
  await prisma.userRole.create({
    data: {
      userId: user1.id,
      roleId: adminRole.id,
    },
  });

  await prisma.userRole.create({
    data: {
      userId: user2.id,
      roleId: clientRole.id,
    },
  });

  console.log('✅ Datos insertados correctamente');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = process.env.ADMIN_PASSWORD;
  const email = process.env.ADMIN_EMAIL;

  if (!password || !email) {
    throw new Error('ADMIN_PASSWORD and ADMIN_EMAIL environment variables must be defined');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: 'Admin',
      surname: 'User',
      role: 'ADMIN',
      password: hashedPassword,
    },
  });

  console.log('Seed completed:', { admin: { id: admin.id, email: admin.email } });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import bcrypt from 'bcryptjs';

const run = async () => {
  const hash = await bcrypt.hash("jh7admin", 12);
  console.log(hash);
};

run();

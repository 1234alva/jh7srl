const bcrypt = require('bcrypt');

async function run() {
  const password = 'tu_password_real';
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  console.log('Hash bcrypt:', hash);
}

run();

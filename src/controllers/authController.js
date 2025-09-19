import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
const fakeUser = { id: 1, username: 'aluno', passwordHash: bcrypt.hashSync('senha123', 8) };
export const login = async (req, res) => {
  const { username, password } = req.body;
  if (username !== fakeUser.username || !bcrypt.compareSync(password, fakeUser.passwordHash)) {
    return res.status(401).json({ message: 'Credenciais inválidas' });
  }
  const token = jwt.sign({ sub: fakeUser.id, username: fakeUser.username }, process.env.JWT_SECRET || 'secret', { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
  res.json({ token });
};

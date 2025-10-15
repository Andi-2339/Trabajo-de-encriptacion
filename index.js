const express = require('express');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());

// 🔹 Ruta para generar hash (login simulado)
app.post('/login', async (req, res) => {
  const { user, password, hash } = req.body;

  // Si NO viene hash → generamos uno (registro o login exitoso simulado)
  if (!hash) {
    const saltRounds = 10;
    const hashGenerated = await bcrypt.hash(password, saltRounds);
    return res.json({
      user,
      password,
      hash: hashGenerated
    });
  }

  // Si viene hash → verificamos la contraseña
  const match = await bcrypt.compare(password, hash);
  if (match) {
    return res.json({ message: 'Acceso permitido' });
  } else {
    return res.json({ message: 'Acceso denegado' });
  }
});

// Servidor en puerto 3000
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});

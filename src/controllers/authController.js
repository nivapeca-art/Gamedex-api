//Hace toda la lógica
import db from "../db/connection.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//Para registrar
export const register = async (req, res) => {
  const { username, email, password } = req.body;
  try {
      const passwordHash = await bcrypt.hash(password, 10);//Guardar la contraseña
      const result = await db.query(
        `INSERT INTO users (username,email,password_hash)
          VALUES($1,$2,$3)
          RETURNING id,username,email`,[username,email,passwordHash]
      );
      return res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        return res.status(500).json({
          message: "Error al registrar usuario."
        });
    }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
    try {
      const result = await db.query(`SELECT * FROM users WHERE email = $1`,[email]);
      if (result.rows.length === 0) {
        return res.status(401).json({message: "Credenciales inválidas."});
      }
      const user = result.rows[0];
      const passwordCorrect = await bcrypt.compare( 
        password, user.password_hash
      );
      if (!passwordCorrect) {
        return res.status(401).json({message: "Credenciales inválidas."});
      }
      //Validación del token 
      const token = jwt.sign({userId: user.id,username: user.username,email: user.email},
        process.env.JWT_SECRET,{expiresIn: "24h"});
        return res.status(200).json({token});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Error al iniciar sesión."});
      }
};
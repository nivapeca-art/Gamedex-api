import db from "../db/connection.js";

//Obtener todos los estudios PUBLICO (GET)
export const getAllStudios = async (req, res) => {
  try {
    const result = await db.query(
    "SELECT * FROM studios ORDER BY id"
    );
    return res.status(200).json(result.rows);
  } catch (error) {
      console.error(error);
      return res.status(500).json({message: "Error al obtener los estudios."});
    }
};

//Obtener estudios por Id PUBLICO (GET)
export const getStudioById = async (req, res) => {
  const { id } = req.params;//api/studios/:id
    try {
      const result = await db.query(
        "SELECT * FROM studios WHERE id = $1",[id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({message: "Estudio no encontrado."});
      }
        return res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Error al obtener el estudio."});
      }
};

//Crear un estudio PRIVADO (POST)
export const crearStudio = async (req, res) => {
  const { name, country, founded_year } = req.body;
    try {
      const result = await db.query(
      `INSERT INTO studios (name, country, founded_year)
        VALUES ($1, $2, $3)
        RETURNING *`,[name,country,founded_year]
      );
      return res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Error al crear el estudio."});
      }
};

//Actualizar un estudio PRIVADO (PUT)
export const actualizarStudio = async (req, res) => {
  const { id } = req.params;
  const { name, country, founded_year } = req.body;
  try {
    const result = await db.query(
      `UPDATE studios
        SET name = $1, country = $2, founded_year = $3
        WHERE id = $4
        RETURNING *`,[name,country,founded_year,id]
    );
      if (result.rows.length === 0) {
        return res.status(404).json({message: "Estudio no encontrado."});
      }return res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error(error);
          return res.status(500).json({message: "Error al actualizar el estudio."});
      }
};
//Eliminar estudio (DELETE)
export const eliminarStudio = async (req, res) => {
  const { id } = req.params;
  try {
    const gamesResult = await db.query(
    `SELECT id FROM games
      WHERE studio_id = $1`,[id]
    );
    if (gamesResult.rows.length > 0) {
      return res.status(409).json({message: "No se puede eliminar el estudio porque tiene videojuegos asociados."});
    }
    const result = await db.query(
      `DELETE FROM studios
        WHERE id = $1
        RETURNING *`, [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({message: "Estudio no encontrado."});
      }return res.status(200).json({message: "Estudio eliminado correctamente."});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Error al eliminar el estudio."});
      }
};
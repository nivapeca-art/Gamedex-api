import { json } from "zod";
import db from "../db/connection.js"

//Obtener los juegos PUBLICO (GET)
export const getAllGame = async (req,res) =>{
  try{
    const result = await db.query(
      `SELECT games.id,games.title,games.genre,games.release_year,studios.name AS studio FROM games
        JOIN studios ON games.studio_id = studios.id
        ORDER BY games.id`
    );
    return res.status(200).json(result.rows);
  }catch(error){
    console.error(error);
      return res.status(500).json({message: "Error al obtener los juegos"});
  }
}

//Obtener los juegos por Id PUBLICO (GET)
export const getGameById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query(
      `SELECT games.id, games.title, games.genre, games.release_year, studios.name AS studio FROM games
      JOIN studios ON games.studio_id = studios.id
      WHERE games.id = $1`,[id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Juego no encontrado" });
    }
    return res.status(200).json(result.rows[0]);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error al obtener el juego" });
  }
};

// Obtener todos los juegos de un estudio
export const getGamesByStudio = async (req, res) => {

  const {id} = req.params;
  try {
    //Buscar por estudio
    const studioResult = await db.query(
    `SELECT * FROM studios
      WHERE id = $1`,[id]
    );
    //Si no hay estudio 
    if (studioResult.rows.length === 0) {
    return res.status(404).json({message: "Estudio no encontrado."});
    }
    //Buscar por juego
    const gamesResult = await db.query(
      `SELECT id,title,genre,release_year FROM games
        WHERE studio_id = $1
        ORDER BY id`,[id]
    );
    //Regresa el estudio y los juegos asociados
    return res.status(200).json({
      studio: studioResult.rows[0],
      games: gamesResult.rows
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({message: "Error al obtener los juegos del estudio."});
  }
};

//Crear un juego PRIVADO (POST)
export const crearGame = async (req,res) =>{
  const {title, genre, release_year, studio_id} = req.body;
  try{
    const result = await db.query(
      `INSERT INTO games (title, genre, release_year,studio_id)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,[title, genre, release_year,studio_id]
    );
    return res.status(201).json (result.rows[0]);
  }catch(error){
    console.error(error);
    return res.status(500).json({mensaje:"Error al crear el juego."});  
  }
};

//Actualizar un juego PRIVADO (PUT)
export const actualizarGame = async (req,res) =>{
  const {id} = req.params;
  const {title, genre, release_year, studio_id} = req.body;
  try{
    const result = await db.query(
      `UPDATE games
        SET title = $1, genre = $2, release_year = $3, studio_id = $4
        WHERE id = $5
        RETURNING *`,[title,genre,release_year,studio_id,id]
    );
    if (result.rows.length === 0 ){
      return res.status(404).json({message: "Juego no encontrado."});
    }return res.status(200).json(result.rows[0]);
  }catch(error){
    console.error(error);
      return res.status(500).json({message: "Error al actualizar el juego."});
  }
}

//Eliminar juego (DELETE)
export const eliminarGame = async (req,res) =>{
  const {id} = req.params;
  try {
    const result = await db.query(
      `DELETE FROM games
        WHERE id = $1
        RETURNING *`, [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({message: "Juego no encontrado."});
      }return res.status(200).json({message: "Juego eliminado correctamente."});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Error al eliminar el juego."});
      }
}


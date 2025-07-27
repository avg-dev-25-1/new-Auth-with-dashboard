import pool from "./db.js";
import express from 'express';
import cors from 'cors';
import {v4 as uuid} from 'uuid'
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config();

//Test database connection
pool.query('SELECT NOW()')
.then(res => console.log("💿 Connection to DATABASE at:", res.rows[0].now))
.catch(error => console.error("❌ DATABASE connection failed:", error.message))

const app = express();
const port = 5000;

//middleware
app.use(express.json())
app.use(cors())

// http requests

//update a todo
app.put('/todos/:id', async(req, res) => {
  const {id} = req.params;
  const {userEmail, title, progress, date} = req.body;
  try {
    const editTodo = await pool.query(`UPDATE todos SET user_email = $1, title = $2, progress = $3, date = $4 WHERE id = $5 RETURNING *`, [userEmail, title, progress, date, id])
    res.status(200).json(editTodo.rows[0])
  } catch (error) {
    console.error("Error updating the task:", error);
    res.status(500).json({error: "Internal Server error"})
  }
})

//to delete a todo
app.delete('/todos/:id', async(req, res) => {
  const {id} = req.params;
  try {
    const deleteTodo = await pool.query(
      'DELETE FROM todos WHERE id = $1 RETURNING *', [id]
    );
    if(deleteTodo.rows.length === 0){
      return res.status(404).json({error: "Todo not found"})
    }
    res.json({message: "Todo deleted successfully", todo: deleteTodo.rows[0]})
  } catch (error) {
    console.error("Error deleting a todo:", error.message);
    res.status(500).json({error: "Internal server error"});
  }
})

//fetch todos for user
app.get('/todos/:userEmail', async(req, res) =>{
  const {userEmail} = req.params;
  try {
    const todos = await pool.query('SELECT * FROM todos WHERE user_email = $1 ORDER BY date DESC', [userEmail])
    res.json(todos.rows)
  } catch (error) {
    console.error("Error fetching the todos:", error);
    res.status(500).json({message: "Server error"})
  }
})

//create a new todo
app.post('/todos', async(req, res) => {
  const {userEmail, title, progress, date} = req.body;

  //basic validation
  const progressNum = Number(progress); // safely convert to number
  const titleTrimmed = title?.trim();

  if (
    !userEmail ||
    !titleTrimmed ||
    isNaN(progressNum) ||
    progressNum < 0 ||
    progressNum > 100 ||
    !date
  ) {
    return res.status(400).json({ error: "Missing or invalid fields" });
  }

  const id = uuid()
  try {
    const newTodo = await pool.query(`INSERT INTO todos(id, user_email, title, progress, date) VALUES ($1, $2, $3, $4, $5) RETURNING *`, [id, userEmail, title, progress, date]);
    res.json(newTodo.rows[0]);
  } catch (error) {
    console.error("Error posting the new task:", error);
    res.status(500).json({error:"Internal server error"})
  }
})

//Sign-up endpoint
app.post('/signup', async(req, res) => {
  console.log("JWT_SECRET:", process.env.JWT_SECRET);
  const {email, password} = req.body;

  if(!email || !password){
    return res.status(400).json({detail: "Email and password are required"});
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await pool.query(
      `INSERT INTO users (email, hashed_password) VALUES($1, $2)`, [email, hashedPassword]
    );

    const token = jwt.sign({email}, process.env.JWT_SECRET, {expiresIn: '1hr'});
    res.json({email, token})
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({detail: error?.detail || "Signup failed"});
  }

})

//Log in endpoint
app.post('/login', async(req, res) => {
  console.log("JWT_SECRET:", process.env.JWT_SECRET);
  const {email, password} = req.body;

  if(!email||!password){
    return res.status(400).json({detail: "Email and password are required"})
  }

  try {
    const users = await pool.query('SELECT * FROM users WHERE email = $1', [email])

    if(!users.rows.length){
      return res.status(404).json({detail: 'User does not exist'})
    }

    const success = await bcrypt.compare(password, users.rows[0].hashed_password);
    const token = jwt.sign({email}, process.env.JWT_SECRET, {expiresIn: '1hr'})

    if(success){
      res.json({email: users.rows[0].email, token})
    }else{
      res.status(401).json({detail: "Login failed"})
    }
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({detail: "Login error"})
  }

})

app.listen(port, ()=>console.log(`Server running on http://localhost:${port}`));
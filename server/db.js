import pkg from "pg";
import dotenv from 'dotenv';

dotenv.config();

const {Pool} = pkg;

const pool = new Pool({
user: process.env.pg_user,
password :process.env.pg_password,
database :process.env.pg_database,
host :process.env.pg_host,
port :process.env.pg_port
})

export default pool
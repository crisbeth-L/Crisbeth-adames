import pg from 'pg';
import promptSync from 'prompt-sync';

const { Client } = pg;
const prompt = promptSync();


const client = new Client({
    host:     'localhost',  
    port:     5432,         
    user:     'postgres',   
    password: 'postgres',      
    database: 'estoque_almoxarifado_db' 
});
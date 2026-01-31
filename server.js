const http = require('http');

//importation des fonctions depuis math.js
// ->const add = require('./math').add;
// ->const subtract = require('./math').subtract;

//on peut tout importer 
// -> const math = require('./math');

// ou si on veut tout importer via la destructuration
const {add, subtract} = require('./math');

// Pour Importer avec ES6 module syntax
// import { addition, subtraction } from './operation.js';

//creation d'un serveur HTTP simple
const server = http.createServer((req, res) => {
    res.statusCode =200;
    res.setHeader('Content-Type', 'text/plain');
    res.end(`Opération \n 5 + 3 = ${add(5,3)}\n 5 - 3 = ${subtract(5,3)}`);
});
//le serveur ecoute sur le port
server.listen(3000, ()=>{
    console.log('Server running at http://localhost:3000/');
});

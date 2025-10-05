import express from 'express';

import path from "path";
import { fileURLToPath } from 'url';
import products from "./public/data/data.js";
import e from 'express';
import { setUpDatabase, getDbConnection} from './database.js';

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(__dirname + "/public"));

app.set('view engine','ejs');

const clickHandler = (e) =>{
    console.log("Click handler in app", e);
    alert("Click");
}

app.get('/', (req,res) => {
    res.render('pages/index', {data : products, title : "LaptopHub", clickHandler : clickHandler} );
});

app.get('/about', (req,res) => {
    res.render('pages/about', { title : "About Us"} );
});

app.get('/contact', (req,res) => {
    res.render('pages/contact', { title : "Contact Us"} );
});

app.listen(port,() =>{
    console.log(`App listening at port ${port}`);
});


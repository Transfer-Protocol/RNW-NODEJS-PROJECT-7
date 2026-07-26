const dotenv = require('dotenv');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
require(path.join(__dirname, 'config', 'db'))

const app = express();
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

dotenv.parse('.env');
dotenv.config();

const routesPath = path.join(__dirname, 'routes');

app.use(express.json());
app.use(express.urlencoded());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());

app.use((r, rr, next) => {
    next()
})

app.use('/api', require(path.join(routesPath, 'api')));

app.listen(80, (err) => {
    if (err)
        return console.error('Error:', err);

    console.log('Server is listening on 127.0.0.1');
})

const express = require('express');
const bodyParser = require('body-parser');
const logger = require('morgan');
const path = require('path');
const cors = require('cors');
const routes = require('./api/routes');

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
app.set('port', PORT);
app.set('env', NODE_ENV);
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
})
app.use(logger('tiny'));
//app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended : true}));
app.use(cors());
app.use('/api', routes);


app.listen(PORT, () => {
  console.log(
    `Express Server started on  Port ${app.get(
      'port'
    )} | Environment : ${app.get('env')}`
  );
    });

module.exports = app;
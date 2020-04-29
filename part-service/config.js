var config = {};

let node_env = process.env.NODE_ENV;
config.endpoint = 'http://dynamodb:8000';
if (node_env == 'test' || node_env == 'dev') {
    config.endpoint =  'http://localhost:8000'
}  

module.exports = config;
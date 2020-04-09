const AWS = require("aws-sdk");

AWS.config.update({
    region: "us-east-1",
    endpoint: "http://dynamodb:8000",
    accessKeyId: 'xxx',
    secretAccessKey: 'xxx'
});

let docClient = new AWS.DynamoDB.DocumentClient();


var getAll = function(req, res) {
    let group = "";
    if (res.query && res.query.group) {
        group = req.query.group;
    }
    const params = {
        TableName : "PartsCatalog"
    };
    
    let prom = docClient.scan(params).promise();
    prom.then(data => {
        console.log(data);
        res.status(200).json(JSON.stringify(data)) ,
        error => {
            res.status(500).json(JSON.stringify(error));
        };
    })
    .catch(function(err) {
        console.log("Scan error",err);
        res.status(400).json(JSON.stringify(err));
    })
 
    
};       

var getOne = function(req, res) {
    const id = req.params.partId;
    console.log('catalog.get', id);
    const params = {
        TableName : "PartsCatalog",
        KeyConditionExpression: 'partId = :i',
        ExpressionAttributeValues: {
          ':i': id
        }
    }
    docClient.query(params).promise()
        .then(data => {
            console.log(data);
            res.status(200).json(JSON.stringify(data)),
            error => {
                res.status(500).json(JSON.stringify(error));
            };
        })
        .catch(function(err) {
            console.log("Query error",err);
            res.status(400).json(JSON.stringify(err));
        })
     
}
var addPart = function(req, res) {
    console.log('addPart',req.body);
    res
        .status(201)
        .json(req.body);    
}
module.exports =  {
    getAll : getAll,
    getOne : getOne,
    addPart : addPart
};

const AWS = require("aws-sdk");
const config = require('../../config');
AWS.config.update({
    region: "us-east-1",
    endpoint: config.endpoint,
    accessKeyId: 'xxx',
    secretAccessKey: 'xxx'
});

let docClient = new AWS.DynamoDB.DocumentClient();


var getAll = function(req, res) {
    /*
    let group = "";
    if (res.query && res.query.group) {
        group = req.query.group;
    }
    */
    const params = {
        TableName : "PartsCatalog"
    };
    
    let prom = docClient.scan(params).promise();
    prom.then(data => {
        //console.log(data);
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

var deleteOne= function(req, res) {
    const id = req.params.partId;
    console.log('catalog.delete', id);
    const params = {
        TableName : "PartsCatalog",
        Key: {
            "partId" : id
        }
    }
    docClient.delete(params).promise()
        .then(data => {  
            console.log(data);
            let resp = {Status:"OK", partId: id};
            res.status(200).json(resp),
            error => {
                res.status(500).json(JSON.stringify(error));
            };      
        })
        .catch(function(err) {
            console.log("Delete error",err);
            res.status(400).json(JSON.stringify(err));
        })
         

};

var getOne = function(req, res) {
    const id = req.params.partId;
    //console.log('catalog.get', id);
    const params = {
        TableName : "PartsCatalog",
        KeyConditionExpression: 'partId = :i',
        ExpressionAttributeValues: {
          ':i': id
        }
    }
    docClient.query(params).promise()
        .then(data => {
            if (data.Count == 0) {
               throw("Not Found");
            } else {
           // console.log(data);
            //console.log(data.Items[0]);
            res.status(200).json(data.Items[0]),
            error => {
                res.status(500).json(JSON.stringify(error));
            };
        }
        })
        .catch(function(err) {
            console.log("Query error",err);
            res.status(400).json(JSON.stringify(err));
        })
     
}
var addPart = function(req, res) {
   // console.log('addPart',req.body);
    const params = {
        TableName : "PartsCatalog",
        Item : req.body       
    }
    let id = req.body.partId;
    if (id == null) {
        res.status(400).json(JSON.stringify('Missing ID'));
        return;
    }
    docClient.put(params).promise()
        .then(data => {
           // console.log('put data',data);
            let resp = {Status:"OK", partId: id};
            res.status(200).json(resp),
            error => {
                res.status(500).json(JSON.stringify(error));
            };
        }).catch(function(err){
            console.log("put error",err);
            res.status(400).json(JSON.stringify(err));
           
        })
     
}
module.exports =  {
    getAll : getAll,
    getOne : getOne,
    addPart : addPart,
    deleteOne : deleteOne
};

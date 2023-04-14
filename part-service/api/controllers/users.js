const AWS = require("aws-sdk");
const config = require('../../config');
const fs = require('fs');
const path = require('path');
console.log('settings', config.endpoint);
AWS.config.update({
    region: "us-east-1",
    endpoint: config.endpoint,
    accessKeyId: 'xxx',
    secretAccessKey: 'xxx'
});

let docClient = new AWS.DynamoDB.DocumentClient();

const loaderRoot = '/var/lib/models/'

var getAll = function (req, res) {
    let group = "";
    if (res.query && res.query.group) {
        group = req.query.group;
    }
    const params = {
        TableName: "Users"
    };

    let prom = docClient.scan(params).promise();
    prom.then(data => {
        console.log(data);
        res.status(200).json(JSON.stringify(data)),
            error => {
                res.status(500).json(JSON.stringify(error));
            };
    })
        .catch(function (err) {
            console.log("Scan error", err);
            res.status(400).json(JSON.stringify(err));
        })

};


var addUser = function (req, res) {

    let now = Date();
    let date = now.substring(4, 24);
    req.body.created = date;
    console.log('addUser', req.body);
    const params = {
        TableName: "Users",
        Item: req.body
    }
    console.log(typeof (req.body))
    let user = req.body['userId'];
    console.log(user);
    if (user == null) {
        res.status(400).json(JSON.stringify('Missing userId'));
        return;
    }

    docClient.put(params).promise()
        .then(data => {
            // console.log('put data',data);
            let resp = { Status: "OK", userId: user};
            res.status(200).json(resp),
                error => {
                    res.status(500).json(JSON.stringify(error));
                };
        }).catch(function (err) {
            console.log("put error", err);
            res.status(400).json(JSON.stringify(err));

        })
}
var updateUser = function(req,res) {
    const params = {
        TableName: "Users",
        Item: req.body
    }
    let user = req.body['userId'];
    console.log(user);
    docClient.put(params).promise()
    .then(data => {
        console.log('put data',data);
        let resp = { Status: "OK", userId: user };
        res.status(200).json(resp),
            error => {
                res.status(500).json(JSON.stringify(error));
            };
    }).catch(function (err) {
        console.log("put error", err);
        res.status(400).json(JSON.stringify(err));

    })
}
var updateUsers = function(req,res) {
    console.log("updateUser:"+req.body.userId)
    console.log("showGrid:"+req.body.showGrid)
    const user = req.body.userId;   
    var params = {
        TableName: 'Users',
        Key:{
            "userId": user
        },
        UpdateExpression: "set machineName = :mn, loadMachine = :lm, modelName = :mon, loadModel=:lmo, showAxis=:sa, showGrid = :sg",
        ExpressionAttributeValues:{
            ":mn":req.body.machineName,
            ":lm":req.body.loadMachine,
            ":mon":req.body.modelName,
            ":lmo":req.body.loadModel, 
            ":sa":req.body.showAxis,
            ":sg":req.body.showGrid

        },
        ReturnValues:"UPDATED_NEW"
    }; 
    docClient.update(params).promise()
    .then(data => {
        console.log('update data',data);
        let resp = { Status: "OK", userId: user};
        res.status(200).json(resp),
            error => {
                res.status(500).json(JSON.stringify(error));
            };
    }).catch(function (err) {
        console.log("put error", err);
        res.status(400).json(JSON.stringify(err));

    })
}
var getUser = function (req, res) {
    const user = req.params.userId;

    console.log('getUser', user);
    const params = {
        TableName: "Users",
        KeyConditionExpression: 'userId = :u',
        ExpressionAttributeValues: {
            ':u': user
        }
    }
    docClient.query(params).promise()
        .then(data => {
            if (data.Count == 0) {
                throw ("Not Found");
            } else {
                //console.log(data);
                console.log(data.Items[0]);
                res.status(200).json(data.Items[0]),
                    error => {
                        res.status(500).json(JSON.stringify(error));
                    };
            }
        })
        .catch(function (err) {
            console.log("Query error", err);
            res.status(400).json(JSON.stringify(err));
        })
}



module.exports = {
    getAll: getAll,
    addUser: addUser,
    getUser: getUser,
    updateUser: updateUser
};

// load-machines.js
const AWS = require("aws-sdk");
const fs = require('fs');
AWS.config.update({
    region: "us-east-1",
    endpoint: "http://localhost:8000"
});

var docClient = new AWS.DynamoDB.DocumentClient();

let machines = JSON.parse(fs.readFileSync('machine-data.json','utf8'));

machines.forEach((machine => {
    var params = {
        TableName: "Machines",
        Item: {
            "userId": machine.userId,
            "machineName": machine.machineName,
            "description": machine.description,
            "parts" : machine.parts
   
        }
    };
docClient.put(params, function(err, data) {
       if (err) {
           console.error("Unable to add part", machine.machineName, ". Error JSON:", JSON.stringify(err, null, 2));
       } else {
           console.log("PutItem succeeded:", machine.machineName);
       }
    }); 
}))



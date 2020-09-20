// load-machines.js
const AWS = require("aws-sdk");
const fs = require('fs');
AWS.config.update({
    region: "us-east-1",
    endpoint: "http://localhost:8000"
});

const prompt = require('prompt');

prompt.start();

prompt.get(['filename'], function (err, result) {
    if (err) { return onErr(err); }
     console.log('  Filename: ' + result.filename);
     loadFromFile(result.filename);
});

function onErr(err) {
    console.log(err);
    return 1;
}

function loadFromFile(filename) {
    var docClient = new AWS.DynamoDB.DocumentClient();
    
    let machines = JSON.parse(fs.readFileSync(filename,'utf8'));
    console.log(machines);
    let now = Date();
    let date = now.substring(4,24);
    machines.forEach((machine => {
        console.log("parts",machine.parts);
        var params = {
            TableName: "Machines",
            Item: {
                "userId": machine.userId,
                "machineName": machine.machineName,
                "description": machine.description,
                "created": date,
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

}

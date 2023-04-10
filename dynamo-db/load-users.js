// load-users.js
const AWS = require("aws-sdk");
const fs = require('fs');
AWS.config.update({
    region: "us-east-1",
    endpoint: "http://localhost:8000"
});


loadFromFile("user-data.json");

function loadFromFile(filename) {
    var docClient = new AWS.DynamoDB.DocumentClient();
    
    let users = JSON.parse(fs.readFileSync(filename,'utf8'));
    console.log(users);
    let now = Date();
    let date = now.substring(4,24);
    users.forEach((user => {

        var params = {
            TableName: "Users",
            Item: {
                "userId": user.userId,
                "name": user.name,
                "email": user.email,
                "created": date,
                "roles" : user.roles,
                "loadMachine" : user.loadMachine,
                "machineName" : user.machineName,
                "loadFile" : user.loadFile,
                "fileName" : user.fileName,
                "defaultCatalog" : user.defaultCatalog
            
    
            }
        };
    docClient.put(params, function(err, data) {
        if (err) {
            console.error("Unable to add user", user.userId, ". Error JSON:", JSON.stringify(err, null, 2));
        } else {
            console.log("PutItem succeeded:", user.userId);
        }
        }); 
    }))

}

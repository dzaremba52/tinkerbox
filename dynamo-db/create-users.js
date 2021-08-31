// create-user.js
const AWS = require("aws-sdk");

AWS.config.update({
    region: "us-east-1",
    endpoint: "http://localhost:8000"
});

var db = new AWS.DynamoDB();

let delparams = {
    TableName : "Users",
  
};
db.deleteTable(delparams, (err, data) => {
    if (err) {
        console.error("Unable to delete table. Error JSON:", JSON.stringify(err, null, 2));
    } else {
        console.log("Deleted table. Table description JSON:", JSON.stringify(data, null, 2));
    }
});
var db = new AWS.DynamoDB();

let params = {
    TableName : "Users",
    KeySchema : [
        {AttributeName : "userId", KeyType : "HASH"}// Partition Key

    ],
        AttributeDefinitions : [

            {AttributeName : "userId", AttributeType: "S"},
           
    ],
    ProvisionedThroughput: {
        ReadCapacityUnits: 5,
        WriteCapacityUnits: 5
    }
};
db.createTable(params, (err, data) => {
    if (err) {
        console.error("Unable to create table. Error JSON:", JSON.stringify(err, null, 2));
    } else {
        console.log("Created table. Table description JSON:", JSON.stringify(data, null, 2));
    }
})

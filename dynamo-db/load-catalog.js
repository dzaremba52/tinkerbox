// load-catalog.js
const AWS = require("aws-sdk");
const fs = require('fs');
AWS.config.update({
    region: "us-east-1",
    endpoint: "http://localhost:8000"
});

var docClient = new AWS.DynamoDB.DocumentClient();

let parts = JSON.parse(fs.readFileSync('catalog-data.json','utf8'));

parts.forEach((part => {
    var params = {
        TableName: "PartsCatalog",
        Item: {
            "id": part.id,
            "group": part.group,
            "name": part.name,
            "description": part.description,
            "type" : part.type,
            "size" : part.size,
            "radius" : part.radius,
            "dimension" : part.dimension,
            "className": part.className,
            "fields": part.fields,  
	        "smallImage" : part.smallImage
        }
    };
docClient.put(params, function(err, data) {
       if (err) {
           console.error("Unable to add part", part.name, ". Error JSON:", JSON.stringify(err, null, 2));
       } else {
           console.log("PutItem succeeded:", part.name);
       }
    }); 
}))



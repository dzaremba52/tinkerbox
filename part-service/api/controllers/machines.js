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

// docker root
//endregionconst loaderRoot = '/var/lib/machines'

const loaderRoot = '../machines'

var getAll = function (req, res) {
    let group = "";
    if (res.query && res.query.group) {
        group = req.query.group;
    }
    const params = {
        TableName: "Machines"
    };

    let prom = docClient.scan(params).promise();
    prom.then(data => {
        //console.log(data);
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


var addMachine = function (req, res) {

    let now = Date();
    let date = now.substring(4, 24);
    req.body.created = date;
    //console.log('addMachine', req.body);
    const params = {
        TableName: "Machines",
        Item: req.body
    }
    //console.log(typeof (req.body))
    let user = req.body['userId'];
    //console.log(user);
    if (user == null) {
        res.status(400).json(JSON.stringify('Missing userId'));
        return;
    }
    let mname = req.body.machineName;
    if (mname == null) {
        res.status(400).json(JSON.stringify('Missing machineName'));
        return;
    }
    docClient.put(params).promise()
        .then(data => {
            // console.log('put data',data);
            let resp = { Status: "OK", userId: user, machineName: mname };
            res.status(200).json(resp),
                error => {
                    res.status(500).json(JSON.stringify(error));
                };
        }).catch(function (err) {
            console.log("put error", err);
            res.status(400).json(JSON.stringify(err));

        })
}

var getMachine = function (req, res) {
    const user = req.params.userId;
    const mname = req.params.machineName;
    //console.log('getMachine', user, mname);
    const params = {
        TableName: "Machines",
        KeyConditionExpression: 'userId = :u AND machineName = :m',
        ExpressionAttributeValues: {
            ':u': user,
            ':m': mname
        }
    }
    docClient.query(params).promise()
        .then(data => {
            if (data.Count == 0) {
                throw ("Not Found");
            } else {
                //console.log(data);
                //console.log(data.Items[0]);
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
var getMachinesForUser = function (req, res) {
    const user = req.params.userId;
    const params = {
        TableName: "Machines",
        KeyConditionExpression: 'userId = :u',
        ExpressionAttributeValues: {
            ':u': user,
        }
    }
    docClient.query(params).promise()
        .then(data => {
            if (data.Count == 0) {
                throw ("Not Found");
            } else {
                //   console.log("data", data);
                // console.log(data.Items[0]);
                res.status(200).json(data),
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
var getMachineNames = function (req, res) {
    const user = req.params.userId;
    //console.log('getMachinesNames', user);
    const params = {
        TableName: "Machines",
        KeyConditionExpression: 'userId = :u',
        ExpressionAttributeValues: {
            ':u': user,
        }
    }
    docClient.query(params).promise()
        .then(data => {
            if (data.Count == 0) {
                throw ("Not Found");
            } else {
                // console.log("data", data.Items);
                let names = [];
                for (let i in data.Items) {
                    let m = data.Items[i];
                    //console.log(m)
                    let l = (m.parts == undefined) ? 0 : m.parts.length;
                    let item = { userId: m.userId, machineName: m.machineName, created: m.created, count: l , image: m.image};
                    //console.log(item)
                    names.push(item);
                }
                let result = { Items: names, Count: names.length };
                res.status(200).json(result),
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
var deleteMachine = function (req, res) {
    const user = req.params.userId;
    const mname = req.params.machineName;
    console.log('deleteMachine', user, mname);
    const params = {
        TableName: "Machines",
        Key: {
            'userId': user,
            'machineName': mname
        }
    }
    docClient.delete(params).promise()
        .then(data => {
            console.log(data);
            let resp = { Status: "OK", userId: user };
            res.status(200).json(resp),
                error => {
                    res.status(500).json(JSON.stringify(error));
                };
        })
        .catch(function (err) {
            console.log("Delete error", err);
            res.status(400).json(JSON.stringify(err));
        })


};
var downloadMachine = function (req, res) {
    const user = 'foo';
    const mname  = req.params.machineName;
    const folder = req.params.folder;
    // docker
    //const fname = mname.includes('/') ? '/var/lib/machines/'+mname : '/var/lib/machines/' + folder + '/' + mname
    const fname = mname.includes('/') ? '../machines/'+mname : '../machines/' + folder + '/' + mname
    console.log('download ', fname);
    fs.readFile(fname, 'utf8', function (err, data) {
        if (err) throw err;
        console.log('download success');
        let resp = { Status: "OK", userId: user, machine: JSON.parse(data) };
        res.status(200).json(resp);
    });

}
var listLoaders = function (req, res) {
    console.log("listLoaders from ", loaderRoot);
    const user = 'foo';

    let loaders = [];
    fs.readdirSync(loaderRoot).forEach(dir => {
        console.log('directory', dir);
        let file = loaderRoot + '/'+dir;
        if (fs.statSync(file).isDirectory()) {
            fs.readdirSync(file).forEach(f => {
                let item = { directory: dir, filename: f };
                loaders.push(item);
                console.log(item);
            })
        }
    });
    console.log("number of loaders", loaders.length);
    let result = { files: loaders };
    res.status(200).json(result);
}

module.exports = {
    getAll: getAll,
    addMachine: addMachine,
    getMachine: getMachine,
    deleteMachine: deleteMachine,
    getMachinesForUser: getMachinesForUser,
    getMachineNames: getMachineNames,
    downloadMachine: downloadMachine,
    listLoaders: listLoaders
};

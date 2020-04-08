# tinkerbox
This is the description
# development setup
To setup a development environment we need to do these things:
* Run the docker dynamodb image
* Create and populate the dynamodb
* Start the part service
* Start the UI

#### Dynamodb
Use this command to start the docker image
```
docker run -p 8000:8000 amazon/dynamodb-local
```
#### Create and Populate table
Go to the dynamo-db directory
```
cd ~/tinkerbox/dynamo-db
npm run create-catalog
npm run load-catalog
```

#### Part Service
To start the part service go to the part-service directory and start the node server
```
cd ~/tinkerbox/part-service
npm start
```
#### Start the UI
To start to UI cd to the ui dictory and start the ui
```
cd ~/tinkerbox/tinkerbox-ui
npm start
```

# tinkerbox
This is the description
# Modules
Tinkerbox is compose of the following modules.
* dynamo-db
* part-service
* tinkerbox-ui


#### Dynamodb
Contains code to create and load the tables.
Dynamodb can be started usinmg the docker-compose file as described below or use this command to start the docker image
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
The part service contains the code to provide the REST api for accessing the tables.
It can be built into a docker container
```
cd ~/tinkerbox/part-service
./docker-build.sh
```

To start the part service outside of docker,  go to the part-service directory and start the node server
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
#### Docker-compose
To start the part-service and dynamodb containers:
```
cd ~/tinkerbox
docker-compose
```

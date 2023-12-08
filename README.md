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

# QuickStart
## I. Just to work on the UI
If you are just doing work on the UI then you can run the DB and Service components in docker, using docker-compose.
Follow these two steps

##### 1. Docker-compose
To start the part-service and dynamodb containers:
```
cd ~/tinkerbox
docker-compose up
```
##### 2. Start the UI
To start the UI, 
```
cd ~/tinkerbox/tinkerbox-ui
sudo npm start
```
## II. Working on multiple components
If you are working on multiple components, then they must be started seperately
##### 1. Start the DynamoDB
To star the dynamo DB by itself
```
cd ~/tinkerbox/dynamo-db
docker-compose -f just-dynamo-docker-compose.yml up
```
##### 2. Start the part service
To start the part service separately
```
cd ~.tinkerbox/part-service
npm-start
```
##### 3. Start the UI as above


## Query the dynamo db
The server is listening on port 3000. All api calls start with /api

localhost:3000/api/users

localhost:3000/api/machines


#### Windows
Currently all under tk-code/BRANCH_NAME


From a git bash window
cd ~\dynammodb

java -Djava.library.path=./DynamoDBLocal_lib -jar DynamoDBLocal.jar -sharedDb -dbPath ./tkdb

To confirm
aws dynamodb list-tables --endpoint-url http://localhost:8000


##### 2. Start the part service
To start the part service separately
```
cd ~.tinkerbox/part-service
npm start
```
##### 3. Start the UI as above
May need npm install first 
npm install --save-dev @angular-devkit/build-angular

cd ~.tinkerbox/gnui

npm start


## Query the dynamo db
The server is listening on port 3000. All api calls start with /api

localhost:3000/api/users

localhost:3000/api/machines


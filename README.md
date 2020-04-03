# tinkerbox
This is the description
# development setup
To setup a development environment we need to do these things:
* Run the docker dynamodb image
* Start the part service
* Start the UI

## Dynamodb
Use this command to start the docker image
```
docker run -p 8000:8000 amazon/dynamodb-local
```

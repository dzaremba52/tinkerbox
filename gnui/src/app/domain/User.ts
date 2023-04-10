class User {
    userId : string;
    name : string;
    email: string;
    roles: string;
    created : string;
    loadMachine : boolean;
    loadModel : boolean;
    machineName: string;
    modelName: string;
    showGrid: boolean;
    showAxis: boolean;
    defaultCatalog: string;
    constructor() {

    }

    static fromObject(data : object) : User{

        let user = new User();
        user.name = data['name'];
        user.email = data['email'];
        user.roles = data['roles'];
        user.userId = data['userId'];
        user.created = data['created'];
        user.machineName = data['machineName'];
        user.modelName = data['modelName'];
        user.loadMachine = data['loadMachine'];
        user.loadModel = data['loadModel'];
        user.showGrid = data['showGrid'];
        user.showAxis = data['showAxis'];
        user.defaultCatalog = data['defaultCatalog'];
        return user;
    }
}

export {User}
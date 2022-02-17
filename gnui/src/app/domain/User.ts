class User {
    userId : string;
    name : string;
    email: string;
    roles: string;
    created : string;
    loadMachine : boolean;
    loadFile : boolean;
    machineName: string;
    fileName: string;
    showGrid: boolean;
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
        user.fileName = data['fileName'];
        user.loadMachine = data['loadMachine'];
        user.loadFile = data['loadFile'];
        user.showGrid = data['showGrid'];
        return user;
    }
}

export {User}
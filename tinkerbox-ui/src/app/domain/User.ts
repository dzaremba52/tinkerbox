class User {
    userId : String;
    name : String;
    email: String;
    roles: String;
    created : String;
    machineToLoad: String;

    constructor() {

    }

    static fromObject(data : object) : User{

        let user = new User();
        user.name = data['name'];
        user.email = data['email'];
        user.roles = data['roles'];
        user.userId = data['userId'];
        user.created = data['created'];
        user.machineToLoad = data['machineToLoad'];
        return user;
    }
}

export {User}
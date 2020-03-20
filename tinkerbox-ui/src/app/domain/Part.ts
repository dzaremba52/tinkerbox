class Part {
    private readonly name : string;
    private description : string;
    private smallImage : string;

    constructor(name : string) {
        this.name = name;
    }

    getName() : string {
        return this.name;
    }
    
}

export {Part}
    
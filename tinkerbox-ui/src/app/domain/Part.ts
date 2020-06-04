class Part {
    name : string;
    description : string;
    partId : string;
    group: string;
    smallImage : string;  
    type : string;
    size : number;
    color : string;
    position : number[] = [0,0,0];

    constructor() {
        this.position = [0,0,0];
    }
};

interface Catalog {
    Items : [Part];
}
export {Part, Catalog}
    
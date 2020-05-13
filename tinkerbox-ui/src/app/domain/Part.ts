class Part {
    name : string;
    description : string;
    partId : string;
    group: string;
    smallImage : string;  
    type : string;
    size : number;
}

interface Catalog {
    Items : [Part];
}
export {Part, Catalog}
    
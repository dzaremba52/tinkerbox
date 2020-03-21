class Part {
    name : string;
    description : string;
    partId : string;
    group: string;
    smallImage : string;  
}

interface Catalog {
    Items : [Part];
}
export {Part, Catalog}
    
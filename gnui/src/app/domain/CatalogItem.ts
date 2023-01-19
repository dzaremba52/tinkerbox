import {FieldDefinition} from "../../k2/part/partdef"
class CatalogItem {
    name : string;
    description : string;
    id : string;
    className: string;
    fields: FieldDefinition[];
    group: string;
    subType : string;
    smallImage : string;  
    type : string;
    dimension : number[];
    alt1 : number[];
    alt2 : number[];
    textureFile : string;
    color : string = "010101";
    position : number[] = [0,0,0];
    rotation : number[] = [0,0,0];
    locked: boolean = false;
    constructor() {
        
    }
};

interface Catalog {
    Items : [CatalogItem];
}
export {CatalogItem , Catalog}
    
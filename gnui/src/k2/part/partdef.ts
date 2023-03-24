import { PartType } from "./part";

class PartDefinition {
    name : string;
    partType: PartType;
    className: string;
    fields: FieldDefinition[];
    constructor(name: string, type: PartType, className: string, fields: FieldDefinition[]) {
        this.name = name;
        this.partType = type;
        this.className = className;
        this.fields = fields;

    }
}
enum FieldType{
    STRING,
    NUMBER_INT,
    NUMBER_FLOAT,
    COLOR3
}
class FieldDefinition {
    name: string;
    type: FieldType;
    value: string;
    htmlId: string;
    constructor(name: string, type: FieldType, value: string, htmlId : string) {
        this.name = name;
        this.type = type;
        this.value = value;
        this.htmlId = htmlId;
    }
}


export {PartDefinition,FieldType, FieldDefinition}
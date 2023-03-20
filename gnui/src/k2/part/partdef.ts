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
    label: string;
    type: FieldType;
    value: string;
    constructor(label: string, type: FieldType, value: string) {
        this.label = label;
        this.type = type;
    }
}


export {PartDefinition,FieldType, FieldDefinition}
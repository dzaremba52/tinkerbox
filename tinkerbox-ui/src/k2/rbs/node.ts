export class Nodes {
    data : any;
    child : Nodes;
    parent : Nodes;
    constructor(data : any) {
        this.data = data;
        this.child = null;
    }
    addChild(n : Nodes) {
        n.parent = this;
        this.child = n;
        return n;
    }
}
export class TwoNodes {
    node1 : Nodes;
    node2 : Nodes;
}
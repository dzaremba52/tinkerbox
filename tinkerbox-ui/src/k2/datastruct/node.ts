class Node {
    data : any;
    children : Node[];
    parent : Node;
    constructor(data : any) {
        this.data = data;
        this.children = [];
        this.parent = null;
    }
    addChild(n : Node) {
        n.parent = this;
        this.children.push(n);
        return n;
    }
}

export {Node}

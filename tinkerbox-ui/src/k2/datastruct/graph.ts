import {Node} from './node'
class Graph {

    root: Node;
    lineEnds: Node[];
    cursor : Node;
    constructor() {
        this.root = null;
        this.lineEnds = [];
    }

    appendNode(n : Node, line : number) {
        if (this.root == null) {
            this.root = n;
            this.lineEnds.push(n);
        } else {
            let e = this.lineEnds[line];
            e.addChild(n);
            n.parent = e;
            this.lineEnds[line] = n;
        }
    }

    reset() {
        this.cursor = this.root;
    }
    hasNext(line : number) : boolean {
        return this.cursor != null;
    }
    next(line : number) : Node {
        let n = this.cursor;
        this.cursor = n.children[line];
        return n;
    }

}

export {Graph}
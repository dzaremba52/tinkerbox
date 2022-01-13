import {Nodes} from '../node'
import {Segment} from '../segments/segment'
class Path {
    root : Nodes = null;
    tail : Nodes = null;
    constructor() {

     }

    setStart(start : Segment) {
        this.root = new Nodes(start);
        this.root.parent = null;
        this.tail = this.root;
    }

    appendSegment(s : Segment) {
        if (this.isEmpty()) {
            this.setStart(s)
        } else {
            let node = new Nodes(s);
            node.parent = this.tail;
            this.tail.addChild(node);
            this.tail = node;
        }
    }
     isEmpty() : boolean {
         return this.root == null
     }
}

export {Path}
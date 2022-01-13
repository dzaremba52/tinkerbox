import * as BABYLON from 'babylonjs';

class CreateSTL {
    static exportSTL(name : String, meshes : BABYLON.Mesh[]) : string {
    var output = 'solid '+name+'\r\n';
     for (var j = 0; j < meshes.length; j++) {
        let mesh = meshes[j];
        var vertices = mesh.getVerticesData(BABYLON.VertexBuffer.PositionKind);
        var indices = mesh.getIndices();	
             for(var i = 0; i<indices.length; i+=3){
            var id = [indices[i]*3,indices[i+1]*3,indices[i+2]*3];
            var v = [
            new BABYLON.Vector3(vertices[id[0]], vertices[id[0]+1], vertices[id[0]+2]),
            new BABYLON.Vector3(vertices[id[1]], vertices[id[1]+1], vertices[id[1]+2]),
            new BABYLON.Vector3(vertices[id[2]], vertices[id[2]+1], vertices[id[2]+2])
                    ];
            var p1p2 = v[0].subtract(v[1]); 		
            var p3p2 = v[2].subtract(v[1]); 
            var n = (BABYLON.Vector3.Cross(p1p2, p3p2)).normalize();
            n.x=1;n.y=0;n.z=0;
            output+='facet normal '+n.x+' '+n.y+' '+n.z+'\r\n';
            output+='\touter loop\r\n';
            output+='\t\tvertex '+v[0].x+' '+v[0].y+' '+v[0].z+'\r\n';
            output+='\t\tvertex '+v[1].x+' '+v[1].y+' '+v[1].z+'\r\n';
            output+='\t\tvertex '+v[2].x+' '+v[2].y+' '+v[2].z+'\r\n';		
            output+='\tendloop\r\n';
            output+='endfacet\r\n';
        }
    }      
	output = output + 'endsolid ' + name;
    console.log(output);  
    return output;  
    }
}

export {CreateSTL};
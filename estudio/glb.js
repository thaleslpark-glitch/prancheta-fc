// Leitor mínimo de GLB (glTF 2.0 binário): malha com esqueleto, texturas embutidas.
async function lerGLB(buf){
 const T3=THREE,dv=new DataView(buf);let o=12,g,bin;
 while(o<buf.byteLength){const len=dv.getUint32(o,true),ty=dv.getUint32(o+4,true),c=buf.slice(o+8,o+8+len);if(ty===0x4E4F534A)g=JSON.parse(new TextDecoder().decode(c));else bin=c;o+=8+len}
 const TY={5126:Float32Array,5123:Uint16Array,5125:Uint32Array,5121:Uint8Array,5122:Int16Array,5120:Int8Array},NC={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
 const acc=i=>{const a=g.accessors[i],bv=g.bufferViews[a.bufferView],T=TY[a.componentType],n=NC[a.type],es=T.BYTES_PER_ELEMENT,off=(bv.byteOffset||0)+(a.byteOffset||0),st=bv.byteStride||n*es;
  let arr;if(st===n*es)arr=new T(bin.slice(off,off+a.count*n*es));else{arr=new T(a.count*n);const src=new DataView(bin);const get={5126:'getFloat32',5123:'getUint16',5125:'getUint32',5121:'getUint8',5122:'getInt16',5120:'getInt8'}[a.componentType];for(let k=0;k<a.count;k++)for(let j=0;j<n;j++)arr[k*n+j]=src[get](off+k*st+j*es,true)}
  return new T3.BufferAttribute(arr,n,!!a.normalized)};
 const texs=await Promise.all((g.textures||[]).map(async t=>{const im=g.images[t.source],bv=g.bufferViews[im.bufferView],b=new Blob([bin.slice(bv.byteOffset||0,(bv.byteOffset||0)+bv.byteLength)],{type:im.mimeType});const bmp=await createImageBitmap(b,{imageOrientation:'none'});const tx=new T3.Texture(bmp);tx.flipY=false;tx.colorSpace=T3.SRGBColorSpace;tx.wrapS=tx.wrapT=T3.RepeatWrapping;tx.needsUpdate=true;return tx}));
 const mats=(g.materials||[]).map(m=>{const p=m.pbrMetallicRoughness||{},c=p.baseColorFactor||[1,1,1,1];const mt=new T3.MeshStandardMaterial({name:m.name||'',color:new T3.Color(c[0],c[1],c[2]),roughness:p.roughnessFactor??.8,metalness:0,side:m.doubleSided?T3.DoubleSide:T3.FrontSide});
  if(p.baseColorTexture)mt.map=texs[p.baseColorTexture.index];if(m.normalTexture){mt.normalMap=texs[m.normalTexture.index];mt.normalMap.colorSpace=T3.NoColorSpace}
  if(m.alphaMode==='BLEND'||/hair|brow|lash|short|eye/i.test(mt.name)){mt.alphaTest=.45;mt.transparent=false;mt.side=T3.DoubleSide}return mt});
 const juntas=new Set();(g.skins||[]).forEach(s=>s.joints.forEach(j=>juntas.add(j)));
 const nos=g.nodes.map((n,i)=>{const ob=juntas.has(i)?new T3.Bone():new T3.Group();ob.name=n.name||'';if(n.matrix){new T3.Matrix4().fromArray(n.matrix).decompose(ob.position,ob.quaternion,ob.scale)}else{if(n.translation)ob.position.fromArray(n.translation);if(n.rotation)ob.quaternion.fromArray(n.rotation);if(n.scale)ob.scale.fromArray(n.scale)}return ob});
 g.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>nos[i].add(nos[c])));
 const raiz=new T3.Group(),cena=g.scenes[g.scene||0];cena.nodes.forEach(i=>raiz.add(nos[i]));
 const malhas=[];
 g.nodes.forEach((n,i)=>{if(n.mesh==null)return;g.meshes[n.mesh].primitives.forEach(pr=>{const ge=new T3.BufferGeometry(),A=pr.attributes;ge.setAttribute('position',acc(A.POSITION));if(A.NORMAL!=null)ge.setAttribute('normal',acc(A.NORMAL));if(A.TEXCOORD_0!=null)ge.setAttribute('uv',acc(A.TEXCOORD_0));
  if(A.JOINTS_0!=null){ge.setAttribute('skinIndex',acc(A.JOINTS_0));ge.setAttribute('skinWeight',acc(A.WEIGHTS_0))}if(pr.indices!=null)ge.setIndex(acc(pr.indices));if(A.NORMAL==null)ge.computeVertexNormals();
  const mt=pr.material!=null?mats[pr.material]:new T3.MeshStandardMaterial();const me=n.skin!=null?new T3.SkinnedMesh(ge,mt):new T3.Mesh(ge,mt);me.name=(n.name||'')+'/'+mt.name;me.userData.skin=n.skin;me.castShadow=true;nos[i].add(me);malhas.push(me)})});
 raiz.updateMatrixWorld(true);
 malhas.forEach(me=>{if(me.userData.skin==null)return;const s=g.skins[me.userData.skin],ib=s.inverseBindMatrices!=null?acc(s.inverseBindMatrices).array:null;const bones=s.joints.map(j=>nos[j]),inv=s.joints.map((j,k)=>ib?new T3.Matrix4().fromArray(ib,k*16):new T3.Matrix4());me.geometry.applyMatrix4(me.matrixWorld);me.geometry.computeBoundingSphere();raiz.attach(me);me.position.set(0,0,0);me.quaternion.identity();me.scale.set(1,1,1);me.updateMatrixWorld(true);me.bind(new T3.Skeleton(bones),me.matrixWorld)});
 const ossos={};nos.forEach(o=>{if(o.isBone)ossos[o.name]=o});
 return{raiz,ossos,malhas,g}}

import * as T from 'three/webgpu'
const palette=[0xf6722d,0xffc649,0xfff1d4,0xda5526]
const tau=Math.PI*2
// Rings run from snout to tail root. Height and width narrow toward the peduncle.
const profile=[[.69,.035,.04],[.62,.145,.136],[.49,.214,.195],[.32,.25,.241],[.13,.266,.246],[-.08,.235,.21],[-.29,.171,.153],[-.5,.11,.092],[-.65,.067,.052]]
export function koi(index){
 const root=new T.Group(),color=palette[index%4],N=16
 const geom=new T.BufferGeometry(),xyz=new T.BufferAttribute(new Float32Array(profile.length*N*3),3)
 geom.setAttribute('position',xyz)
 const faces=[],colors=[]
 profile.forEach(([x],i)=>{
  for(let j=0;j<N;j++){
   const a=i*N+j,b=i*N+(j+1)%N
   if(i)faces.push(a-N,b-N,a,b-N,b,a)
   const patch=(i===3||i===6)&&Math.sin(j*tau/N)>.02
   new T.Color(patch?(index%4===2?0xef5e25:0xffebc5):color).toArray(colors,a*3)
  }
 })
 geom.setIndex(faces);geom.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const skin=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
 root.add(skin)
 const finMat=new T.MeshStandardMaterial({color:index%4===1?0xe8901c:0xe56229,side:T.DoubleSide})
 function fin(points,indices){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(indices);g.computeVertexNormals()
  const m=new T.Mesh(g,finMat);root.add(m);return m
 }
 // Forked caudal fin, thin in the lateral direction.
 const tail=fin([0,.07,0,-.49,.39,0,-.34,0,0,-.49,-.39,0,0,-.07,0],[0,1,2,0,2,4,4,2,3])
 const dorsal=fin([.2,.21,0,-.11,.42,0,-.39,.12,0],[0,1,2])
 const fins=[]
 for(const s of [-1,1]){
  const eye=new T.Mesh(new T.SphereGeometry(.052,10,8),new T.MeshStandardMaterial({color:0x162f3a}))
  eye.position.set(.49,.082,.174*s);root.add(eye)
  const p=fin([0,0,0,-.18,.05,s*.3,-.34,0,s*.33,-.21,0,0],[0,1,2,0,2,3])
  p.position.set(.22,0,s*.18);fins.push(p)
 }
 const scale=.88+.045*(index%4);root.scale.setScalar(scale)
 function pose(f){
  root.position.set(f.x,.395+.027*Math.sin(f.phase*.38),f.z)
  root.rotation.order='YXZ';root.rotation.y=-f.heading;root.rotation.x=.12*f.turn
  const bend=u=>u*u*(.167*Math.sin(f.phase-u*4.1)+f.turn*.035)
  profile.forEach(([x,h,w],i)=>{
   const u=i/(profile.length-1),z=bend(u)
   for(let j=0;j<N;j++){
    const a=j*tau/N
    xyz.setXYZ(i*N+j,x,h*Math.sin(a),z+w*Math.cos(a))
   }
  })
  xyz.needsUpdate=true;geom.computeVertexNormals()
  tail.position.set(-.65,0,bend(1))
  tail.rotation.y=.69*Math.sin(f.phase-4.9)+.14*f.turn
  tail.rotation.x=.16*Math.sin(f.phase-4)
  dorsal.position.z=bend(.55)
  fins.forEach((m,i)=>m.rotation.x=(i?1:-1)*(.16+.38*Math.sin(f.phase*.75)))
 }
 return {root,pose,finMeshes:[tail,dorsal,...fins]}
}

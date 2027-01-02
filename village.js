// Angles clockwise from north. The gap to the west keeps the water path open.
export const homes=[
 ['Pottery',-54,6.85,3.34,2.65,2.25,.48,0xac4934,0xffdfac],
 ['Bakehouse',-15,7.1,3.75,3.15,2.54,.64,0x265e66,0xffedc5],
 ['Weaver’s loft',25,6.85,3.02,2.75,3.65,.78,0xad4332,0xf2c08c],
 ['Pear cottage',65,6.95,3.64,2.52,2.08,.4,0x607d47,0xffecbf],
 ['Boathouse',108,7.05,3.95,3.34,2.28,.53,0x375774,0xf6d7a6]
].map(([name,deg,r,w,d,h,pitch,roof,wall])=>{
 const a=deg*Math.PI/180,yaw=-a
 const x=10+r*Math.sin(a),z=-3-r*Math.cos(a)
 return {name,x,z,yaw,r,w,d,h,pitch,roof,wall}
})

// Preparing and plating keep the oldest meal reserved until service.
export function mealRequest(index,served,queue,stage){
 const slot=index-served
 if(slot<0)return {status:'Served',basket:'away'}
 const meal=queue[slot]
 if(!meal)return {status:'Needs food',basket:'empty'}
 return {status:slot?'Reserved':['Reserved next','Preparing','Plated'][stage],basket:'full',source:meal.source}
}

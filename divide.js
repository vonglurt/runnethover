import {deckTop} from './freight.js'
// Axial uplift branches from the northern watershed. The southern end
// follows the cape's older coastline. Low saddles carry the foot roads.
const {sin,cos,abs,max,min}=Math
const ease=t=>{const u=min(1,max(0,t));return u*u*(3-2*u)}
export const cityShift=34
export const crest=z=>36+3*sin(z*.13)+58*ease((z-23)/49)
export const saddle=x=>4+2.1*sin((x-20)*.18)
// Pond bend ends at x=22.82. Ease the first and last metre so the
// walker leaves the timber level and reaches the saddle on level ground.
export function windGrade(x){
 const d=min(14,max(0,x-23))
 const run=d<1?d*d/2:d>13?13-(14-d)**2/2:d-.5
 return deckTop+(4.5-deckTop)*run/13
}
export const farmGap=-20
export function divide(x,z,old){
 if(z< -66||z>103)return old
 let y=old
 // Broad eastern coastal bench and alluvial floor below the western farms.
 if(x>74&&z>-40){
  const bay=34*ease((z-19)/36)+10*ease((-z-17)/18)
  const edge=152+3*sin(z*.2)+1.5*cos(z*.41)-bay-x
  y=max(y,-1.25+1.25*ease(edge/9)*ease((z+40)/11)*ease((70-z)/15))
 }
 if(x< -90&&z> -48&&z<0){
  const edge=145+4*cos(z*.2)+x-8*ease((z+31)/17)
  y=max(y,-1.25+1.25*ease(edge/10)*ease((z+48)/14)*ease(-z/11))
 }
 if(x< -54&&z>20){
  const flat=ease(min(z-20,55-z,x+108,-54-x)/6)
  y+=(0-y)*flat
 }
 const u=x-crest(z)
 const shoulder=20+3*sin(z*.18)
 const edge=ease((shoulder-abs(u))/shoulder)
 if(edge>0){
  const crags=3*sin(.52*z+.19*x)+2*sin(x*.64-z*.23)+cos(z*1.03+x*.49)
  const peak=31+7*cos(z*.23)+6*sin(z*.32)+crags
  const pass=ease((abs(z-saddle(x))-2.2)/10)
  const h=(4.5+(peak-4.5)*pass)*edge*ease((z+66)/27)*ease((100-z)/30)
  // Let the uplift die away below sea level toward the southern headland.
  const shore=ease((100-z-.035*u*u+1.4*cos(x*.33))/9)*ease((shoulder-abs(u))/5)
  // The short spur beside the fish pond used to rival the highlands.
  // Keep the Wind pass and cistern sill, taper into the southern spine.
  const spur=ease((z-8)/10)*ease((46-z)/15)*ease((x-19)/9)*ease((62-x)/14)
  y=max(y,h*(1-2*spur/3)-1.25*(1-shore))
 }
 // A shorter spur separates the southern fields from the settlement.
 if(x> -30&&x<44){
  const axis=20+1.1*sin(x*.24)
  const gap=ease((abs(x-farmGap)-2)/8)
  const width=5.4+sin(x*.28)
  const foothill=(11+3*sin(x*.57)+1.8*cos(x*.95))*ease(1-abs(z-axis)/width)
  // Reduce the riverbank ridge over the bean fields, blending back
  // into Mill gap and the main divide without lowering either crest.
  const beanBank=ease((x+22)/8)*ease((46-x)/10)
  y=max(y,foothill*gap*ease((x+30)/5)*(1-2*beanBank/3))
 }
 return y
}

// Distances in island cells. The central lane joins both loops to the farm belt.
export const stops=[
 ['South cape',0,91,2.08],
 ['Willow Lake',-34,89,1.06],
 ['Grass oval',34,89,.99],
 ['South stable',0,69,.43],
 ['Tide pools',-45,124,.65],
 ['Pine ranch',-7,141,.62],
 ['River beach',-2,153,.66],
 ['Forest ridge',24,140,.85]
]
export function cape(x,z){
 if(z<55)return
 const edge=Math.hypot(Math.max(0,Math.abs(x)-42),z-88)
 if(edge>=41)return
 const lake=Math.hypot((x+34)*.87,z-89)
 const shore=lake+1.35*Math.sin(x*.27)+.87*Math.cos(z*.44)
 const oval=Math.hypot(Math.max(0,Math.abs(x-34)-10),z-89)
 const lane=Math.abs(x)<2.5&&z<=90||Math.abs(z-89)<2.5&&x>=-7&&x<=8
 if(shore<17)return [ -.5,shore<13?0x258da9:0x48babc ]
 if(shore<19)return [0,0xf2d58b]
 if(lane||Math.abs(lake-24)<2.2||Math.abs(oval-16)<2.5)return [0,0xdfae68]
 if(oval<16)return [0,Math.floor(x/5)%2?0x77ae55:0x80b75b]
 if(edge<31)return [0,0x97bc64]
}

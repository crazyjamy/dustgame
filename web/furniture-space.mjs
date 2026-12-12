// Each entry unlocks one additional functional furniture slot.
// Decorative mobiles, themes and ornaments never consume a slot.
const unlocks=[1,1,2,4,6,8,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,90,100];
export const furnitureLimit=level=>unlocks.filter(min=>min<=level).length;
export const placedCount=s=>(s.decorations?.length??0)+(s.starTrips?.placed?.filter(Boolean).length??0);
export const hasFurnitureSpace=s=>placedCount(s)<furnitureLimit(s.roomLevel??1);
export const nextFurnitureLevel=s=>unlocks[furnitureLimit(s.roomLevel??1)];

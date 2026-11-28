const G=(list,bg)=>k=>{solid(bg||'ice'); const n=Math.ceil(Math.sqrt(list.length)); list.forEach((f,i)=>at(1000/n*(i%n+.5),1000/n*(Math.floor(i/n)+.5),2.6/n,f));};
const TESTS = [
 ['xmas', G([()=>gift({dots:'gold'}),()=>ornament(),()=>ornament({style:'stripe',c:'blue',bands:['snow','sky']}),candyCane,()=>stocking({pat:'snow'}),()=>xtree({garland:'gold'}),()=>wreath(),()=>bell(),()=>candle()])],
 ['xmas2', G([()=>snowflake(),()=>snowman(),()=>penguin({scarf:'red',hat:'red'}),()=>mitten('red','snow','snow'),()=>mug(),()=>gingerbreadMan(),()=>gingerHouse(),()=>reindeer(),santa])],
 ['kw', G([()=>kinara(),()=>unityCup(),()=>fruitBasket(),()=>sleigh(),()=>ghost('snow',{cheeks:true}),()=>bat(),()=>witchHat(),()=>cauldron(),candyCorn])],
 ['hall', G([()=>{spiderWeb(0,0,100);spider()},()=>hauntedHouse(),()=>broom(),()=>turkey(),()=>pie({lattice:true}),()=>cornucopia(),scarecrow,()=>pilgrimShip(),()=>egg()])],
 ['east', G([()=>egg({style:1}),()=>egg({style:2}),()=>egg({style:3}),()=>egg({style:4}),()=>basket({eggs:[{},{style:1,c:'mint'},{style:2},{style:3,c:'lemon'}]}),lamb,()=>shamrock(),()=>horseshoe(),potOfGold])],
 ['spr', G([()=>topHat('green','gold',{buckle:'gold'}),()=>umbrella(),()=>kite(),()=>birdhouse(),()=>wateringCan(),()=>nest(),()=>{usFlag(-120,-80,240,160,12)},()=>firework(),()=>{bunting(-120,120,-60,60,6,['red','snow','blue'],['blue','snow'])}])],
 ['sum', G([()=>libertyBell(),()=>iceCream(),()=>popsicle(),()=>watermelon(),()=>beachUmbrella(),()=>beachBall(),()=>sailboat(),()=>lighthouse(),()=>sandcastle()])],
 ['sum2', G([()=>crab(),()=>lemonade(),()=>teapot(),()=>teacup(),()=>vase(),()=>sunHat(),()=>necktie(),()=>grill(),()=>picnicBasket()])],
 ['misc', G([()=>balloon(),()=>partyHat(),()=>champagne(),()=>clockFace(),()=>dove(),()=>house({tiles:'crimson'}),()=>barn(),()=>cabin({snow:true}),()=>church()])],
 ['misc2', G([()=>globe(),()=>hotAirBalloon(),()=>juneteenthStar({burst:'blue'}),()=>{papelPicado(-120,120,-60,4,['pink','teal','yellow','orange'])},()=>heartBox(),()=>envelope(),()=>teddy(),()=>cupcake(),()=>lovebirds()])],
 ['misc3', G([()=>cupidArrow(),()=>lockKey(),groundhog,()=>{quiltBlock(-100,-100,100,0,'red','blue');quiltBlock(0,-100,100,1,'red','blue');quiltBlock(-100,0,100,2,'red','blue','gold');quiltBlock(0,0,100,3,'red','blue')},()=>{kentePattern(-100,-100,200,200,.5,['gold','green','red','black'])},()=>schoolhouse()])],
];

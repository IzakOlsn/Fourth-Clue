/* Each clue is [clue text, answer, ...other accepted answers].
   One puzzle runs per day, in this order, starting on LAUNCH. After the last one the list starts over,
   so keep adding puzzles to the END. Reordering or removing one changes the puzzle on days already played. */
export const LAUNCH=[2026,12,23]; /* the day puzzle 1 runs: year, month, day */

export const PUZZLES=[
 {word:'Piano',why:'A piano has keys and pedals, and comes as a grand or an upright.',clues:[
  ['They always go missing right before you leave the house','Keys','Car keys','House keys'],
  ['A thousand dollars, in slang','Grand'],
  ['The position your seat must be in for landing','Upright'],
  ['Your feet push these on a bicycle','Pedals']]},
 {word:'Moon',also:['The moon'],why:'A full moon, the moon landing, the sky’s night light, and it’s supposedly made of cheese.',clues:[
  ['How you feel after Thanksgiving dinner','Full','Stuffed'],
  ['What a photographer tells you to say','Cheese'],
  ['Plug-in glow for a kid who’s afraid of the dark','Night light'],
  ['The flat spot between two flights of stairs','Landing']]},
 {word:'Clock',why:'Clocks have hands and a face, and come in alarm and grandfather varieties.',clues:[
  ['You need two of them to clap','Hands'],
  ['Where makeup goes','Face'],
  ['The sound that sends firefighters running to the truck','Alarm','Fire alarm'],
  ['Your mom’s dad','Grandfather','Grandpa','Granddad']]},
 {word:'Coffee',why:'Black coffee, coffee beans, ground coffee and a coffee break.',clues:[
  ['The color of a judge’s robe','Black'],
  ['Jack traded his cow for some magic ones','Beans'],
  ['Lightning strikes it, and you’re standing on it','Ground','The ground'],
  ['Recess, for grown-ups at work','Break']]},
 {word:'Baseball',why:'Pitchers, bats and strikes, all on a diamond.',clues:[
  ['The birthstone for April','Diamond'],
  ['The only mammal that can truly fly','Bat'],
  ['Lemonade is served from it','Pitcher','Jug'],
  ['All ten bowling pins down in one roll','Strike']]},
 {word:'Pizza',why:'A slice of New York pizza, crust and all, ordered for delivery.',clues:[
  ['A golf shot that curves off into the trees','Slice'],
  ['The city that never sleeps','New York','New York City','NYC'],
  ['The outermost layer of the Earth','Crust'],
  ['The big event in a maternity ward','Delivery']]},
 {word:'Tree',why:'Trees have bark, a trunk and rings, and everyone has a family tree.',clues:[
  ['What a dog does when the doorbell rings','Bark'],
  ['Where the suitcases go in a car','Trunk'],
  ['Saturn’s most famous feature','Rings'],
  ['Parents, siblings and cousins, all together','Family']]},
 {word:'Snowman',why:'A carrot nose, coal eyes, a scarf and a top hat.',clues:[
  ['The orange vegetable said to help you see in the dark','Carrot'],
  ['What naughty kids find in their stockings','Coal'],
  ['A long knitted thing wrapped around your neck','Scarf'],
  ['Abraham Lincoln’s signature headwear','Top hat','Stovepipe hat','Hat']]},
 {word:'Corn',why:'Ears of corn, corn stalks, popcorn and corn mazes.',clues:[
  ['An African elephant has the biggest ones on land','Ears'],
  ['To follow someone in secret','Stalk'],
  ['What a Midwesterner calls soda','Pop'],
  ['A puzzle you can get physically lost in','Maze','Labyrinth']]},
 {word:'Guitar',why:'A guitar has a neck and strings, is played with a pick, and can be electric.',clues:[
  ['A giraffe’s longest feature','Neck'],
  ['What a puppeteer pulls','Strings'],
  ['“Blank a card, any card”','Pick'],
  ['A car that never stops at a gas pump','Electric','Electric car']]},
 {word:'Cards',also:['Playing cards','Deck of cards'],why:'A deck of cards has suits and a joker, and needs a shuffle.',clues:[
  ['The wooden platform out back where the grill lives','Deck'],
  ['Matching jacket and pants','Suit'],
  ['Batman’s grinning nemesis','Joker','The Joker'],
  ['To walk without lifting your feet','Shuffle']]},
 {word:'Book',why:'A book has a spine, a cover, pages and chapters.',clues:[
  ['Another name for your backbone','Spine'],
  ['A band playing somebody else’s song','Cover','Cover song'],
  ['To call for someone over the hospital loudspeaker','Page'],
  ['The local branch of a fraternity or club','Chapter']]}
];

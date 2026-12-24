/* Each clue is [clue text, answer, ...other ways to write that answer].
   A "~" marks a different word that also fits the clue: it costs a life, and the player is told it's close.
   One puzzle runs per day, in this order, starting on LAUNCH. After the last one the list starts over,
   so keep adding puzzles to the END. Reordering or removing one changes the puzzle on days already played. */
export const LAUNCH=[2026,12,22]; /* the day puzzle 1 runs: year, month, day */

export const PUZZLES=[
 {word:'Piano',why:'A piano has keys and pedals, and comes as a grand or an upright.',clues:[
  ['They always go missing right before you leave the house','Keys','Car keys','House keys'],
  ['A thousand dollars, in slang','Grand'],
  ['The position your seat must be in for landing','Upright'],
  ['Your feet push these on a bicycle','Pedals']]},
 {word:'Moon',also:['The moon'],why:'A full moon, the moon landing, the sky’s night light, and it’s supposedly made of cheese.',clues:[
  ['How you feel after Thanksgiving dinner','Full','~Stuffed'],
  ['What a photographer tells you to say','Cheese'],
  ['Plug-in glow for a kid who’s afraid of the dark','Night light'],
  ['The flat spot between two flights of stairs','Landing']]},
 {word:'Clock',why:'Clocks have hands and a face, and come in alarm and grandfather varieties.',clues:[
  ['You need two of them to clap','Hands'],
  ['Where makeup goes','Face'],
  ['The sound that sends firefighters running to the truck','Alarm','Fire alarm'],
  ['Your mom’s dad','Grandfather','~Grandpa','~Granddad']]},
 {word:'Coffee',why:'Black coffee, coffee beans, ground coffee and a coffee break.',clues:[
  ['The color of a judge’s robe','Black'],
  ['Jack traded his cow for some magic ones','Beans'],
  ['Lightning strikes it, and you’re standing on it','Ground','The ground'],
  ['Recess, for grown-ups at work','Break']]},
 {word:'Baseball',why:'Pitchers, bats and strikes, all on a diamond.',clues:[
  ['The birthstone for April','Diamond'],
  ['The only mammal that can truly fly','Bat'],
  ['Lemonade is served from it','Pitcher','~Jug'],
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
  ['Abraham Lincoln’s signature headwear','Top hat','Hat','~Stovepipe hat']]},
 {word:'Corn',why:'Ears of corn, corn stalks, popcorn and corn mazes.',clues:[
  ['An African elephant has the biggest ones on land','Ears'],
  ['To follow someone in secret','Stalk'],
  ['What a Midwesterner calls soda','Pop'],
  ['A puzzle you can get physically lost in','Maze','~Labyrinth']]},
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
  ['The local branch of a fraternity or club','Chapter']]},
 {word:'Shoe',why:'A shoe has a tongue, a sole and a heel, and ties with a lace.',clues:[
  ['The doctor asks you to stick it out and say “ahh”','Tongue'],
  ['The only one, like a lone survivor','Sole'],
  ['The command that keeps a dog walking right beside you','Heel'],
  ['The delicate fabric on a wedding veil','Lace']]},
 {word:'Computer',why:'A computer has a mouse, a screen and a chip, and can catch a virus.',clues:[
  ['Tom the cat never quite catches one','Mouse'],
  ['It lets the breeze in and keeps the bugs out','Screen','Window screen'],
  ['A cold is caused by one','Virus'],
  ['It gets dunked in salsa','Chip','Tortilla chip']]},
 {word:'Bed',why:'A bed has a frame, springs and sheets, and comes in king size.',clues:[
  ['What Elvis was called','King','The King of Rock and Roll'],
  ['It goes around a picture on the wall','Frame','Picture frame'],
  ['The season right after winter','Spring','Springtime'],
  ['A single piece of paper','Sheet']]},
 {word:'Baby',why:'A baby shower, a crib, a rattle and baby formula.',clues:[
  ['The faster alternative to a bath','Shower'],
  ['Slang for your home, as seen on MTV','Crib'],
  ['A desert snake’s warning sound','Rattle'],
  ['It does the math in a spreadsheet cell','Formula']]},
 {word:'River',why:'A river has a mouth, a bank, a current and sometimes a delta.',clues:[
  ['Your teeth are inside it','Mouth'],
  ['Where you deposit a paycheck','Bank','The bank'],
  ['Happening right now, as in “blank events”','Current'],
  ['The airline based in Atlanta','Delta','Delta Airlines','Delta Air Lines']]},
 {word:'Golf',why:'Golf has clubs, irons, holes and greens.',clues:[
  ['The sandwich with an extra slice of bread in the middle','Club','Club sandwich'],
  ['It gets the wrinkles out of a shirt','Iron'],
  ['The middle of a donut','Hole','Donut hole'],
  ['Mix blue and yellow paint and you get this','Green']]},
 {word:'Sandwich',why:'Ham and turkey sandwiches, plus a sub and a hero.',clues:[
  ['An actor who overdoes every scene','Ham'],
  ['Who teaches class when the teacher is out sick','Sub','Substitute','Substitute teacher'],
  ['Someone with a cape who saves the day','Hero','Superhero'],
  ['The country where you’d find Istanbul','Turkey','Turkiye']]},
 {word:'Phone',also:['Telephone'],why:'A cell phone, a phone case, a phone booth and a phone charger.',clues:[
  ['A prisoner’s room','Cell','Jail cell','Prison cell'],
  ['A detective tries to crack it','Case'],
  ['The cushy seat at a diner','Booth'],
  ['A Los Angeles football player who isn’t a Ram','Charger']]},
 {word:'Bowling',why:'Bowling has pins, lanes, spares and gutters.',clues:[
  ['The secret code for your debit card','PIN','PIN number','PIN code'],
  ['A highway has several, side by side','Lane'],
  ['The extra tire in the back of the car','Spare','Spare tire'],
  ['It carries rainwater off the roof','Gutter']]},
 {word:'Star',why:'A movie star, a rock star, a gold star and a starfish.',clues:[
  ['You buy popcorn to watch one','Movie','~Film'],
  ['It beats scissors','Rock'],
  ['The medal for first place','Gold','Gold medal'],
  ['Nemo, for example','Fish','Clownfish','Clown fish']]},
 {word:'Wedding',why:'A wedding has a cake, a band, a toast and a bride’s long train.',clues:[
  ['Something very easy is a piece of this','Cake'],
  ['A drummer, a guitarist and a singer, together','Band'],
  ['What bread becomes when it pops up','Toast'],
  ['Thomas is a famous one with a face on the front','Train','~Tank engine']]},
 {word:'Fire',why:'A fire drill, a fire ant, a fire escape and a campfire.',clues:[
  ['The dentist’s noisiest tool','Drill'],
  ['The tiniest uninvited guest at a picnic','Ant'],
  ['The key in the top left corner of a keyboard','Escape','Esc','Escape key'],
  ['Where kids sleep in cabins for the summer','Camp','Summer camp']]},
 {word:'Football',why:'Football has tackles, snaps, safeties and four quarters.',clues:[
  ['The stuff inside a fisherman’s box','Tackle'],
  ['The sound two fingers make','Snap'],
  ['It comes first, according to the saying','Safety'],
  ['Twenty-five cents','Quarter']]},
 {word:'Rain',why:'A rainbow, a raincoat, a rain check and a rainforest.',clues:[
  ['An archer’s other half, besides the arrow','Bow'],
  ['One layer of paint','Coat'],
  ['The waiter brings it at the end of the meal','Check','~Bill'],
  ['Smokey Bear wants to protect it from fire','Forest','~Woods']]},
 {word:'Chicken',why:'Chicken wings, nuggets, fingers and drumsticks.',clues:[
  ['You can see one from an airplane’s window seat','Wing'],
  ['A lump of gold from a prospector’s pan','Nugget','Gold nugget'],
  ['It wears the ring','Finger','Ring finger'],
  ['A rock drummer twirls one between songs','Drumstick','Drum stick']]},
 {word:'Door',why:'A doorbell, a doormat, a knock at the door and a door hinge.',clues:[
  ['There’s a famously cracked one in Philadelphia','Bell','Liberty Bell'],
  ['You unroll it for yoga','Mat','Yoga mat'],
  ['It’s said twice to start a “who’s there?” joke','Knock','Knock knock'],
  ['The dating app that says it’s “designed to be deleted”','Hinge']]},
 {word:'Camera',why:'A camera has a flash, a lens, a shutter and a zoom.',clues:[
  ['The fastest superhero in the Justice League','Flash','The Flash'],
  ['One half of a pair of glasses','Lens'],
  ['It hangs on either side of a house’s window','Shutter'],
  ['The app everyone learned to use for meetings in 2020','Zoom']]},
 {word:'Dog',why:'A hot dog, a dog tag, a dog collar and the dog pound.',clues:[
  ['The opposite of cold','Hot'],
  ['The playground game where somebody is “it”','Tag'],
  ['The part of a shirt that folds down over a tie','Collar'],
  ['Sixteen ounces','Pound','One pound']]},
 {word:'Shark',why:'A tiger shark, a loan shark, a shark’s fin and Shark Tank.',clues:[
  ['Tony, the one on the Frosted Flakes box','Tiger'],
  ['Students take one out to pay for college','Loan','Student loan'],
  ['The last word on screen in a French movie','Fin'],
  ['An army vehicle with a cannon on top','Tank']]},
 {word:'Egg',why:'Eggs have a shell and a white. You crack them, and you can poach them.',clues:[
  ['Hold it to your ear to hear the ocean','Shell','Seashell','Sea shell','Conch shell'],
  ['The traditional color of a wedding dress','White'],
  ['Step on one in the sidewalk and you’ll break your mother’s back','Crack'],
  ['To hunt illegally','Poach']]},
 {word:'Paper',why:'A paper clip, a paper plane, a newspaper and a paper cut.',clues:[
  ['A short piece of a longer video','Clip'],
  ['A pilot flies it','Plane','Airplane','~Jet'],
  ['No blank is good blank','News'],
  ['The director yells it to stop filming','Cut']]},
 {word:'Bee',why:'A queen bee, a spelling bee, a bee sting and a honeycomb.',clues:[
  ['The most powerful piece on a chessboard','Queen'],
  ['A typo is a mistake in this','Spelling'],
  ['He was the lead singer of The Police','Sting'],
  ['A barber keeps one next to the scissors','Comb']]},
 {word:'Car',why:'A car has a hood, a horn, bumpers and seat belts.',clues:[
  ['Little Red Riding blank','Hood'],
  ['A unicorn has exactly one','Horn'],
  ['It keeps a kid’s bowling ball out of the gutter','Bumper'],
  ['It holds your pants up','Belt']]},
 {word:'Money',also:['Cash'],why:'Bread, dough, cheddar and bacon are all slang for money.',clues:[
  ['A baker slices it into loaves','Bread'],
  ['A pizza maker tosses it in the air','Dough','Pizza dough'],
  ['The sharp orange cheese','Cheddar','Cheddar cheese'],
  ['The B in a BLT','Bacon']]},
 {word:'Candle',why:'A candle is made of wax, and has a flame, a scent and a candlestick.',clues:[
  ['A surfer rubs it on the board','Wax'],
  ['An ex from long ago is an old one','Flame'],
  ['A bloodhound follows it','Scent','~Smell'],
  ['A dog brings it back from under a tree','Stick']]},
 {word:'Ice',why:'An ice cube, ice cream, dry ice and an ice skate.',clues:[
  ['The shape of a pair of dice','Cube'],
  ['It lightens a cup of coffee','Cream','Creamer','~Milk'],
  ['What a towel gets you','Dry'],
  ['What Tony Hawk does for a living','Skate','Skateboard','Skateboarding']]},
 {word:'Ship',also:['Boat'],why:'A ship has a captain, a crew, an anchor and a bridge.',clues:[
  ['The Golden Gate is a famous one','Bridge'],
  ['The person who reads the evening news','Anchor','News anchor','Anchorman'],
  ['The team leader at the coin toss','Captain','Team captain'],
  ['Socks that stop at mid-calf','Crew','Crew socks']]},
 {word:'Pool',why:'A pool noodle and a swimming pool, or a pool table and a pool cue.',clues:[
  ['An actor’s signal to walk on stage','Cue'],
  ['You set it before dinner','Table','The table'],
  ['A single piece of ramen','Noodle'],
  ['Michael Phelps’s sport','Swimming','Swim']]},
 {word:'Bear',why:'A teddy bear, a polar bear, a brown bear and a bear hug.',clues:[
  ['President Roosevelt, the first one, to his fans','Teddy','Teddy Roosevelt'],
  ['The Tom Hanks Christmas train movie: “The blank Express”','Polar','Polar Express'],
  ['The color of a UPS truck','Brown'],
  ['A squeeze with both arms','Hug']]},
 {word:'School',why:'A school bus, a high school, a class period and a school ruler.',clues:[
  ['The wheels on it go round and round','Bus'],
  ['The opposite of low','High'],
  ['It ends a sentence','Period','~Full stop'],
  ['A king or a queen','Ruler','~Monarch']]}
];

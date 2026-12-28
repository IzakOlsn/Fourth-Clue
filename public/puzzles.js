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
  ['A king or a queen','Ruler','~Monarch']]},
 {word:'Shadow',why:'Eye shadow, a shadow puppet, shadow boxing, and what the groundhog looks for on February 2.',clues:[
  ['A cyclops has just one','Eye'],
  ['Pinocchio, before he became a real boy','Puppet','Marionette'],
  ['Muhammad Ali’s sport','Boxing'],
  ['Bill Murray lived through this animal’s big day over and over','Groundhog','Punxsutawney Phil']]},
 {word:'Tea',why:'A tea bag, a tea party, a teaspoon and a tea kettle.',clues:[
  ['“Paper or plastic?” is a question about this','Bag','Grocery bag','~Sack'],
  ['Balloons, cake and a pile of presents','Party','Birthday party'],
  ['The dish ran away with it','Spoon'],
  ['What the pot calls black','Kettle','The kettle']]},
 {word:'Watch',why:'A stopwatch, a wristwatch, a night watch and Baywatch.',clues:[
  ['What a red octagon tells you to do','Stop'],
  ['Where a prom corsage goes','Wrist'],
  ['When owls do their hunting','Night','At night','Nighttime'],
  ['The leaf you fish out of the soup before serving','Bay','Bay leaf']]},
 {word:'Light',why:'A light bulb, a lighthouse, a traffic light and a light-year.',clues:[
  ['What you plant to grow a tulip','Bulb','Tulip bulb'],
  ['Monopoly’s little green building','House'],
  ['The reason you’re late, if you live in Los Angeles','Traffic'],
  ['It lasts 365 days','Year','One year']]},
 {word:'Tooth',why:'A toothbrush, toothpaste, the tooth fairy and a sweet tooth.',clues:[
  ['Bob Ross used one to make happy little trees','Brush','Paintbrush','Paint brush'],
  ['On a keyboard, it comes right after copy','Paste'],
  ['Tinker Bell is one','Fairy','~Pixie'],
  ['Sour’s opposite, on a Chinese menu','Sweet']]},
 {word:'Ball',why:'A crystal ball, a basketball, a snowball and a meatball.',clues:[
  ['The fancy kind of glass in a chandelier','Crystal'],
  ['What Little Red Riding Hood carries to Grandma’s','Basket'],
  ['It can cancel school in January','Snow'],
  ['What a vegetarian won’t eat','Meat']]},
 {word:'Pen',why:'A pen pal, pen ink, a pen cap and a pigpen.',clues:[
  ['Another word for a buddy','Pal','~Friend'],
  ['What an octopus squirts at its enemies','Ink'],
  ['Graduates toss it in the air','Cap','Graduation cap','~Hat'],
  ['Wilbur, in “Charlotte’s Web”','Pig']]},
 {word:'Bird',why:'Big Bird, an early bird, a jailbird and a lovebird.',clues:[
  ['The movie where Tom Hanks makes a wish and wakes up as an adult','Big'],
  ['Not late, and not on time either','Early'],
  ['Go directly there. Do not pass Go','Jail','~Prison'],
  ['What zero is called in tennis','Love']]},
 {word:'Hair',why:'A hair dryer, a hairstyle, a hairline and a hairnet.',clues:[
  ['It’s blamed for eating your socks','Dryer','Clothes dryer'],
  ['“Gangnam blank,” the 2012 dance hit','Style','Gangnam Style'],
  ['You wait in one for a roller coaster','Line','~Queue'],
  ['The goalie stands in front of it','Net','~Goal']]},
 {word:'Time',why:'Halftime, a time zone, a time machine and nap time.',clues:[
  ['Fifty percent','Half','One half'],
  ['Rod Serling invited you into the Twilight one','Zone','Twilight Zone'],
  ['Vending or washing, for example','Machine'],
  ['A quick afternoon snooze','Nap']]},
 {word:'Bag',why:'A sleeping bag, a gym bag, a garbage bag and a plastic bag.',clues:[
  ['What a person who snores is doing','Sleeping','Sleep'],
  ['Where the treadmills and dumbbells are','Gym','The gym'],
  ['What Oscar the Grouch lives in a can of','Garbage','~Trash'],
  ['What Barbie and most water bottles are made of','Plastic']]},
 {word:'Chocolate',why:'Milk chocolate, dark chocolate, a chocolate bar and a chocolate kiss.',clues:[
  ['“Got blank?” asked the famous mustache ads','Milk'],
  ['What a room is when the lights go out','Dark'],
  ['Where everybody knows your name, on “Cheers”','Bar','~Pub'],
  ['What you get for standing under the mistletoe','Kiss','A kiss']]},
 {word:'Heart',why:'A heartbeat, a heart attack, a Purple Heart and heartburn.',clues:[
  ['The drummer keeps it','Beat','The beat','~Rhythm'],
  ['The opposite of defend','Attack'],
  ['The color of Barney the dinosaur','Purple'],
  ['What skipping the sunscreen gets you','Burn','Sunburn','Sun burn']]},
 {word:'Washington',why:'George and Denzel Washington, the Washington Monument, and the cherry tree he supposedly chopped down.',clues:[
  ['The curious little monkey in children’s books','George','Curious George'],
  ['The first name of the star of “Training Day”','Denzel','Denzel Washington'],
  ['It goes on top of an ice cream sundae','Cherry'],
  ['A giant structure built in someone’s honor','Monument','~Memorial','~Statue']]},
 {word:'Milk',why:'A milkshake, skim milk, a milk carton and almond milk.',clues:[
  ['What a wet dog does, right next to you','Shake'],
  ['To read something very quickly','Skim','~Scan'],
  ['Eggs come in one by the dozen','Carton','Egg carton'],
  ['Marzipan is made from this nut','Almond']]},
 {word:'Chair',why:'An armchair, a wheelchair, a chairlift and musical chairs.',clues:[
  ['A sling holds it up while it heals','Arm','Broken arm'],
  ['Contestants spin it on a game show with Vanna White','Wheel'],
  ['What the British call an elevator','Lift'],
  ['“Hamilton” or “Wicked,” for example','Musical']]},
 {word:'Stone',why:'Limestone, a kidney stone, sandstone and a gravestone.',clues:[
  ['You put it in the coconut, according to the song','Lime'],
  ['The bean shaped like an organ','Kidney','Kidney bean'],
  ['What falls through an hourglass','Sand'],
  ['Very serious','Grave']]},
 {word:'Board',why:'A chessboard, a surfboard, a chalkboard and a billboard.',clues:[
  ['“The Queen’s Gambit” is about this game','Chess'],
  ['What you do on a wave, or on the web','Surf'],
  ['It draws a hopscotch grid on the sidewalk','Chalk'],
  ['A duck’s beak','Bill']]},
 {word:'Water',why:'A waterfall, a watermelon, a water park and water polo.',clues:[
  ['Autumn, by another name','Fall'],
  ['Cantaloupe or honeydew','Melon'],
  ['Yellowstone or Yosemite','Park','National park'],
  ['The reply when someone in the pool yells “Marco!”','Polo']]},
 {word:'Nail',why:'Nail polish, a hammer and nail, a nail file and a toenail.',clues:[
  ['From Warsaw','Polish'],
  ['Thor’s weapon','Hammer'],
  ['It goes in a folder','File'],
  ['This little piggy went to market','Toe','Big toe']]},
 {word:'Kitchen',why:'A kitchen has a sink, a counter, a range and sometimes an island.',clues:[
  ['What the Titanic did','Sink','Sank'],
  ['Gilligan was stuck on one','Island'],
  ['“Blank-clockwise,” the lefty-loosey direction','Counter'],
  ['Home for deer and antelope, in the song','Range','The range']]},
 {word:'Horse',why:'A horse race, horsepower, a seahorse and horseplay.',clues:[
  ['The Indy 500, for one','Race','Car race'],
  ['It goes out in a bad storm','Power','The power','~Electricity'],
  ['It’s smaller than an ocean','Sea'],
  ['“Hamlet” or “Macbeth”','Play']]},
 {word:'Butter',why:'Peanut butter, a butterfly, a buttercup and butterscotch.',clues:[
  ['What an elephant is always eating in cartoons','Peanut'],
  ['The waiter found one in your soup','Fly'],
  ['The Stanley one goes to hockey’s champions','Cup','Stanley Cup'],
  ['See-through tape, by brand name','Scotch','Scotch tape']]},
 {word:'Mail',why:'Junk mail, a chain mail suit, airmail and voicemail.',clues:[
  ['The kitchen drawer full of dead batteries and old menus','Junk','Junk drawer'],
  ['It’s only as strong as its weakest link','Chain','A chain'],
  ['You’re breathing it','Air','~Oxygen'],
  ['The singing show with the spinning red chairs','Voice','The Voice']]},
 {word:'Potato',why:'A couch potato, a sack of potatoes, potato skins and potato peels.',clues:[
  ['Where the family sits to watch TV','Couch','~Sofa'],
  ['Santa carries one over his shoulder','Sack','~Bag'],
  ['The body’s largest organ','Skin'],
  ['What you do to a banana before you eat it','Peel']]},
 {word:'Button',why:'A belly button, the snooze button, the panic button and a push button.',clues:[
  ['Santa’s shakes like a bowl full of jelly','Belly'],
  ['Nine more minutes of sleep','Snooze'],
  ['“Blank! at the Disco”','Panic'],
  ['The sign on a door that you always pull by mistake','Push']]},
 {word:'Park',why:'A theme park, a national park, Jurassic Park and “South Park.”',clues:[
  ['The song that opens a TV show','Theme','Theme song'],
  ['“Blank Geographic,” the magazine with the yellow border','National','National Geographic'],
  ['The period between the Triassic and the Cretaceous','Jurassic'],
  ['Where birds fly for the winter','South']]},
 {word:'Candy',why:'Cotton candy, a candy cane, Candy Crush and a candy apple.',clues:[
  ['Most T-shirts are made of it','Cotton'],
  ['It helps Grandpa walk','Cane','~Walking stick'],
  ['A secret schoolyard romance','Crush','A crush'],
  ['One a day keeps the doctor away','Apple','An apple']]},
 {word:'Frog',why:'Leapfrog, the frog prince, a bullfrog and a poison dart frog.',clues:[
  ['The kind of year with a February 29','Leap','Leap year'],
  ['He sang “Purple Rain”','Prince'],
  ['A matador waves a cape at it','Bull'],
  ['A skull and crossbones on a bottle means this','Poison']]},
 {word:'Paint',why:'Spray paint, a paint roller, oil paint and a paint can.',clues:[
  ['How a skunk defends itself','Spray'],
  ['The kind of coaster with loops and drops','Roller','Roller coaster'],
  ['Texans drill for it','Oil'],
  ['Campbell’s soup comes in one','Can','Tin can']]},
 {word:'Salt',why:'Salt and pepper, a salt shaker, Salt Lake City and a grain of salt.',clues:[
  ['The Beatles’ favorite sergeant','Pepper','Sgt Pepper','Sergeant Pepper'],
  ['James Bond’s bartender needs one','Shaker','Cocktail shaker'],
  ['Superior or Michigan','Lake','~Great Lake'],
  ['Rice, wheat or barley','Grain','~Cereal']]},
 {word:'Cat',why:'A copycat, a catwalk, an alley cat and cat litter.',clues:[
  ['The office machine that jams','Copy','Copier','Copy machine'],
  ['What a leash is for','Walk','Walking'],
  ['Where people go bowling','Alley','Bowling alley'],
  ['To throw trash out the car window','Litter','Littering']]},
 {word:'Honey',why:'Honey mustard, a honeypot, a honey bun and honeydew.',clues:[
  ['The colonel in the game Clue','Mustard','Colonel Mustard'],
  ['A leprechaun keeps his gold in it','Pot'],
  ['Half of what holds a burger together','Bun','Burger bun','Hamburger bun'],
  ['It makes the grass wet in the morning','Dew','Morning dew']]},
 {word:'Truck',why:'A dump truck, a monster truck, a food truck and a pickup truck.',clues:[
  ['To break up with someone','Dump'],
  ['It hides under the bed','Monster'],
  ['The reason you open the fridge','Food'],
  ['“Did it hurt when you fell from heaven?” is this kind of line','Pickup','Pick up','Pickup line']]},
 {word:'Juice',why:'Orange juice, lemon juice, tomato juice and “Beetlejuice.”',clues:[
  ['Famously, nothing rhymes with it','Orange'],
  ['A car that’s always breaking down','Lemon','A lemon'],
  ['It’s a fruit, no matter what the salad says','Tomato'],
  ['A Volkswagen shaped like a bug','Beetle','VW Beetle']]},
 {word:'Pillow',why:'A pillow fight, a throw pillow, pillow talk and a body pillow.',clues:[
  ['Why hockey players drop their gloves','Fight','To fight'],
  ['What a quarterback does with the ball','Throw','~Pass'],
  ['What a parrot can do that other birds can’t','Talk','~Speak'],
  ['A murder mystery usually starts with someone finding this','Body','A body','~Corpse']]},
 {word:'Market',why:'A supermarket, a flea market, the stock market and a farmers market.',clues:[
  ['“Blank Mario Bros.”','Super'],
  ['What makes a dog scratch','Flea'],
  ['The liquid that starts a good soup','Stock','~Broth'],
  ['Old MacDonald’s job','Farmer']]},
 {word:'Nut',why:'Nuts and bolts, a chestnut, a pine nut and a nutcracker.',clues:[
  ['Usain, the fastest man alive','Bolt','Usain Bolt'],
  ['Pirates bury it with the treasure inside','Chest','Treasure chest'],
  ['The tree that drops needles and cones','Pine','Pine tree'],
  ['Polly wants one','Cracker','A cracker']]},
 {word:'Soap',why:'A soap opera, a soap dish, a soap bubble and Dove soap.',clues:[
  ['The Phantom haunts one in Paris','Opera','Opera house'],
  ['The antenna that brings in satellite TV','Dish','Satellite dish'],
  ['A kid blows one with gum','Bubble'],
  ['The bird that stands for peace','Dove']]},
 {word:'Hat',why:'A hard hat, a cowboy hat, a hat trick and a chef’s hat.',clues:[
  ['The opposite of soft','Hard'],
  ['A Dallas football player','Cowboy','Dallas Cowboy'],
  ['Treat’s partner on Halloween','Trick'],
  ['Gordon Ramsay is a loud one','Chef','~Cook']]},
 {word:'Pie',why:'A pumpkin pie, a shepherd’s pie, humble pie and a pie chart.',clues:[
  ['Cinderella’s ride home, after midnight','Pumpkin'],
  ['Little Bo-Peep’s job','Shepherd','Shepherdess'],
  ['The opposite of boastful','Humble','~Modest'],
  ['Hit songs climb it','Chart','The charts']]},
 {word:'Party',why:'A block party, a search party, a bachelor party and a party animal.',clues:[
  ['A toddler stacks one on top of another','Block','~Brick'],
  ['What Google does','Search'],
  ['He hands out the roses on TV','Bachelor','The Bachelor'],
  ['The wild drummer in the Muppets’ band','Animal']]},
 {word:'Tape',why:'Red tape, a tape measure, duck tape and a tapeworm.',clues:[
  ['The color of a stop sign','Red'],
  ['Do it twice, then cut once','Measure'],
  ['Donald or Daffy','Duck'],
  ['The early bird gets it','Worm','The worm']]},
 {word:'Irish',why:'Irish stew, an Irish setter, an Irish goodbye and the luck of the Irish.',clues:[
  ['To sit and worry about something','Stew'],
  ['The volleyball player who tees up the spike','Setter'],
  ['The last thing you say on a phone call','Goodbye','Good bye','~Bye','~See you later'],
  ['A four-leaf clover brings it','Luck','Good luck']]},
 {word:'Pocket',why:'A pocketknife, pocket change, a pocket square and a pocket watch.',clues:[
  ['It goes beside the spoon, to the right of the plate','Knife'],
  ['What you get back when you pay with a twenty','Change'],
  ['Four equal sides and four right angles','Square'],
  ['What you do to a TV show','Watch']]},
 {word:'Wall',why:'The Great Wall of China, Wall Street, a wallflower and a brick wall.',clues:[
  ['The good plates that only come out for guests','China','Fine china'],
  ['Big Bird and Elmo live on a famous one','Street','Sesame Street'],
  ['Daisy or daffodil','Flower'],
  ['The one thing the Big Bad Wolf couldn’t blow down','Brick','Bricks','Brick house']]},
 {word:'Garden',why:'Olive Garden, a garden hose, “The Secret Garden” and a garden gnome.',clues:[
  ['It’s speared on a toothpick in a martini','Olive'],
  ['What a firefighter aims at the flames','Hose','Fire hose'],
  ['You promise not to tell it','Secret','A secret'],
  ['Travelocity’s mascot, with a white beard and a pointy red hat','Gnome']]},
 {word:'Oven',why:'A Dutch oven, an oven mitt, an oven rack and an oven timer.',clues:[
  ['Van Gogh and Rembrandt’s nationality','Dutch'],
  ['Catchers wear one instead of a glove','Mitt','Catcher’s mitt'],
  ['A deer’s antlers, to a hunter','Rack'],
  ['It counts down to zero','Timer','~Countdown']]},
 {word:'Rose',why:'A rose has thorns and a stem, and grows on a bush. There’s also the Rose Bowl.',clues:[
  ['A pain in your side, in the saying','Thorn'],
  ['The skinny part of a wine glass','Stem'],
  ['The last name of the 41st and 43rd presidents','Bush'],
  ['Cereal goes in it','Bowl']]},
 {word:'Boot',why:'A ski boot, a combat boot, a bootstrap, and the country shaped like a boot.',clues:[
  ['What people do in Aspen all winter','Ski','Skiing'],
  ['The country where you’d find Rome','Italy'],
  ['It keeps a backpack on your shoulder','Strap'],
  ['What soldiers train for','Combat','~War','~Battle']]},
 {word:'Space',why:'A space shuttle, a space station, a parking space and “Space Jam.”',clues:[
  ['The free ride from the airport to your hotel','Shuttle','Shuttle bus','Airport shuttle'],
  ['Where you pump your gas','Station','Gas station'],
  ['What a valet does for a living','Parking','Park cars','Parks cars'],
  ['It goes on toast, and it’s also what traffic does','Jam','~Jelly']]},
 {word:'Tennis',why:'Tennis has a court, a racket and a serve, and can give you tennis elbow.',clues:[
  ['Judge Judy’s workplace','Court','Courtroom'],
  ['A whole lot of noise','Racket','Racquet'],
  ['What a waiter does','Serve'],
  ['The bend in the middle of your arm, or a kind of macaroni','Elbow']]},
 {word:'Basketball',why:'Dunks, hoops and fouls, plus Michael Jordan.',clues:[
  ['What you do to an Oreo','Dunk','~Dip'],
  ['The hula kind goes around your waist','Hoop','Hula hoop'],
  ['A baseball hit outside the lines','Foul','Foul ball'],
  ['The country where you’d find Petra','Jordan']]},
 {word:'Cloud',why:'Cloud nine, a mushroom cloud, a storm cloud and cloud storage.',clues:[
  ['How many players a baseball team puts on the field','Nine'],
  ['Mario eats one to grow','Mushroom'],
  ['Thunder and lightning together','Storm','Thunderstorm'],
  ['You rent a unit for this when the garage is full','Storage']]},
 {word:'Easter',why:'The Easter Bunny, an Easter parade, Easter Sunday and an Easter lily.',clues:[
  ['Bugs, for one','Bunny','Bugs Bunny','~Rabbit'],
  ['Macy’s throws one on Thanksgiving','Parade','A parade'],
  ['The day most NFL games are played','Sunday'],
  ['Monet painted the water kind over and over','Lily','Water lily','Water lilies','Lilies']]},
 {word:'Wine',why:'A wine glass, a wine opener, a wine cooler and port wine.',clues:[
  ['What Cinderella’s slipper was made of','Glass'],
  ['The band that plays before the main act','Opener','Opening act'],
  ['It keeps the drinks cold at a tailgate','Cooler','~Ice chest'],
  ['Where ships come in','Port','~Harbor','~Dock']]},
 {word:'Banana',why:'A banana split, a bunch of bananas, Banana Republic, and the color yellow.',clues:[
  ['A gymnast’s painful-looking move','Split','Splits','The splits'],
  ['“The Brady blank”','Bunch','Brady Bunch'],
  ['“…and to the blank for which it stands”','Republic'],
  ['The Beatles’ submarine was this color','Yellow']]},
 {word:'Magic',why:'A magic carpet, a magic marker, the Magic Kingdom and a Magic 8 Ball.',clues:[
  ['A vacuum cleans it','Carpet','~Rug'],
  ['A Sharpie, for example','Marker','~Pen'],
  ['A king rules over it','Kingdom'],
  ['Sink it last to win at pool','Eight ball','8 ball']]},
 {word:'Joke',why:'A dad joke, an inside joke, a practical joke and a running joke.',clues:[
  ['Homer, to Bart','Dad','~Father'],
  ['Where to go when it starts raining','Inside','~Indoors'],
  ['Sensible, like flat shoes','Practical','~Comfortable'],
  ['Forrest Gump crossed the whole country doing this','Running','Run','~Jogging']]},
 {word:'Wind',why:'A windmill, a windshield, wind chill and your windpipe.',clues:[
  ['Where grain becomes flour','Mill'],
  ['Captain America throws his','Shield'],
  ['“Netflix and blank”','Chill'],
  ['Mario climbs down a green one','Pipe']]},
 {word:'Hand',why:'A handstand, a handcuff, a handrail and the second hand on a clock.',clues:[
  ['Kids sell lemonade from one','Stand','Lemonade stand'],
  ['The rolled-up part at the bottom of your jeans','Cuff'],
  ['There are sixty in a minute','Second'],
  ['One half of a train track','Rail']]},
 {word:'Beach',why:'A beach towel, a beach umbrella, Long Beach and the Beach Boys.',clues:[
  ['A losing boxer’s corner throws it in','Towel','The towel'],
  ['Mary Poppins flies with one','Umbrella'],
  ['The opposite of short, for hair','Long'],
  ['“Backstreet blank,” the 90s group','Boys','Backstreet Boys']]},
 {word:'Brain',why:'A brain wave, brain freeze, brain dead and brainwash.',clues:[
  ['What a crowd does together around a stadium','Wave','The wave'],
  ['What a cop yells at a running thief','Freeze'],
  ['“The Walking blank,” the zombie show','Dead','Walking Dead'],
  ['What you do to your hands before dinner','Wash']]},
 {word:'Salad',why:'A Caesar salad, salad dressing, a salad spinner and fruit salad.',clues:[
  ['“Et tu, Brute?” were his famous last words','Caesar','Julius Caesar'],
  ['What a nurse puts on a wound','Dressing','~Bandage'],
  ['The fidget toy that every kid had in 2017','Spinner','Fidget spinner'],
  ['Peaches, plums and pears','Fruit']]},
 {word:'Spider',why:'A spiderweb, a black widow, Spider-Man and a spider monkey.',clues:[
  ['The last word in “www”','Web'],
  ['A woman whose husband has died','Widow'],
  ['“Blank overboard!”','Man'],
  ['There’s a barrel full of them in a classic kids’ game','Monkey']]},
 {word:'Story',why:'“Toy Story,” a ghost story, a short story and “West Side Story.”',clues:[
  ['It comes with a Happy Meal','Toy'],
  ['Casper is a friendly one','Ghost'],
  ['Not tall','Short'],
  ['Fries, to a burger','Side','Side dish']]},
 {word:'Ticket',why:'A golden ticket, Ticketmaster, a meal ticket and a ticket stub.',clues:[
  ['A kind of retriever','Golden','Golden retriever','~Labrador'],
  ['Yoda’s Jedi rank','Master','Jedi Master'],
  ['Breakfast, lunch or dinner','Meal'],
  ['What you do to a toe in the dark','Stub']]},
 {word:'Bike',also:['Bicycle'],why:'A mountain bike, a dirt bike, a motorbike and a bike lock.',clues:[
  ['Everest or Kilimanjaro','Mountain'],
  ['What a gardener digs in','Dirt','~Soil'],
  ['It makes a boat go when there’s no wind','Motor','~Engine'],
  ['What a key is for','Lock','~Door']]},
 {word:'Ear',why:'An eardrum, an earplug, an earbud and the ear canal.',clues:[
  ['Ringo played it','Drum'],
  ['It goes in the wall outlet','Plug'],
  ['A flower that hasn’t opened yet','Bud','Flower bud'],
  ['Ships take a shortcut through one in Panama','Canal','Panama Canal']]},
 {word:'Box',why:'A lunch box, the box office, a toolbox and an Xbox.',clues:[
  ['The noon meal','Lunch'],
  ['The TV show set at Dunder Mifflin','Office','The Office'],
  ['A wrench or a screwdriver','Tool'],
  ['It marks the spot','X','An X']]},
 {word:'Country',why:'Country music, a country singer, country roads and cross-country.',clues:[
  ['What Spotify streams','Music','Songs'],
  ['A famous brand of sewing machine','Singer'],
  ['All of them lead to Rome','Roads'],
  ['What a church has on its steeple','Cross','A cross']]},
 {word:'Pants',why:'Cargo pants, sweatpants, underpants and a pant leg.',clues:[
  ['What a freight ship carries','Cargo','~Freight'],
  ['You do it on a treadmill','Sweat','~Run'],
  ['Where a troll lives, compared to the bridge','Under','Underneath','~Below','~Beneath'],
  ['Actors are told to break one','Leg','A leg']]},
 {word:'Tax',also:['Taxes'],why:'A tax return, a tax bracket, property tax and sales tax.',clues:[
  ['What you do with a library book when it’s due','Return'],
  ['Basketball fans fill one out every March','Bracket'],
  ['What you buy in Monopoly','Property','~Houses'],
  ['The department that closes the deals','Sales']]},
 {word:'Wood',why:'Driftwood, Hollywood, woodwork and a woodchuck.',clues:[
  ['“Tokyo blank,” the third Fast and Furious movie','Drift','Tokyo Drift'],
  ['You deck the halls with boughs of it','Holly'],
  ['“Heigh-ho, heigh-ho,” it’s off to this we go','Work'],
  ['Norris, of roundhouse kick fame','Chuck','Chuck Norris']]},
 {word:'Steak',why:'A skirt steak, a strip steak, and steak cooked rare or medium.',clues:[
  ['A kilt looks like one','Skirt'],
  ['The famous boulevard full of casinos in Las Vegas','Strip','The Strip','Las Vegas Strip'],
  ['Hardly ever seen','Rare','~Uncommon'],
  ['Between small and large','Medium']]},
 {word:'Photo',also:['Photograph'],why:'A photo album, a photo finish, a photo bomb and a photo shoot.',clues:[
  ['Taylor Swift’s “1989,” for example','Album','~Record'],
  ['The opposite of start','Finish','~End','~Stop'],
  ['Something a spy has ten seconds to defuse','Bomb','A bomb'],
  ['What a basketball player does at the free throw line','Shoot','~Throw']]},
 {word:'Road',why:'Road rage, a road map, the Road Runner and a road trip.',clues:[
  ['Extreme anger','Rage','~Fury'],
  ['A pirate follows one to the treasure','Map','Treasure map'],
  ['Someone in a marathon','Runner','~Racer'],
  ['What an untied shoelace makes you do','Trip','~Fall']]},
 {word:'Soccer',why:'A goal, a corner kick and a soccer mom.',clues:[
  ['A New Year’s resolution, really','Goal'],
  ['Where a naughty kid has to stand','Corner','The corner'],
  ['What Rockettes do in a long line','Kick','High kick'],
  ['She does the driving, the snacks and the worrying','Mom','Mother']]},
 {word:'Cookie',why:'A fortune cookie, a cookie jar, a sugar cookie and a Girl Scout cookie.',clues:[
  ['What a billionaire has','Fortune','A fortune'],
  ['Pickles come in one','Jar'],
  ['A spoonful helps the medicine go down','Sugar'],
  ['The girl who narrates “To Kill a Mockingbird”','Scout']]},
 {word:'Earth',why:'Google Earth, Mother Earth, Middle-earth and a flat-earther.',clues:[
  ['The search engine that became a verb','Google'],
  ['Necessity is this, to invention','Mother','The mother'],
  ['The worst seat on an airplane','Middle','Middle seat'],
  ['What a tire is after it hits a nail','Flat']]},
 {word:'Match',why:'A perfect match, a grudge match, a wrestling match and match point.',clues:[
  ['A ten out of ten','Perfect'],
  ['You hold one against someone who wronged you','Grudge','A grudge'],
  ['The Rock did this before he did movies','Wrestling','Wrestle','Pro wrestling'],
  ['The sharp end of a pencil','Point','~Tip']]},
 {word:'Dress',why:'A dress code, a cocktail dress, a prom dress and a dress rehearsal.',clues:[
  ['What a programmer writes','Code'],
  ['A margarita or a mojito','Cocktail','~Drink'],
  ['The big dance at the end of high school','Prom','The prom'],
  ['What a cast does over and over before opening night','Rehearsal','Rehearse','~Practice']]},
 {word:'Game',also:['Games'],why:'A video game, “Squid Game,” “The Hunger Games” and a game show.',clues:[
  ['It killed the radio star','Video'],
  ['Calamari, before it’s fried','Squid'],
  ['A growling stomach is a sign of it','Hunger','~Hungry'],
  ['It must go on','Show','The show']]},
 {word:'Speed',why:'A speed limit, a speed bump, speed dial and speed dating.',clues:[
  ['The sky’s the blank','Limit'],
  ['What goes “in the night,” along with things','Bump','Bumps'],
  ['Old telephones had one instead of buttons','Dial','Rotary dial'],
  ['What Tinder and Bumble are for','Dating','~Love']]},
 {word:'Blanket',why:'A security blanket, a picnic blanket, a blanket fort and a wet blanket.',clues:[
  ['Why you take off your shoes at the airport','Security','Airport security','~TSA'],
  ['Yogi Bear is always stealing the basket from one','Picnic','A picnic'],
  ['Knox, where the gold is kept','Fort','Fort Knox'],
  ['What you are after falling in the pool','Wet','~Soaked']]},
 {word:'Letter',why:'A letter carrier, a capital letter, “The Scarlet Letter” and a letterhead.',clues:[
  ['A Navy ship that jets land on: an aircraft blank','Carrier','Aircraft carrier'],
  ['Paris, to France','Capital','Capital city'],
  ['Ms. Johansson, minus one T','Scarlet','Scarlett'],
  ['The Queen of Hearts wants yours off','Head']]},
 {word:'Shop',why:'A barbershop, a pet shop, a pawnshop and a gift shop.',clues:[
  ['He’s from Seville, in the opera','Barber','The Barber of Seville'],
  ['A goldfish or a hamster','Pet'],
  ['The chess piece you’ve got eight of','Pawn'],
  ['There’s one with a bow on it under the Christmas tree','Gift','~Present']]},
 {word:'Smoke',why:'A smoke detector, a smoke signal, a smokestack and holy smoke!',clues:[
  ['Lie blank, or metal blank','Detector'],
  ['What you lose when your phone has no bars','Signal','~Service'],
  ['A pile of pancakes','Stack'],
  ['King Arthur’s knights looked for this kind of grail','Holy','Holy Grail']]},
 {word:'Flower',also:['Flowers'],why:'A flower girl, a flower bed, a sunflower and the Mayflower.',clues:[
  ['Barbie’s one, in a Barbie world','Girl','Barbie girl'],
  ['You’re supposed to make it every morning','Bed','Your bed'],
  ['Icarus flew too close to it','Sun','The sun'],
  ['The month of Mother’s Day and Memorial Day','May']]}
];

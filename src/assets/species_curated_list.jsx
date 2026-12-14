import tiger from "../assets/featuredSpecies_images/tiger.jpg";
import lion from "../assets/featuredSpecies_images/lion_image.jpg";
import elephant from "../assets/featuredSpecies_images/Asian-Elephant.jpg";
import giraffe from "../assets/featuredSpecies_images/Giraffe_image.jpg";
import deer from "../assets/featuredSpecies_images/red deer.jpeg";
import giantPanda from "../assets/featuredSpecies_images/Giant panda.jpeg";
import polarBear from "../assets/featuredSpecies_images/polar_bear.jpg";
import cheetah from "../assets/featuredSpecies_images/cheetah.jpg";
import peacock from "../assets/featuredSpecies_images/peacock.jpg";
import penguin from "../assets/featuredSpecies_images/Penguin.jpg";
import flamingo from "../assets/featuredSpecies_images/flamingo.jpg";
import eagle from "../assets/featuredSpecies_images/eagle.jpg";
import crocodile from "../assets/featuredSpecies_images/crocodile.jpg";
import dragon from "../assets/featuredSpecies_images/komodo dragon.jpg";
import turtle from "../assets/featuredSpecies_images/green_sea_turtle.jpg";
import axolotl from "../assets/featuredSpecies_images/axolotl.jpg";
import frog from "../assets/featuredSpecies_images/red eyed frog.jpg";
import blueWhale from "../assets/featuredSpecies_images/blue_whale.jpg";
import orca from "../assets/featuredSpecies_images/orca.jpg";
import whaleShark from "../assets/featuredSpecies_images/whale shark.jpeg";
import clownfish from "../assets/featuredSpecies_images/Clownfish.jpg";
import butterfly from "../assets/featuredSpecies_images/Monarch butterfly.jpg";
import honeyBee from "../assets/featuredSpecies_images/Western honey bee.jpg";
import octopus from "../assets/featuredSpecies_images/Common octopus.jpg";

export const featuredSpecies = [
  // mammals (8)
  {
    scientificName: "Panthera tigris",
    category: "mammals",
    image: tiger,
    facts: [
      "Every tiger has a unique stripe pattern—like human fingerprints—that is also pigmented directly onto their skin beneath the fur.",
      "Unlike most other cats, tigers are strong swimmers and regularly cool off in rivers and lakes.",
      "A tiger's roar can be heard from up to 3 kilometers (nearly 2 miles) away.",
      "Tigers are the largest wild cat species in the world, with Siberian tigers reaching over 300 kg.",
      "Their night vision is roughly six times better than that of humans.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Panthera_tigris",
    attribution: {
      attribution: "Hans-Jurgen Mager",
      source: "Unsplash",
      licenseCode: "Free to use under the Unsplash License",
      licenseURL: "https://unsplash.com/license",
      url: "https://unsplash.com/photos/brown-tiger-walking-on-brown-sand-during-daytime-Fbdr6gXJBVY",
    },
  }, // Tiger
  {
    scientificName: "Panthera leo",
    category: "mammals",
    image: lion,
    facts: [
      "Lions are the only truly social big cats, living in family groups called prides that can include up to 30 individuals.",
      "Lionesses do the vast majority of hunting for the pride, while males primarily defend the group's territory.",
      "Lions rest or sleep for up to 20 hours a day to conserve energy.",
      "A lion's roar is the loudest of any big cat and can be heard from up to 8 kilometers (5 miles) away.",
      "A male lion's mane darkens as he ages, and darker manes are generally associated with higher testosterone and better health.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Panthera_leo",
    attribution: {
      attribution: "BioQuest",
      source: "Internet",
      licenseCode: "Free to use under the BioQuest License",
      licenseURL: "",
      url: "",
    },
  }, // Lion
  {
    scientificName: "Elephas maximus",
    category: "mammals",
    image: elephant,
    facts: [
      "An Asian elephant's trunk contains roughly 40,000 muscles and has a single finger-like tip for gripping small objects.",
      "Unlike African elephants, only some male Asian elephants grow prominent tusks, while females rarely have them.",
      "They communicate over long distances using low-frequency rumbles called infrasound that travel through the ground.",
      "Elephants have the longest gestation period of any land mammal—nearly 22 months.",
      "They are among the few non-human animals capable of recognizing themselves in a mirror.",
      "Asian elephants can be distinguished from African elephants by their smaller, rounded ears and twin-domed heads.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Elephas_maximus",
    attribution: {
      attribution: "shishkova",
      source: "Wallpapers.com",
      licenseCode: "Free to use with Attribution",
      licenseURL: "https://wallpapers.com/",
      url: "https://wallpapers.com/background/elephant-background-oept7pgec8hvnda6.html",
    },
  }, // Asian elephant
  {
    scientificName: "Giraffa camelopardalis",
    category: "mammals",
    image: giraffe,
    facts: [
      "Despite having necks up to 2 meters long, giraffes have only seven neck vertebrae—the exact same number as humans.",
      "A giraffe's prehensile tongue is about 45–50 cm long, and its dark blue-black pigmentation helps protect it from sunburn.",
      "Giraffes need only about 30 minutes of sleep per day, often taking brief naps while standing up.",
      "To pump blood all the way up to their brains, giraffes have massive hearts weighing around 11 kg and blood pressure roughly twice that of humans.",
      "Newborn giraffes enter the world with a 2-meter drop to the ground and can stand and walk within an hour of birth.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Giraffa_camelopardalis",
    attribution: {
      attribution: "unknown",
      source: "thoughtco.com",
      licenseCode: "Free to use with Attribution",
      licenseURL: "",
      url: "https://www.thoughtco.com/thmb/a6keu_lfmRjyDH-72nIz9MW5EdA%3D/2121x1414/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-872346454-5c37b2dec9e77c000132a628.jpg",
    },
  }, // Giraffe
  {
    scientificName: "Cervus elaphus",
    category: "mammals",
    image: deer,
    facts: [
      "Male red deer (stags) shed and regrow a brand-new set of antlers every year, growing up to 2.5 cm per day.",
      "During the autumn mating season (the rut), stags produce a loud, deep roar to attract females and intimidate rivals.",
      "Red deer are strong swimmers and have been known to swim across open water between islands in search of food or mates.",
      "Their coat changes color with the seasons—reddish-brown in summer and thicker, grayish-brown in winter.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Cervus_elaphus",
    attribution: {
      attribution: "unknown",
      source: "pulsarvision.com",
      licenseCode: "Free to use with Attribution",
      licenseURL: "",
      url: "https://pulsarvision.com/journal/wp-content/uploads/2023/03/pulsar_the_journal_red_deer_header-4.jpg",
    },
  }, // Red deer
  {
    scientificName: "Ailuropoda melanoleuca",
    category: "mammals",
    image: giantPanda,
    facts: [
      "Giant pandas have an enlarged wrist bone that acts like an opposable 'pseudo-thumb,' allowing them to grip bamboo stalks tightly.",
      "Although they belong to the order Carnivora, about 99% of their diet is bamboo, and they spend 10 to 16 hours a day eating.",
      "Newborn giant pandas are tiny, pink, and blind, weighing only about 100 grams—roughly 1/900th the weight of their mother.",
      "Unlike most other bears, giant pandas do not hibernate; instead, they move to lower, warmer elevations in winter.",
      "Their black-and-white coat serves as camouflage—white for snow and black for forest shadows.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Ailuropoda_melanoleuca",
    attribution: {
      attribution: "unknown",
      source: "alchetron.com",
      licenseCode: "Free to use with Attribution",
      licenseURL: "",
      url: "https://alchetron.com/cdn/giant-panda-5d6788da-cc2f-4c18-be82-9c2d8571ee9-resize-750.jpeg",
    },
  }, // Giant panda
  {
    scientificName: "Ursus maritimus",
    category: "mammals",
    image: polarBear,
    facts: [
      "Polar bear fur is actually transparent and hollow rather than white; it looks white because it scatters and reflects visible light.",
      "Underneath their thick fur, polar bears have jet-black skin that helps absorb heat from the sun.",
      "They have an extraordinary sense of smell and can detect a seal's breathing hole in the ice from over a kilometer away.",
      "Polar bears are classified as marine mammals because they spend most of their lives on sea ice and can swim nonstop for days.",
      "Their massive paws (up to 30 cm wide) act like natural snowshoes on ice and paddles in water.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Ursus_maritimus",
    attribution: {
      attribution: "Alan Wilson",
      source: "https://commons.wikimedia.org/",
      licenseCode: "Creative Commons Attribution-Share Alike 3.0 Unported",
      licenseURL: "https://www.naturespicsonline.com/copyright",
      url: "https://commons.wikimedia.org/wiki/File:Polar_Bear_-_Alaska_(cropped).jpg",
    },
  }, // Polar bear
  {
    scientificName: "Acinonyx jubatus",
    category: "mammals",
    image: cheetah,
    facts: [
      "Cheetahs are the fastest land animals on Earth, accelerating from 0 to 100 km/h (62 mph) in about 3 seconds.",
      "Unlike other big cats, cheetahs cannot roar; instead, they chirp, purr, and hiss.",
      "The black 'tear marks' running from their eyes to their mouths absorb sunlight and reduce glare while hunting in daylight.",
      "Their claws are semi-retractable, acting like built-in running cleats for extra traction during high-speed sprints.",
      "A cheetah's long, muscular tail works like a rudder, helping it make sharp turns mid-chase without losing balance.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Acinonyx_jubatus",
    attribution: {
      attribution: "Unknown",
      source: "Wallpapers.com",
      licenseCode: "Free to use with Attribution",
      licenseURL: "https://wallpapers.com/",
      url: "https://wallpapers.com/images/hd/cheetah-hd-sug74h1t94pt3nsh.jpg",
    },
  }, // Cheetah

  // Birds (4)
  {
    scientificName: "Pavo cristatus",
    category: "birds",
    image: peacock,
    facts: [
      "The male peacock's dazzling train isn't made of tail feathers—it's made of elongated upper tail-covert feathers that can make up over 60% of its body length.",
      "Their iridescent blue and green colors come from microscopic crystal-like structures in the feathers that reflect light, not from pigment.",
      "Despite their massive trains, peacocks can fly short distances, especially to roost in tall trees away from predators at night.",
      "Only the males are called peacocks; females are peahens, and the species as a whole is called peafowl.",
      "Peacocks shed their entire train every year after the breeding season and grow a new one.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Pavo_cristatus",
    attribution: {
      attribution: "Unknown",
      source: "treehugger.com",
      licenseCode: "Free to use with Attribution",
      licenseURL: "https://treehugger.com/",
      url: "https://www.treehugger.com/thmb/vEi6-hUUsrx-KTvl_KziAQX3QsA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-590367297-9a7ea91c035d4179be1bcbfd26a6b215.jpg",
    },
  }, // Indian peafowl
  {
    scientificName: "Aptenodytes forsteri",
    category: "birds",
    image: penguin,
    facts: [
      "Male emperor penguins incubate a single egg on top of their feet under a warm flap of skin for about two months without eating during the Antarctic winter.",
      "They are the deepest-diving birds on Earth, capable of diving over 500 meters deep and holding their breath for more than 20 minutes.",
      "To survive freezing winds, thousands of emperor penguins huddle together and continuously rotate positions so every bird gets a turn in the warm center.",
      "They are the tallest and heaviest of all living penguin species, standing up to 1.2 meters tall.",
      "Emperor penguins have four layers of scale-like feathers that trap air for insulation and waterproofing.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Aptenodytes_forsteri",
    attribution: {
      attribution: "Unknown",
      source: "Facebook",
      licenseCode: "N/A",
      licenseURL: "",
      url: "https://scontent.fpnq13-1.fna.fbcdn.net/v/t1.6435-9/88186021_2733250566781762_383582897845567488_n.jpg?stp=dst-jpg_tt6&cstp=mx800x500&ctp=s800x500&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=VM1MJ2AkUuEQ7kNvwF7w1Uk&_nc_oc=AdrY8cFRGnvkNoe46niXYy6U3MpNVXIf6o5Wj_MXa7VEKOVdumlQftJzZTJu2S82LtoksbPIXaAwU5Q9nwbN5iCw&_nc_zt=23&_nc_ht=scontent.fpnq13-1.fna&_nc_gid=F1ddP8J82od4UqF4nhHkGA&_nc_ss=7b289&oh=00_AQSla4X7oyTVrZvC9DnWLdMpDEFrfWo5nNnDuL0HlsQxYQ&oe=6B1EF61A",
    },
  }, // Emperor penguin
  {
    scientificName: "Phoenicopterus roseus",
    category: "birds",
    image: flamingo,
    facts: [
      "Flamingos are born with gray or white feathers and turn pink over time from carotenoid pigments in the algae and crustaceans they eat.",
      "They feed with their heads upside down, using comb-like structures in their beaks to filter tiny shrimp and algae out of the water.",
      "Flamingos often stand on one leg to conserve body heat and reduce muscle fatigue, locking their leg joints effortlessly while resting.",
      "Both male and female flamingos produce a nutrient-rich 'crop milk' in their digestive tracts to feed their chicks.",
      "A group of flamingos is famously called a 'flamboyance.'",
    ],
    factSource: "https://en.wikipedia.org/wiki/Phoenicopterus_roseus",
    attribution: {
      attribution: "sdfliehman0",
      source: "pixabay.com",
      licenseCode: "Free for use under the Pixabay Content License",
      licenseURL: "https://pixabay.com/service/license-summary/",
      url: "https://pixabay.com/photos/flamingo-bird-pink-nature-animal-635700/",
    },
  }, // Greater flamingo
  {
    scientificName: "Haliaeetus leucocephalus",
    category: "birds",
    image: eagle,
    facts: [
      "Bald eagles have vision roughly four to five times sharper than a human's, allowing them to spot a fish from over a kilometer away.",
      "They build some of the largest bird nests in the world—one recorded nest in Florida was nearly 3 meters wide and weighed over 2 metric tons.",
      "Juvenile bald eagles don't develop their iconic white head and tail feathers until they reach maturity at around 4 to 5 years old.",
      "Their name doesn't mean they are hairless; 'bald' comes from the older English word 'piebald,' meaning white-headed.",
      "Bald eagles are generally monogamous and return to the same nest year after year, adding new sticks each season.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Haliaeetus_leucocephalus",
    attribution: {
      attribution: "Qynton",
      source: "Pinterest",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://in.pinterest.com/pin/169940585930441692/",
    },
  }, // Bald eagle

  // Reptiles (3)
  {
    scientificName: "Crocodylus niloticus",
    category: "reptiles",
    image: crocodile,
    facts: [
      "Nile crocodiles have one of the strongest bite forces in the animal kingdom, yet the muscles that open their jaws are relatively weak.",
      "Nest temperature determines the sex of the hatchlings: cooler and hotter temperatures produce females, while mid-range temperatures produce males.",
      "Despite their fierce reputation, mothers are remarkably gentle parents, carrying newly hatched babies safely to the water inside their mouths.",
      "They can slow their heart rate down to just a few beats per minute, allowing them to stay submerged underwater for over an hour.",
      "Like birds and mammals, crocodiles have a four-chambered heart, which is unique among reptiles.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Crocodylus_niloticus",
    attribution: {
      attribution: "Saharsh Bejgum",
      source: "Pexels.com",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://www.pexels.com/photo/alligator-on-bank-near-river-19569563/",
    },
  }, // Nile crocodile
  {
    scientificName: "Varanus komodoensis",
    category: "reptiles",
    image: dragon,
    facts: [
      "Komodo dragons are the largest living lizards on Earth, growing up to 3 meters long and weighing over 70 kilograms.",
      "They hunt using serrated, shark-like teeth and venom glands that lower blood pressure and prevent blood clotting in their prey.",
      "Female Komodo dragons can reproduce without a male through a rare process called parthenogenesis.",
      "They can eat up to 80% of their own body weight in a single meal.",
      "Komodo dragons 'smell' the air with their forked tongues, able to detect carrion from several kilometers away.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Varanus_komodoensis",
    attribution: {
      attribution: "Unknown",
      source: "alphacoders.com",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://images2.alphacoders.com/925/thumb-1920-925594.jpg",
    },
  }, // Komodo dragon
  {
    scientificName: "Chelonia mydas",
    category: "reptiles",
    image: turtle,
    facts: [
      "Green sea turtles get their name not from their shell color, but from the greenish color of their body fat, caused by their herbivorous diet of seagrass and algae.",
      "While resting underwater, they can hold their breath for up to 5 hours by slowing their heart rate to just one beat every few minutes.",
      "Females navigate thousands of kilometers across open ocean using Earth's magnetic field to lay eggs on the exact same beach where they hatched.",
      "Unlike land tortoises, sea turtles cannot pull their heads or flippers inside their shells.",
      "They have special salt glands behind their eyes that excrete excess salt from the seawater they swallow, making it look like they are 'crying.'",
    ],
    factSource: "https://en.wikipedia.org/wiki/Chelonia_mydas",
    attribution: {
      attribution: "Unknown",
      source: "static.vecteezy.com",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://static.vecteezy.com/system/resources/previews/022/249/717/non_2x/green-sea-turtle-swimming-coral-beautiful-clear-photo.jpg",
    },
  }, // Green sea turtle

  // Amphibians (2)
  {
    scientificName: "Ambystoma mexicanum",
    category: "amphibians",
    image: axolotl,
    facts: [
      "Axolotls can regenerate entire lost limbs, their tail, spinal cord, and even parts of their heart and brain without scarring.",
      "Unlike most amphibians, axolotls exhibit neoteny—retaining their feathery external gills and living underwater their entire lives.",
      "They are critically endangered in the wild, native only to the ancient lake and canal complex of Xochimilco near Mexico City.",
      "The axolotl genome is roughly 10 times larger than the human genome, making it one of the largest genomes ever sequenced.",
      "They are over 1,000 times more resistant to cancer than mammals, making them a major focus of medical research.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Ambystoma_mexicanum",
    attribution: {
      attribution: "Unknown",
      source: "bing.net",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://tse3.mm.bing.net/th/id/OIP.hPq2kP4q1A4IksMp-9tr7AHaEK?r=0&pid=Api&h=220&P=0",
    },
  }, // Axolotl
  {
    scientificName: "Agalychnis callidryas",
    category: "amphibians",
    image: frog,
    facts: [
      "When startled by a predator, they flash their bright red eyes and vibrant orange feet in a defense called 'startle coloration' to buy time to escape.",
      "While sleeping during the day, they tuck their bright limbs under their green bodies to blend seamlessly into leaves.",
      "Their embryos can sense vibrations from approaching predators like snakes and hatch prematurely to drop safely into the water below.",
      "Despite their bright, warning-like colors, red-eyed tree frogs are not venomous.",
      "They have a third, semi-transparent eyelid (nictitating membrane) that lets them see through closed eyes while staying camouflaged.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Agalychnis_callidryas",
    attribution: {
      attribution: "Unknown",
      source: "bing.net",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://tse2.mm.bing.net/th/id/OIP.AchR7FJ44fis5UVuPQ_4WAHaEK?r=0&pid=Api&h=220&P=0",
    },
  }, // Red-eyed tree frog

  // Aquatic Life (4)
  {
    scientificName: "Balaenoptera musculus",
    category: "aquaticLife",
    image: blueWhale,
    facts: [
      "The blue whale is the largest animal known to have ever lived on Earth—bigger than any dinosaur—reaching up to 30 meters long and 180+ metric tons.",
      "A blue whale's heart is roughly the size of a small car and weighs around 180 kg, beating as slowly as twice per minute during deep dives.",
      "Its tongue alone can weigh as much as an entire adult elephant.",
      "Blue whales are among the loudest animals on the planet; their low-frequency calls can reach 188 decibels and travel hundreds of kilometers underwater.",
      "Despite their massive size, they feed almost exclusively on tiny shrimp-like crustaceans called krill, eating up to 4 tons a day during peak feeding season.",
      "Newborn blue whale calves are already about 7 meters long and gain roughly 90 kg every single day while nursing.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Balaenoptera_musculus",
    attribution: {
      attribution: "Unknown",
      source: "bing.net",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://tse1.mm.bing.net/th/id/OIP.0Aft2NiMZhE60Rb__4APzQHaEJ?r=0&pid=Api&h=220&P=0",
    },
  }, // Blue whale
  {
    scientificName: "Orcinus orca",
    category: "aquaticLife",
    image: orca,
    facts: [
      "Despite being called 'killer whales,' orcas are actually the largest members of the dolphin family.",
      "Orcas live in tight-knit matriarchal pods, and each pod has its own distinct vocal dialect passed down across generations.",
      "They are one of the very few species on Earth (alongside humans and a few other whales) where females go through menopause and live for decades afterward as pod leaders.",
      "Orcas are apex predators with no natural predators in the wild, using coordinated group strategies like creating waves to wash seals off ice floes.",
      "They sleep with only one half of their brain at a time so they can keep swimming and surfacing to breathe.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Orcinus_orca",
    attribution: {
      attribution: "María handmade",
      source: "Pinterest",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://pt.pinterest.com/pin/404761085236678486/",
    },
  }, // Orca
  {
    scientificName: "Rhincodon typus",
    category: "aquaticLife",
    image: whaleShark,
    facts: [
      "Whale sharks are the largest living fish species on Earth, regularly growing over 12 meters long (and occasionally up to 18 meters).",
      "Despite their massive size and over 3,000 tiny teeth, they are gentle filter feeders that eat plankton, krill, and small fish.",
      "Every whale shark has a unique pattern of white spots and stripes behind its gills, which scientists use like fingerprints to identify individuals.",
      "They have tiny tooth-like scales called dermal denticles covering even the surface of their eyeballs to protect them from injury.",
      "Whale sharks can live for 70 to 100+ years and dive to depths of nearly 2,000 meters.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Rhincodon_typus",
    attribution: {
      attribution: "Unknown",
      source: "i.natgeofe.com",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://i.natgeofe.com/n/a7928401-ba65-4d1a-a1fb-138621d18c13/3636516_2x1.jpg",
    },
  }, // Whale shark
  {
    scientificName: "Amphiprion ocellaris",
    category: "aquaticLife",
    image: clownfish,
    facts: [
      "All clownfish are born male; the largest, most dominant fish in a group permanently transforms into the breeding female.",
      "They live in a mutualistic relationship with stinging sea anemones, protected from the tentacles by a specialized layer of mucus on their skin.",
      "In return for shelter, clownfish defend their host anemone from predators, clean away parasites, and provide nutrients through their waste.",
      "Clownfish are surprisingly vocal, making popping and clicking sounds to communicate and defend their territory.",
      "The male clownfish takes on most of the parenting duties, fanning and guarding the eggs until they hatch.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Amphiprion_ocellaris",
    attribution: {
      attribution: "Unknown",
      source: "wallpaperaccess.com",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://wallpaperaccess.com/full/1603958.jpg",
    },
  }, // Clownfish

  // Insects & Invertebrates (3)
  {
    scientificName: "Danaus plexippus",
    category: "insects",
    image: butterfly,
    facts: [
      "North American monarch butterflies perform one of the most remarkable migrations in nature, flying up to 4,800 kilometers from Canada to overwintering forests in Mexico.",
      "It takes three to four generations to complete the northern migration, yet a single 'super generation' lives up to 8 months to make the entire journey back south.",
      "Monarch caterpillars feed exclusively on milkweed plants, absorbing toxic cardiac glycosides that make both the caterpillars and adult butterflies poisonous to predators.",
      "Their bright orange-and-black wings act as a warning signal (aposematism) telling birds not to eat them.",
      "Monarchs navigate using an internal sun compass in their antennae combined with a magnetic sense.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Danaus_plexippus",
    attribution: {
      attribution: "Unknown",
      source: "wallpaperaccess.com",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://wallpaperaccess.com/full/527422.jpg",
    },
  }, // Monarch butterfly
  {
    scientificName: "Apis mellifera",
    category: "insects",
    image: honeyBee,
    facts: [
      "Honey bees communicate the exact distance and direction of flower patches to their hive mates using a figure-eight movement called the 'waggle dance.'",
      "A single worker bee produces only about 1/12th of a teaspoon of honey in her entire lifetime.",
      "Honey bees have five eyes: two large compound eyes and three tiny simple eyes (ocelli) on top of their heads that help them detect light and navigate.",
      "They beat their wings roughly 200 times per second, which creates their signature buzzing sound.",
      "Honey is the only food made by insects that never spoils—archaeologists have found edible honey in ancient Egyptian tombs thousands of years old.",
      "Bees can recognize human faces and even understand the mathematical concept of zero.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Apis_mellifera",
    attribution: {
      attribution: "Jiri Bohdal",
      source: "naturephoto-cz.com",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://www.naturephoto-cz.com/apis-mellifera-photo_lat-25592.html",
    },
  }, // Western honey bee
  {
    scientificName: "Octopus vulgaris",
    category: "insects",
    image: octopus,
    facts: [
      "Octopuses have 9 brains (one central brain plus a mini-brain in each of their 8 arms), 3 hearts, and blue copper-based blood.",
      "Two of their hearts pump blood to the gills, while the third pumps it to the rest of the body—and that third heart actually stops beating when they swim.",
      "They are masters of camouflage, using thousands of specialized skin cells (chromatophores) to change both color and texture in less than a second.",
      "Because they have no bones—only a hard beak—an octopus can squeeze its entire body through any opening wider than its beak.",
      "Octopuses are extraordinarily intelligent problem-solvers, known to use tools, open screw-top jars, and even escape from aquarium tanks.",
      "They can taste anything they touch using chemoreceptors built right into the suckers on their arms.",
    ],
    factSource: "https://en.wikipedia.org/wiki/Octopus_vulgaris",
    attribution: {
      attribution: "Unknown",
      source: "bing.net",
      licenseCode: "Free",
      licenseURL: "",
      url: "https://tse2.mm.bing.net/th/id/OIP.mLD9udZgmcbWM827hIYwHwHaEJ?r=0&pid=Api&h=220&P=0",
    },
  }, // Common octopus
];

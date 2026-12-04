const characterCategories = {
    gods: [
        "zeus",
        "hera",
        "poseidon",
        "athena",
        "apollo",
        "artemis",
        "aphrodite",
        "ares",
        "hermes"
    ],

    heroes: [
        "achilles",
        "odysseus",
        "perseus",
        "heracles",
        "theseus",
        "jason",
        "bellerophon",
        "atalanta",
        "hector"
    ],

    creatures: [
        "cerberus",
        "cyclopes",
        "hydra",
        "minotaur",
        "medusa",
        "pegasus",
        "chimera",
        "sphinx",
        "sirens"
    ],

    other: [
        "tiresias",
        "hyacinthus",
        "ariadne",
        "penelope",
        "andromeda",
        "circe",
        "calypso",
        "narcissus",
        "orpheus"
    ]
};

const characters = {
    zeus: {
        name: "⚡︎ Zeus ⚡︎",
        title: "King of the Gods and God of the Sky and Thunder",
        image: "Images/Zeus_Option.jpg",

            imageCredit: {
        artwork: "Statue of Zeus Ammon",
        artist: "Unknown",
        photographer: "Yair Haklai",
        license: "CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Statue_of_Zeus_Ammon.jpg"
},

        family: [
            "<b>Parents:</b> Cronus(Father), Rhea(Mother)",
            "<b>Siblings:</b> Hestia, Demeter, Hera, Hades, Poseidon",
            "<b>Children:</b> Athena, Apollo, Artemis, Hephaestus, Hermes, Dionysus, Heracles",
            "<b>Spouses/Partners:</b> Hera",
            "<b>Notable Lovers:</b> Metis, Themis, Europa, Semele"
        ],

        symbols: [
            "<b>Symbols:</b> Lightning bolt, Scepter and Aegis",
            "<b>Sacred Animals:</b> Eagle and Bull",
            "<b>Sacred Plants:</b> Holm Oak, Olive Tree, White Poplar and Manna Ash"
        ],

        description: `Zeus was the king of the gods and the god of the sky, weather, law, justice, order, fate, and kingship. He was the youngest child of the Titans Cronus and Rhea and eventually became the ruler of Mount Olympus and the Olympian gods. Zeus was traditionally depicted as a mature and regal figure with a sturdy build and dark beard, often carrying a lightning bolt or royal scepter and accompanied by an eagle.

Throughout Greek mythology, Zeus appears in numerous myths involving gods, heroes, and mortals. Many stories emphasize his authority and power, as well as his role in maintaining order among the gods and mankind. Zeus was also known for taking different forms, allowing him to approach and interact with both mortals and immortals. These transformations frequently appear in myths involving his relationships with various goddesses and mortal women, resulting in the birth of numerous divine and mortal children.

Among his many children are several prominent figures in Greek mythology, including Athena, Apollo, Artemis, Hermes, Dionysus, Persephone, and the hero Heracles. His children often became important gods, heroes, and founders of legendary royal families. Zeus's position as both a divine ruler and the father of many gods and heroes makes him one of the most influential figures in Greek mythology.`,

        myths: [
            {
                title: "The Birth of Zeus",
                text: `Cronus, ruler of the Titans, had been warned by Gaia and Uranus that one of his own children would eventually overthrow him. Fearing the prophecy, Cronus swallowed each of his children as soon as they were born. He swallowed Hestia, Demeter, Hera, Hades, and Poseidon, leaving Rhea devastated. When Rhea became pregnant with her sixth child, Zeus, she sought a way to protect him from Cronus. She traveled to Crete, where she secretly gave birth to Zeus in a cave on Mount Dicte.

Rhea then gave the newborn god to the care of divine attendants, who protected him from Cronus. According to one popular tradition, the infant Zeus was nourished by the goat Amalthea, while the Curetes guarded the cave and created loud noises by clashing their weapons against their shields to prevent Cronus from hearing the baby's cries.

To deceive Cronus, Rhea wrapped a stone in swaddling clothes and presented it to him as the newborn Zeus. Unaware of the deception, Cronus swallowed the stone instead. Zeus was therefore able to grow to adulthood in secret, eventually preparing to challenge his father and free his imprisoned siblings.`
            },
            {
                title: "Zeus vs. Cronus",
                text: `After Zeus had grown to adulthood, he set out to confront Cronus and rescue his siblings. With the help of the goddess Metis, Zeus gave Cronus a substance that forced him to disgorge the children he had previously swallowed.

The first thing Cronus expelled was the stone he had mistaken for Zeus, followed by Hestia, Demeter, Hera, Hades, and Poseidon. Now reunited, Zeus and his siblings prepared to challenge Cronus and the Titans for control of the cosmos.

Zeus freed the Cyclopes and the Hundred-Handers, who had been imprisoned in Tartarus, gaining powerful allies for the coming war. The Cyclopes rewarded Zeus by giving him his famous thunderbolt, while Poseidon received his trident and Hades received a helmet that could make its wearer invisible.

With his siblings and allies gathered around him, Zeus began a great war against Cronus and the Titans. This conflict would become known as the Titanomachy.`
            },
            {
                title: "The Titanomachy",
                text: `The Titanomachy was the great war between Zeus and his siblings, the Olympian gods, and the Titans led by Cronus. The conflict was fought for control of the cosmos and lasted for ten years. At first, neither side was able to secure victory. Zeus eventually strengthened his forces by freeing the Cyclopes and the Hundred-Handers from Tartarus.

The Cyclopes gave Zeus his powerful thunderbolt, while the Hundred-Handers joined the Olympians in battle. With their help, Zeus and his allies gained the advantage over the Titans. Zeus unleashed his thunder and lightning against the Titans while the Hundred-Handers hurled enormous stones at them.

After a fierce struggle, the Olympian gods defeated Cronus and the Titans and imprisoned the defeated Titans in Tartarus, where the Hundred-Handers were appointed as their guards.

Following their victory, Zeus, Poseidon, and Hades divided the realms of the cosmos among themselves by drawing lots. Zeus received dominion over the sky, Poseidon received dominion over the sea, and Hades received dominion over the Underworld.

Zeus then became the supreme ruler of the gods and established his reign over Mount Olympus.`
            }
        ],

        references: [
            {
                title: "Apollodorus — The Library, Book 1",
                description: `Translated by Sir James George Frazer.
Theoi Classical Texts Library.`,
                url: "https://www.theoi.com/Text/Apollodorus1.html"
            },
            {
                title: "Diodorus Siculus — Library of History, Book 5",
                description: `Translated by C. H. Oldfather.
Theoi Classical Texts Library.`,
                url: "https://ftp.theoi.com/Text/DiodorusSiculus5C.html"
            },
            {
                title: "Hesiod — Theogony",
                description: `Translated by Hugh G. Evelyn-White.
Perseus Digital Library.`,
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0129"
            },
            {
                title: "Theoi Greek Mythology — Zeus",
                description: "Theoi Classical Mythology.",
                url: "https://www.theoi.com/Olympios/Zeus.html"
            }
        ]
    },

 hera: {
        name: "⚭ Hera ⚭",
        title: "Queen of the Gods and Goddess of Marriage",
        image: "Images/Hera_Option.jpg",

        imageCredit: {
    artwork: "Hera Barberini Pio-Clementino",
    artist: "Unknown",
    photographer: "Jastrow",
    license: "Public domain",
    url: "https://commons.wikimedia.org/wiki/File:Hera_Barberini_Pio-Clementino_Inv254.jpg"
},

        family: [
            "<b>Parents:</b> Cronus(Father), Rhea(Mother)",
            "<b>Siblings:</b> Hestia, Demeter, Zeus, Hades, Poseidon",
            "<b>Children:</b> Ares, Hebe, Eileithyia, Hephaestus",
            "<b>Spouses/Partners:</b> Zeus",
            "<b>Notable Lovers:</b> None"
        ],

        symbols: [
            "<b>Symbols:</b> Diadem, Scepter and Pomegranate",
            "<b>Sacred Animals:</b> Peacock, Cow and Cuckoo",
            "<b>Sacred Plants:</b> Pomegranate, Apple and Willow"
        ],

        description: `Hera was the queen of the gods and the goddess of marriage, women, and family. She was the daughter of the Titans Cronus and Rhea and the sister of Zeus, Poseidon, Hades, Demeter, and Hestia. Like her siblings, Hera was swallowed by Cronus after her birth and later freed when Zeus forced their father to release his children.

Hera eventually became the wife of Zeus and one of the most powerful goddesses on Mount Olympus. Although she was honored as a protector of marriage and married women, many myths portray her as jealous and vengeful toward Zeus's lovers and children born from his relationships with other women. Hera was also an important supporter of several heroes and played a major role in stories surrounding Heracles and the Trojan War.`,

        myths: [
            {
                title: "The Marriage of Zeus and Hera",
                text: `After the rise of the Olympian gods, Zeus and Hera became husband and wife. Their marriage established Hera as queen of the gods and one of the central figures of Mount Olympus. Hera's marriage to Zeus was an important part of her divine identity, as she was associated with marriage and the protection of married women.

Despite their marriage, their relationship was often troubled by Zeus's numerous affairs with goddesses and mortal women. Hera frequently became angry with Zeus and took revenge against those connected to his relationships. Their complicated marriage appears throughout many Greek myths.`
            },
            {
                title: "Hera and Heracles",
                text: `Hera became one of Heracles' greatest divine enemies because he was the son of Zeus and the mortal woman Alcmene. Because of her anger toward Zeus's illegitimate children, Hera repeatedly attempted to make Heracles' life difficult.

According to one tradition, Hera caused Heracles to fall into a temporary madness during which he killed his wife and children. After recovering, Heracles was required to perform the famous Labors as a form of purification. Hera continued to interfere with several of his adventures, making her one of his most persistent divine opponents.`
            },
            {
                title: "The Judgment of Paris",
                text: `The Judgment of Paris began when Eris, goddess of strife, caused a dispute among Hera, Athena, and Aphrodite by presenting a golden apple for the fairest goddess. Paris of Troy was chosen to decide which goddess deserved it.

Hera offered Paris power and political greatness, while Athena offered wisdom and victory in battle. Aphrodite promised him the love of the most beautiful woman in the world, Helen of Sparta. Paris chose Aphrodite, causing Hera to become his enemy. During the Trojan War, Hera therefore supported the Greeks and opposed the Trojans.`
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: `Translated by Hugh G. Evelyn-White.
Perseus Digital Library.`,
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0129"
            },
            {
                title: "Apollodorus — The Library, Book 2",
                description: `Translated by Sir James George Frazer.
Theoi Classical Texts Library.`,
                url: "https://www.theoi.com/Text/Apollodorus2.html"
            },
            {
                title: "Theoi Greek Mythology — Hera",
                description: "Theoi Classical Mythology.",
                url: "https://www.theoi.com/Olympios/Hera.html"
            }
        ]
    },

    poseidon: {
        name: "♆ Poseidon ♆",
        title: "God of the Sea and Earthquakes",
        image: "Images/Poseidon_Option.jpg",

        imageCredit: {
    artwork: "Statue of Poseidon",
    artist: "Unknown",
    photographer: "George E. Koronaios",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Statue_of_Poseidon_(National_Archaeological_Museum_of_Athens,_7-4-2018).jpg"
},

        family: [
            "<b>Parents:</b> Cronus(Father), Rhea(Mother)",
            "<b>Siblings:</b> Hestia, Demeter, Hera, Zeus, Hades",
            "<b>Children:</b> Triton, Polyphemus, Pegasus, Orion",
            "<b>Spouses/Partners:</b> Amphitrite",
            "<b>Notable Lovers:</b> Medusa, Thoosa, Chrysaor, Melanippe"
        ],

        symbols: [
            "<b>Symbols:</b> Trident, Horse and Dolphin",
            "<b>Sacred Animals:</b> Horse, Dolphin and Bull",
            "<b>Sacred Plants:</b> Pine Tree"
        ],

        description: `Poseidon was one of the twelve major Olympian gods and the god of the sea, earthquakes, floods, and horses. He was the son of the Titans Cronus and Rhea and the brother of Zeus, Hades, Hera, Demeter, and Hestia. Like his siblings, Poseidon was swallowed by Cronus after birth and later released when Zeus forced their father to return the children.

Poseidon fought alongside Zeus and the other Olympian gods during the war against the Titans. The Cyclopes gave him his famous trident, which became one of his most recognizable symbols. After the Titans were defeated, Zeus, Poseidon, and Hades divided the realms of the cosmos among themselves. Poseidon received control of the sea and became one of the most powerful gods in Greek mythology. He was also associated with horses and earthquakes and was often known as the Earth-Shaker.`,

        myths: [
            {
                title: "The Division of the Cosmos",
                text: `After the Olympian gods defeated Cronus and the Titans, Zeus, Poseidon, and Hades divided the realms of the cosmos among themselves. According to Homer, the three brothers drew lots to determine their domains. Zeus received the sky, Poseidon received the sea, and Hades received the Underworld.

The earth and Mount Olympus were not divided in the same way, allowing all three brothers to retain authority there. This division established Poseidon as the powerful ruler of the sea and one of the greatest gods of the Olympian generation.`
            },
            {
                title: "Poseidon and Athena's Contest for Athens",
                text: `Poseidon and Athena competed for the right to become the patron deity of the city that would later be known as Athens. Each god offered the city a gift. Poseidon struck the ground with his trident and produced a spring, while Athena planted an olive tree.

The people considered Athena's gift more useful and chose her as their patron goddess. The city was named Athens in her honor. Poseidon remained an important deity in Attica despite losing the contest, and traditions continued to associate him with the region.`
            },
            {
                title: "Poseidon and Odysseus",
                text: `Poseidon became the enemy of the hero Odysseus after Odysseus blinded Polyphemus, a Cyclops who was Poseidon's son. Polyphemus called upon his father for revenge, and Poseidon responded by making Odysseus's journey home extremely difficult.

Storms, delays, and other obstacles kept Odysseus away from Ithaca for many years. Poseidon's anger became one of the central divine forces behind the long journey described in Homer's Odyssey.`
            }
        ],

        references: [
            {
                title: "Homer — The Odyssey",
                description: `Translated by A. T. Murray.
Perseus Digital Library.`,
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0135"
            },
            {
                title: "Hesiod — Theogony",
                description: `Translated by Hugh G. Evelyn-White.
Perseus Digital Library.`,
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0129"
            },
            {
                title: "Theoi Greek Mythology — Poseidon",
                description: "Theoi Classical Mythology.",
                url: "https://www.theoi.com/Olympios/Poseidon.html"
            }
        ]
    },

    athena: {
        name: "𓐬 Athena 𓐬",
        title: "Goddess of Wisdom and Strategic Warfare",
        image: "Images/Athena_Option.jpg",

        imageCredit: {
    artwork: "Statue of Athena (Torlonia MT 62)",
    artist: "Unknown",
    photographer: "Mark Landon",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Statue_of_Athena_(Torlonia_MT_62)_03.jpg"
},

        family: [
            "<b>Parents:</b> Zeus(Father), Metis(Mother)",
            "<b>Siblings:</b> Apollo, Artemis, Ares, Hephaestus, Hermes, Dionysus",
            "<b>Children:</b> None",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> None"
        ],

        symbols: [
            "<b>Symbols:</b> Aegis and Spear",
            "<b>Sacred Animals:</b> Owl",
            "<b>Sacred Plants:</b> Olive Tree"
        ],

        description: `Athena was one of the most important Olympian goddesses and was associated with wisdom, strategic warfare, crafts, and civilization. She was the daughter of Zeus and, according to the most famous tradition, was born directly from Zeus's head after he swallowed her mother, Metis. Athena emerged fully grown and armed, making her birth unlike that of any other Olympian god.

Athena was known for her intelligence, courage, and strategic thinking rather than the uncontrolled violence associated with warfare. She frequently assisted heroes and was considered a powerful protector of cities, especially Athens. She played important roles in the stories of heroes such as Odysseus, Perseus, and Heracles and was one of the principal divine supporters of the Greeks during the Trojan War.`,

        myths: [
            {
                title: "The Birth of Athena",
                text: `Zeus learned of a prophecy that the child of Metis would eventually become powerful enough to challenge him. Fearing the prophecy, Zeus swallowed Metis while she was pregnant. Later, Zeus began suffering from a terrible headache and called upon Hephaestus to help him.

Hephaestus struck Zeus's head with an axe, and Athena emerged from it fully grown and dressed in armor. Her unusual birth established her as a powerful goddess closely connected to Zeus and to wisdom and warfare.`
            },
            {
                title: "Athena and Arachne",
                text: `Arachne was a talented mortal weaver who became proud of her abilities and claimed that she was better at weaving than Athena. The goddess challenged Arachne to a weaving contest.

Athena created a magnificent tapestry honoring the gods, while Arachne produced a beautiful work depicting the gods' mistakes and abuses. Although Arachne's work was extremely skillful, Athena became angry at its disrespect toward the gods. Arachne was transformed into a spider, condemned to weave for the rest of her existence.`
            },
            {
                title: "Athena and the Contest for Athens",
                text: `Athena competed with Poseidon for the patronage of the city that would later be known as Athens. Poseidon struck the ground with his trident and produced a spring, while Athena planted the first olive tree.

The people of the city considered Athena's gift more useful and chose her as their patron. Athena's olive tree became an important symbol of the city, while Poseidon continued to receive worship in the region.`
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: `Translated by Hugh G. Evelyn-White.
Perseus Digital Library.`,
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0129"
            },
            {
                title: "Homer — The Odyssey",
                description: `Translated by A. T. Murray.
Perseus Digital Library.`,
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0135"
            },
            {
                title: "Theoi Greek Mythology — Athena",
                description: "Theoi Classical Mythology.",
                url: "https://www.theoi.com/Olympios/Athena.html"
            }
        ]
    },

apollo: {
        name: "𔖉 Apollo 𔖉",
        title: "God of the Sun, Music, Prophecy and Healing",
        image: "Images/Apollo_Option.jpg",

        imageCredit: {
    artwork: "Apollo of the Belvedere",
    artist: "Unknown",
    photographer: "Livioandronico2013",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Apollo_of_the_Belvedere.jpg"
},

        family: [
            "<b>Parents:</b> Zeus (Father), Leto (Mother)",
            "<b>Siblings:</b> Artemis (Twin Sister), Ares, Athena, Hermes, Dionysus, Hephaestus, Persephone",
            "<b>Children:</b> Asclepius, Aristaeus, Orpheus, and several others in different traditions",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> Hyacinthus, Daphne, Coronis, Cyrene, Cassandra"
        ],

        symbols: [
            "<b>Symbols:</b> Lyre, bow and arrows, tripod, laurel wreath",
            "<b>Sacred Animals:</b> Wolf, Swan and raven",
            "<b>Sacred Plants:</b> Laurel tree, larkspur and cypress"
        ],

        description: "Apollo was one of the most important Olympian gods and was associated with music, poetry, prophecy, healing, archery, and the protection of flocks and herds. He was the son of Zeus and the Titaness Leto and the twin brother of Artemis. Apollo was traditionally portrayed as a youthful and beautiful god carrying a bow or playing the lyre. His most famous prophetic sanctuary was at Delphi, where the Pythia delivered prophecies in his name. Apollo was also connected with the sun and light, especially in later Greek and Roman traditions. His myths often involve contests, transformations, prophecy, love, punishment, and his role as a protector of gods and mortals.",

        myths: [
            {
                title: "The Birth of Apollo and Artemis",
                text: "Leto became pregnant with the children of Zeus, but Hera was jealous and prevented her from finding a place where she could give birth. After wandering for a long time, Leto found refuge on the island of Delos. There she gave birth first to Artemis and then to Apollo. Delos later became one of the most important sacred places connected with the two divine twins."
            },
            {
                title: "Apollo and Daphne",
                text: "Apollo mocked Eros and claimed that the young god's arrows were inferior to his own. In revenge, Eros caused Apollo to fall deeply in love with the nymph Daphne while making Daphne reject love completely. Apollo pursued her, but Daphne prayed to her father, the river god Peneus, for help. She was transformed into a laurel tree, which Apollo then made sacred to himself. The laurel became one of Apollo's most recognizable symbols."
            },
            {
                title: "Apollo and the Python",
                text: "Apollo traveled to Delphi, where the monstrous serpent Python lived near the sacred site. Apollo killed Python with his arrows and claimed the sanctuary for himself. He established the famous oracle at Delphi, where the priestess known as the Pythia delivered prophecies. Apollo's victory over Python became an important part of his mythology and established his connection with prophecy and Delphi."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem describing the genealogy of the gods, including Apollo's parentage.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Homeric Hymn 3 — To Apollo",
                description: "Ancient hymn describing Apollo's birth, his journey to Delphi, and his establishment of the oracle.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0139:hymn=3"
            },
            {
                title: "Theoi Greek Mythology — Apollo",
                description: "Reference collection covering Apollo's mythology, family, symbols and ancient sources.",
                url: "https://www.theoi.com/Olympios/Apollon.html"
            }
        ]
    },

    artemis: {
        name: "➶ Artemis ➶",
        title: "Goddess of the Hunt, Wilderness and Childbirth",
        image: "Images/Artemis_Option.jpg",

        imageCredit: {
    artwork: "Statue of Artemis (Dresden type)",
    artist: "Unknown",
    photographer: "Mark Landon",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Statue_of_Artemis_(Torlonia_MT_48)_03.jpg"
},

        family: [
            "<b>Parents:</b> Zeus (Father), Leto (Mother)",
            "<b>Siblings:</b> Apollo (Twin Brother), Ares, Athena, Hermes, Dionysus, Hephaestus, Persephone",
            "<b>Children:</b> None",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> None; Artemis was traditionally a virgin goddess who rejected marriage and romantic relationships"
        ],

        symbols: [
            "<b>Symbols:</b> Golden bow and arrows, hunting spear, torch",
            "<b>Sacred Animals:</b> Deer, bear and wild boar",
            "<b>Sacred Plants:</b> Cypress tree, walnut tree and amaranth"
        ],

        description: "Artemis was the Olympian goddess of the hunt, wilderness, wild animals, and archery. She was the daughter of Zeus and Leto and the twin sister of Apollo. Artemis was traditionally portrayed as a young huntress carrying a bow and accompanied by wild animals, especially deer. She was also associated with childbirth and the protection of young girls. Unlike many Olympian goddesses, Artemis was traditionally a virgin goddess who rejected marriage. Her myths often emphasize her independence, her connection to nature, and the severe punishments she could inflict upon those who violated her sacred boundaries.",

        myths: [
            {
                title: "The Birth of Artemis and Apollo",
                text: "Leto became pregnant with the children of Zeus, but Hera prevented her from finding a safe place to give birth. Leto eventually reached the island of Delos, where Artemis was born. According to later traditions, Artemis immediately helped her mother during the birth of her twin brother Apollo. Because of her connection with childbirth, Artemis became associated with protecting women and children."
            },
            {
                title: "Artemis and Actaeon",
                text: "Actaeon was a skilled hunter who accidentally encountered Artemis while she was bathing with her companions. Angered by the intrusion, Artemis transformed him into a stag. His own hunting dogs failed to recognize him and chased and killed him. The story demonstrates Artemis's fierce protection of her privacy and sacred space."
            },
            {
                title: "Artemis and Niobe",
                text: "Niobe, queen of Thebes, boasted that she was superior to Leto because she had many children while Leto had only Apollo and Artemis. Offended by the insult to their mother, Apollo and Artemis punished Niobe by killing her children. Niobe was left devastated and was eventually transformed into a stone that continued to weep."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem identifying Artemis as the daughter of Zeus and Leto and sister of Apollo.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Ovid — Metamorphoses",
                description: "Ancient Roman mythological work preserving famous stories involving Artemis, including Actaeon and Niobe.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0028"
            },
            {
                title: "Theoi Greek Mythology — Artemis",
                description: "Reference collection covering Artemis's mythology, family, symbols, sacred animals and plants.",
                url: "https://www.theoi.com/Olympios/Artemis.html"
            }
        ]
    },

    aphrodite: {
        name: "♡ Aphrodite ♡",
        title: "Goddess of Love, Beauty and Desire",
        image: "Images/Aphrodite_Option.jpg",

        imageCredit: {
    artwork: "Statue of Aphrodite in the Museo delle Terme di Diocleziano",
    artist: "Unknown",
    photographer: "Livioandronico2013",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Statue_of_Aphrodite_in_the_Museo_delle_Terme_di_Diocleziano.jpg"
},

        family: [
            "<b>Parents:</b> Uranus (Father) in the tradition of Hesiod; Zeus (Father) and Dione (Mother) in the tradition of Homer",
            "<b>Siblings:</b> None in the Hesiodic tradition; various divine siblings in other traditions",
            "<b>Children:</b> Eros, Anteros, Deimos, Phobos, Harmonia, Priapus, Hermaphroditus, Aeneas and others",
            "<b>Spouses/Partners:</b> Hephaestus (Husband); Ares (Consort)",
            "<b>Notable Lovers:</b> Ares, Anchises and Adonis"
        ],

        symbols: [
            "<b>Symbols:</b> Apple, mirror, scallop shell and magical girdle",
            "<b>Sacred Animals:</b> Dove, goose, sparrow and hare",
            "<b>Sacred Plants:</b> Myrtle, rose, apple, anemone and pomegranate"
        ],

        description: "Aphrodite was the Olympian goddess of love, beauty, desire, pleasure and procreation. Two major traditions describe her origins: Hesiod describes her as being born from the sea foam created when the severed parts of Uranus fell into the sea, while Homer presents her as the daughter of Zeus and Dione. Aphrodite was famous for her extraordinary beauty and her magical girdle, which could inspire irresistible love and desire. She was married to Hephaestus but was also famously associated with the god Ares. Her myths frequently involve love, jealousy, beauty, desire, and the consequences of romantic choices.",

        myths: [
            {
                title: "The Birth of Aphrodite",
                text: "According to Hesiod, Aphrodite was born from the sea foam that formed around the severed remains of Uranus after Cronus attacked his father. She emerged from the sea near Cyprus and Cythera and was welcomed by the gods. Flowers were said to spring up where she walked, and she became one of the most powerful Olympian goddesses."
            },
            {
                title: "Aphrodite and Ares",
                text: "Although Aphrodite was married to Hephaestus, she secretly became the lover of Ares. Hephaestus discovered the affair and created an invisible golden net that trapped the two lovers together. He then called the other gods to witness their humiliation. The story became one of the most famous myths about Aphrodite's complicated relationships."
            },
            {
                title: "The Judgment of Paris",
                text: "When Eris, goddess of discord, caused a dispute among Hera, Athena and Aphrodite over who was the most beautiful, Zeus ordered Paris of Troy to judge the contest. Each goddess offered Paris a reward, but Aphrodite promised him the most beautiful woman in the world, Helen of Sparta. Paris chose Aphrodite, and his decision contributed to the events that eventually led to the Trojan War."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem describing the birth of Aphrodite from the sea foam.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Homer — Iliad",
                description: "Ancient Greek epic containing important stories involving Aphrodite, Ares and the Trojan War.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0133"
            },
            {
                title: "Theoi Greek Mythology — Aphrodite",
                description: "Reference collection covering Aphrodite's mythology, family, symbols, sacred animals and plants.",
                url: "https://www.theoi.com/Olympios/Aphrodite.html"
            }
        ]
    },

    ares: {
        name: "🗡 Ares 🗡",
        title: "God of War, Battle and Violence",
        image: "Images/Ares_Option.jpg",

        imageCredit: {
    artwork: "Statue of Seated Ares",
    artist: "Unknown",
    photographer: "MumblerJamie",
    license: "CC BY-SA 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Statue_of_Seated_Ares_02.jpg"
},

        family: [
            "<b>Parents:</b> Zeus (Father), Hera (Mother)",
            "<b>Siblings:</b> Athena, Apollo, Artemis, Hermes, Hephaestus, Hebe and Eileithyia",
            "<b>Children:</b> Phobos, Deimos, Harmonia, and several others in different traditions",
            "<b>Spouses/Partners:</b> None traditionally",
            "<b>Notable Lovers:</b> Aphrodite"
        ],

        symbols: [
            "<b>Symbols:</b> Spear, shield, sword, helmet and armor",
            "<b>Sacred Animals:</b> Serpent, vulture and other war-associated birds",
            "<b>Sacred Plants:</b> No major sacred plant is consistently associated with Ares"
        ],

        description: "Ares was the Olympian god of war, battlelust, courage, violence and the destructive side of warfare. He was the son of Zeus and Hera and was commonly portrayed as an armed warrior carrying a spear and shield. Unlike Athena, who represented strategic and disciplined warfare, Ares was more strongly associated with the violence, rage and chaos of battle. Although he was an important Olympian god, other gods and heroes frequently treated him with less respect than some of the other Olympians. His most famous relationship was with Aphrodite, despite her marriage to Hephaestus.",

        myths: [
            {
                title: "Ares and Aphrodite",
                text: "Ares became the lover of Aphrodite while she was married to Hephaestus. Hephaestus discovered the affair and trapped the two lovers in a magical golden net. He then invited the gods to witness them caught together. The story became one of the best-known examples of Ares's passionate and impulsive nature."
            },
            {
                title: "Ares and Adonis",
                text: "Aphrodite fell deeply in love with the mortal youth Adonis. In one tradition, Ares became jealous of Adonis and transformed himself into a wild boar. While Adonis was hunting, the boar attacked and killed him. Aphrodite mourned his death, and the story became associated with the cycle of life, death and renewal."
            },
            {
                title: "Ares and the Amazons",
                text: "Ares was closely connected with the Amazons, a legendary nation of warrior women. Several traditions describe him as the father of important Amazon figures, including Hippolyta and Penthesilea. His association with the Amazons reflects his role as a god of warfare and warrior culture."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem identifying Ares as a son of Zeus and Hera.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Homer — Iliad",
                description: "Ancient Greek epic containing numerous episodes involving Ares during the Trojan War.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0133"
            },
            {
                title: "Theoi Greek Mythology — Ares",
                description: "Reference collection covering Ares's mythology, family, symbols and sacred animals.",
                url: "https://www.theoi.com/Olympios/Ares.html"
            }
        ]
    },

    hermes: {
        name: "⚚ Hermes ⚚",
        title: "God of Messengers, Travel, Trade and Trickery",
        image: "Images/Hermes_Option.jpg",

        imageCredit: {
    artwork: "Marble statue of Hermes",
    artist: "Unknown",
    photographer: "Satdeep Gill",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Marble_statue_of_Hermes.jpg"
},

        family: [
            "<b>Parents:</b> Zeus (Father), Maia (Mother)",
            "<b>Siblings:</b> Several half-siblings among the Olympian gods",
            "<b>Children:</b> Pan, Hermaphroditus, Autolycus, Aethalides and others",
            "<b>Spouses/Partners:</b> None traditionally",
            "<b>Notable Lovers:</b> Aphrodite, Herse, Chione and several nymphs and mortal women"
        ],

        symbols: [
            "<b>Symbols:</b> Caduceus (herald's staff), winged sandals and traveler's hat",
            "<b>Sacred Animals:</b> Ram, hare, tortoise and hawk",
            "<b>Sacred Plants:</b> Crocus flower and strawberry tree"
        ],

        description: "Hermes was the Olympian god of travelers, trade, herds, roads, communication, cunning, thieves and athletic contests. He was the son of Zeus and the nymph Maia and served as the messenger and herald of the gods. Hermes was also the guide of souls to the Underworld. He was commonly portrayed as a youthful traveler wearing winged sandals and a winged or traveler's hat while carrying his herald's staff, the caduceus. Hermes was known for his intelligence, speed, cleverness and ability to move between different worlds.",

        myths: [
            {
                title: "The Theft of Apollo's Cattle",
                text: "Hermes was only a newborn when he secretly left his cradle and stole a herd of cattle belonging to Apollo. To hide the tracks, he made the cattle walk backward and created other tricks to disguise what he had done. Apollo eventually discovered the theft and confronted Hermes. Hermes then gave Apollo the lyre he had invented from a tortoise shell, and the two gods became reconciled."
            },
            {
                title: "Hermes and Argus",
                text: "Hera ordered the many-eyed giant Argus Panoptes to guard Io, a mortal woman whom Zeus had transformed into a cow. Zeus sent Hermes to rescue Io. Hermes used music and storytelling to lull Argus to sleep and then killed him, freeing Io. Hera later placed Argus's eyes on the tail of the peacock."
            },
            {
                title: "Hermes and Persephone",
                text: "Hermes frequently served as a guide between the worlds of the living and the dead. In the story of Persephone's return from the Underworld, Hermes was sent by Zeus to retrieve her from Hades and bring her back to her mother Demeter. His role as a divine messenger and guide allowed him to travel between Olympus, the mortal world and the Underworld."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem identifying Hermes as a son of Zeus and describing his place among the gods.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Homeric Hymn 4 — To Hermes",
                description: "Ancient hymn telling the famous story of the newborn Hermes stealing Apollo's cattle and inventing the lyre.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0138:hymn=4"
            },
            {
                title: "Theoi Greek Mythology — Hermes",
                description: "Reference collection covering Hermes's mythology, family, symbols, sacred animals and plants.",
                url: "https://www.theoi.com/Olympios/Hermes.html"
            }
        ]
    },

    achilles: {
        name: "⸸ Achilles ⸸",
        title: "Greatest Greek Warrior of the Trojan War",
        image: "Images/Achilles_Option.jpg",

        imageCredit: {
    artwork: "Achilles and Troilus",
    artist: "Unknown",
    photographer: "Marie-Lan Nguyen",
    license: "CC BY 2.5",
    url: "https://commons.wikimedia.org/wiki/File:Achilles_Troilus_MAN_Napoli_Inv5999.jpg"
},

        family: [
            "<b>Parents:</b> Peleus (Father), Thetis (Mother)",
            "<b>Siblings:</b> No widely recognized siblings",
            "<b>Children:</b> Neoptolemus (also called Pyrrhus)",
            "<b>Spouses/Partners:</b> Deidamia",
            "<b>Notable Lovers:</b> No universally established romantic partners; his close relationship with Patroclus is important in ancient and later traditions"
        ],

        symbols: [
            "<b>Symbols:</b> Spear, shield, helmet and armor",
            "<b>Sacred Animals:</b> No consistently established sacred animal",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Achilles was one of the greatest heroes of Greek mythology and the most powerful warrior among the Greeks during the Trojan War. He was the son of Peleus, a mortal king, and Thetis, a sea nymph. Known for his extraordinary strength, courage and skill in battle, Achilles played a central role in Homer's Iliad. His anger and conflict with Agamemnon became one of the main events of the Trojan War. Achilles was also famous for his close friendship with Patroclus, whose death deeply affected him. Later traditions describe him as having a vulnerable heel, although this detail does not appear in Homer's Iliad.",

        myths: [
            {
                title: "The Childhood of Achilles",
                text: "Achilles was the son of the mortal Peleus and the sea nymph Thetis. According to later traditions, Thetis attempted to make her son immortal by dipping him into the River Styx while holding him by one heel. The heel remained vulnerable because it was not submerged. Other ancient accounts describe Thetis attempting to protect Achilles from his mortal fate in different ways. He was eventually raised and trained by the wise centaur Chiron, who taught him hunting, medicine and warfare."
            },
            {
                title: "The Wrath of Achilles",
                text: "During the Trojan War, Achilles became furious with Agamemnon after the Greek commander took Briseis, a captive woman who had been awarded to Achilles. Feeling dishonored, Achilles withdrew from battle and refused to help the Greek army. The Trojans gained an advantage while he remained away. His anger only began to change after his close companion Patroclus was killed by Hector."
            },
            {
                title: "The Death of Achilles",
                text: "After killing Hector, Achilles continued fighting against the Trojans. In later traditions, Paris killed Achilles with an arrow, often guided by Apollo, which struck his vulnerable heel. His death became one of the most famous stories connected with the Trojan War. The Greek warriors mourned him, and his armor eventually became the subject of a dispute between Odysseus and Ajax."
            }
        ],

        references: [
            {
                title: "Homer — Iliad",
                description: "Ancient Greek epic describing Achilles's role in the Trojan War, his anger and his conflict with Hector.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0133"
            },
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation containing accounts of Achilles's family, childhood and death.",
                url: "https://www.theoi.com/Text/Apollodorus3.html"
            },
            {
                title: "Theoi Greek Mythology — Achilles",
                description: "Reference collection covering Achilles's mythology, family and role in the Trojan War.",
                url: "https://www.theoi.com/Heros/Akhilleus.html"
            }
        ]
    },

    odysseus: {
        name: "🜲 Odysseus 🜲",
        title: "King of Ithaca and Hero of the Trojan War",
        image: "Images/Odysseus_Option.jpg",

        imageCredit: {
    artwork: "Roman Marble Statue of Odysseus",
    artist: "Unknown",
    photographer: "Mark Landon",
    license: "CC BY 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Venice_MAN_98_Statue_of_Odysseus_04.jpg"
},

        family: [
            "<b>Parents:</b> Laertes (Father), Anticleia (Mother)",
            "<b>Siblings:</b> Ctimene",
            "<b>Children:</b> Telemachus (with Penelope); Telegonus (with Circe in later tradition)",
            "<b>Spouses/Partners:</b> Penelope",
            "<b>Notable Lovers:</b> Circe and Calypso"
        ],

        symbols: [
            "<b>Symbols:</b> Bow, ship, oar and disguise",
            "<b>Sacred Animals:</b> No consistently established sacred animal",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Odysseus was the legendary king of Ithaca and one of the most famous Greek heroes of the Trojan War. He was known for his intelligence, cleverness, persuasive speech and ability to overcome difficult situations through strategy rather than strength alone. Odysseus played an important role in the Greek victory at Troy and was traditionally credited with the idea of the Trojan Horse. His journey home after the war became the subject of Homer's Odyssey, during which he faced monsters, gods, dangerous enchantresses and countless obstacles. Despite his long absence, Odysseus remained determined to return to his wife Penelope and son Telemachus.",

        myths: [
            {
                title: "Odysseus and the Trojan Horse",
                text: "During the Trojan War, the Greeks struggled to capture the heavily defended city of Troy. Odysseus devised a plan to construct a massive wooden horse and hide Greek warriors inside it. The remaining Greek army pretended to sail away, convincing the Trojans that the war was over. The Trojans brought the horse into their city as a victory trophy. During the night, the hidden warriors emerged and opened the gates, allowing the Greek army to enter and conquer Troy."
            },
            {
                title: "Odysseus and the Cyclops Polyphemus",
                text: "During his journey home, Odysseus and his men became trapped inside the cave of the Cyclops Polyphemus, who began eating the sailors. Odysseus introduced himself as Nobody and eventually blinded the giant with a sharpened wooden stake. He and his remaining companions escaped by hiding beneath the Cyclops's sheep. However, Odysseus later revealed his real name while sailing away, allowing Polyphemus to ask his father Poseidon to punish him."
            },
            {
                title: "The Return of Odysseus",
                text: "After twenty years away from Ithaca, Odysseus finally returned home disguised as a beggar. Many suitors had gathered in his palace, attempting to marry Penelope and take control of his kingdom. With the help of his son Telemachus and a few loyal servants, Odysseus revealed his identity and defeated the suitors. He was finally reunited with Penelope and restored his place as king."
            }
        ],

        references: [
            {
                title: "Homer — Odyssey",
                description: "Ancient Greek epic recounting Odysseus's adventures and his long journey back to Ithaca.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0135"
            },
            {
                title: "Homer — Iliad",
                description: "Ancient Greek epic describing Odysseus's role in the Trojan War.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0133"
            },
            {
                title: "Theoi Greek Mythology — Odysseus",
                description: "Reference collection covering Odysseus's mythology and adventures.",
                url: "https://www.theoi.com/Heros/Odysseus.html"
            }
        ]
    },

    perseus: {
        name: "𓌜 Perseus 𓌜",
        title: "Hero Who Defeated Medusa",
        image: "Images/Perseus_Option.jpg",

        imageCredit: {
    artwork: "Perseus with the Head of Medusa",
    artist: "Antonio Canova",
    photographer: "Metropolitan Museum of Art",
    license: "CC0 1.0",
    url: "https://commons.wikimedia.org/wiki/File:Perseus_with_the_Head_of_Medusa_MET_DP249452.jpg"
},

        family: [
            "<b>Parents:</b> Zeus (Father), Danae (Mother)",
            "<b>Siblings:</b> No widely recognized siblings",
            "<b>Children:</b> Perses, Alcaeus, Heleus, Mestor, Sthenelus, Electryon and Gorgophone",
            "<b>Spouses/Partners:</b> Andromeda",
            "<b>Notable Lovers:</b> No other widely established lovers"
        ],

        symbols: [
            "<b>Symbols:</b> Harpe (curved sword), mirrored shield, helmet of invisibility and winged sandals",
            "<b>Sacred Animals:</b> No consistently established sacred animal",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Perseus was one of the most famous heroes of Greek mythology, best known for defeating the Gorgon Medusa and rescuing the princess Andromeda. He was the son of Zeus and Danae, who was imprisoned by her father after an oracle predicted that her son would eventually cause his death. With assistance from the gods, Perseus received special equipment that helped him complete his dangerous mission. His adventures involved supernatural creatures, divine gifts and impossible challenges. Perseus eventually married Andromeda and became the ancestor of several important royal families in Greek mythology.",

        myths: [
            {
                title: "The Defeat of Medusa",
                text: "King Polydectes sent Perseus on a seemingly impossible mission to bring him the head of Medusa, one of the three Gorgons whose gaze could turn living creatures to stone. Athena and Hermes helped Perseus by providing guidance and equipment. Using a reflective shield to avoid looking directly at Medusa, Perseus approached her while she slept and cut off her head. He later used the head as a weapon before giving it to Athena, who placed it upon her shield."
            },
            {
                title: "Perseus and Andromeda",
                text: "While returning from his journey, Perseus encountered Andromeda, a princess chained to a rock as a sacrifice to a sea monster. Her mother Cassiopeia had angered the sea gods by boasting about her beauty, and a monster had been sent to punish her kingdom. Perseus promised to rescue Andromeda in exchange for her hand in marriage. He defeated the monster and freed the princess, whom he later married."
            },
            {
                title: "The Death of Acrisius",
                text: "An oracle had predicted that Acrisius, king of Argos, would be killed by his daughter's son. Fearing the prophecy, Acrisius imprisoned Danae, but Zeus visited her and she gave birth to Perseus. Years later, Perseus accidentally struck Acrisius with a discus during athletic games, fulfilling the prophecy. The death was unintentional, but it confirmed that the oracle had been correct."
            }
        ],

        references: [
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation describing Perseus's birth, adventures, defeat of Medusa and marriage to Andromeda.",
                url: "https://www.theoi.com/Text/Apollodorus2.html"
            },
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem mentioning Medusa, the Gorgons and the birth of Pegasus and Chrysaor.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Theoi Greek Mythology — Perseus",
                description: "Reference collection covering Perseus's mythology, family and adventures.",
                url: "https://www.theoi.com/Heros/Perseus.html"
            }
        ]
    },

    heracles: {
        name: "𓃬 Heracles 𓃬",
        title: "Greatest Greek Hero and Slayer of Monsters",
        image: "Images/Heracles_Option.jpg",

        imageCredit: {
    artwork: "Heracles at the Parterre de Latone, Versailles",
    artist: "Nicolas Coustou",
    photographer: "GFreihalter",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Versailles_Parterre_de_Latone_Heracles_.jpg"
},

        family: [
            "<b>Parents:</b> Zeus (Father), Alcmene (Mother)",
            "<b>Siblings:</b> Iphicles (Twin Half-Brother)",
            "<b>Children:</b> Hyllus, Ctesippus, Glenus, Onites, and several others in different traditions",
            "<b>Spouses/Partners:</b> Megara, Deianira and Hebe",
            "<b>Notable Lovers:</b> Iole, Omphale and several others in different traditions"
        ],

        symbols: [
            "<b>Symbols:</b> Lion skin, wooden club, bow and arrows",
            "<b>Sacred Animals:</b> Lion and serpent",
            "<b>Sacred Plants:</b> Poplar tree"
        ],

        description: "Heracles, known as Hercules in Roman mythology, was the greatest hero of Greek mythology and was famous for his extraordinary strength, courage and endurance. He was the son of Zeus and the mortal woman Alcmene. Hera, angered by Zeus's affair, persecuted Heracles throughout his life. After being driven into a state of madness, Heracles committed a terrible crime against his own family and was required to complete a series of difficult tasks as punishment. These became known as the Twelve Labors of Heracles, which included defeating the Nemean Lion, slaying the Hydra and capturing Cerberus. After his death, Heracles was welcomed among the gods and became immortal.",

        myths: [
            {
                title: "The Twelve Labors of Heracles",
                text: "After Heracles was driven mad by Hera and killed his wife Megara and their children in one famous tradition, he sought purification for his actions. He was ordered to serve King Eurystheus, who assigned him a series of dangerous tasks. These included killing the Nemean Lion, defeating the Lernaean Hydra, capturing the Ceryneian Hind, cleaning the Augean Stables and bringing Cerberus out of the Underworld. Heracles successfully completed all twelve labors and became one of the most celebrated heroes of Greek mythology."
            },
            {
                title: "Heracles and the Nemean Lion",
                text: "One of Heracles's first labors was to defeat the Nemean Lion, a monstrous beast whose hide could not be pierced by ordinary weapons. Heracles discovered that his arrows and club were useless against the creature, so he fought it with his bare hands and strangled it. After killing the lion, he used its own claws to remove its hide and wore the skin as armor. The lion's skin became one of his most recognizable symbols."
            },
            {
                title: "The Death and Apotheosis of Heracles",
                text: "Heracles eventually received a poisoned garment from his wife Deianira, who had been deceived into believing it would preserve his love for her. The poison caused him unbearable suffering, and he built a funeral pyre on Mount Oeta. After his mortal body was consumed by flames, Heracles was taken to Mount Olympus, where he became immortal and was reconciled with Hera. He later married the goddess Hebe."
            }
        ],

        references: [
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation containing Heracles's family history and the accounts of his Twelve Labors.",
                url: "https://www.theoi.com/Text/Apollodorus2.html"
            },
            {
                title: "Diodorus Siculus — Library of History, Book 4",
                description: "Ancient historical work describing Heracles's adventures, labors and legendary deeds.",
                url: "https://www.theoi.com/Text/DiodorusSiculus4.html"
            },
            {
                title: "Theoi Greek Mythology — Heracles",
                description: "Reference collection covering Heracles's mythology, family, labors and symbols.",
                url: "https://www.theoi.com/Heros/Herakles.html"
            }
        ]
    },

    theseus: {
        name: "𓃓 Theseus 𓃓",
        title: "King of Athens and Slayer of the Minotaur",
        image: "Images/Theseus_Option.jpg",

        imageCredit: {
    artwork: "Theseus Fighting the Minotaur",
    artist: "Étienne-Jules Ramey",
    photographer: "Marie-Lan Nguyen",
    license: "Public domain",
    url: "https://commons.wikimedia.org/wiki/File:Theseus_Minotaur_Ramey_Tuileries.jpg"
},

        family: [
            "<b>Parents:</b> Aegeus (Father) or Poseidon (Divine Father in some traditions), Aethra (Mother)",
            "<b>Siblings:</b> Several half-siblings in different traditions",
            "<b>Children:</b> Hippolytus, Acamas and Demophon",
            "<b>Spouses/Partners:</b> Phaedra and Hippolyta or Antiope, depending on the tradition",
            "<b>Notable Lovers:</b> Ariadne and Helen"
        ],

        symbols: [
            "<b>Symbols:</b> Sword, club and sandals",
            "<b>Sacred Animals:</b> Bull",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Theseus was a legendary king of Athens and one of the most celebrated heroes of Greek mythology. He was the son of Aethra and was traditionally considered the son of King Aegeus, although some traditions identify Poseidon as his divine father. Theseus was famous for his intelligence, bravery and strength, as well as his efforts to unite the communities of Attica. His most famous adventure involved entering the Labyrinth of Crete and defeating the Minotaur with the help of Ariadne. Theseus also encountered numerous monsters and dangerous bandits during his journey to Athens. His stories often explore courage, leadership, loyalty and the consequences of his decisions.",

        myths: [
            {
                title: "Theseus and the Minotaur",
                text: "King Minos of Crete demanded that Athens send young men and women as sacrifices to the Minotaur, a monstrous creature kept inside the Labyrinth. Theseus volunteered to join the group and promised to defeat the monster. Ariadne, the daughter of Minos, fell in love with him and gave him a ball of thread so he could find his way out of the Labyrinth. Theseus successfully killed the Minotaur and escaped with the surviving Athenians."
            },
            {
                title: "Theseus's Journey to Athens",
                text: "Before reaching Athens, Theseus traveled along a dangerous road filled with bandits and criminals who terrorized travelers. He defeated several of them using methods similar to the cruel punishments they had inflicted upon their victims. Among his opponents were Periphetes, Sinis, Sciron and Procrustes. By defeating these criminals, Theseus became known as a hero who protected travelers and brought justice to the region."
            },
            {
                title: "Theseus and the Amazons",
                text: "Theseus became involved in a conflict with the Amazons, a legendary nation of warrior women. In different traditions, he married or carried away an Amazon queen named Hippolyta or Antiope. The Amazons later invaded Attica in response, leading to a major battle against the Athenians. The story became an important part of Theseus's legendary adventures and his reputation as a warrior and king."
            }
        ],

        references: [
            {
                title: "Plutarch — Life of Theseus",
                description: "Ancient biography recounting Theseus's adventures, his journey to Athens and his role as king.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Plut.+Thes."
            },
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation describing Theseus's adventures and the story of the Minotaur.",
                url: "https://www.theoi.com/Text/Apollodorus3.html"
            },
            {
                title: "The Metropolitan Museum of Art — Theseus and Greek Mythology",
                description: "Educational resource discussing Theseus's myths and his importance in ancient Greek culture.",
                url: "https://www.metmuseum.org/learn/educators/curriculum-resources"
            }
        ]
    },

    jason: {
        name: "☸ Jason ☸",
        title: "Leader of the Argonauts and Seeker of the Golden Fleece",
        image: "Images/Jason_Option.jpg",

        imageCredit: {
    artwork: "Jason with the Golden Fleece",
    artist: "Bertel Thorvaldsen",
    photographer: "Daderot",
    license: "CC0 1.0",
    url: "https://commons.wikimedia.org/wiki/File:Jason_with_the_Golden_Fleece_-_Thorvaldsens_Museum_-_DSC08681.JPG"
},

        family: [
            "<b>Parents:</b> Aeson (Father), Alcimede (Mother)",
            "<b>Siblings:</b> No widely recognized siblings",
            "<b>Children:</b> Mermerus and Pheres with Medea in one tradition; other versions give different names",
            "<b>Spouses/Partners:</b> Medea",
            "<b>Notable Lovers:</b> Glauce (also called Creusa) in later traditions"
        ],

        symbols: [
            "<b>Symbols:</b> Golden Fleece, spear and ship Argo",
            "<b>Sacred Animals:</b> No consistently established sacred animal",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Jason was a Greek hero best known as the leader of the Argonauts, a group of heroes who sailed aboard the ship Argo in search of the Golden Fleece. He was the son of Aeson, the rightful king of Iolcus, but his throne had been taken by his uncle Pelias. Jason was sent on a dangerous mission to retrieve the Golden Fleece from the distant land of Colchis. During his journey, he received help from Medea, a powerful sorceress and daughter of King Aeetes. Although Jason succeeded in obtaining the fleece, his later relationship with Medea ended in tragedy. His story explores adventure, ambition, betrayal and the consequences of broken promises.",

        myths: [
            {
                title: "Jason and the Golden Fleece",
                text: "Jason was ordered by King Pelias to retrieve the Golden Fleece from Colchis, believing the mission would be impossible. Jason gathered a group of famous heroes known as the Argonauts and sailed aboard the Argo. After reaching Colchis, he was given several dangerous tasks by King Aeetes. With the help of Medea, who had fallen in love with him, Jason overcame the challenges and escaped with the Golden Fleece."
            },
            {
                title: "Jason and the Trials of Aeetes",
                text: "King Aeetes demanded that Jason complete several seemingly impossible tasks before he could receive the Golden Fleece. Jason had to yoke fire-breathing bulls, plow a field and sow dragon's teeth that grew into armed warriors. Medea secretly provided him with magical protection and advice, allowing him to survive the trials. She also helped Jason obtain the fleece by using her knowledge of magic to overcome its guardian."
            },
            {
                title: "Jason and Medea",
                text: "After helping Jason obtain the Golden Fleece, Medea left her homeland and traveled with him. The two eventually married and had children. Years later, Jason abandoned Medea to marry the daughter of King Creon of Corinth. In Euripides's famous tragedy, Medea took revenge by killing Jason's new bride and their children. The story became one of the most tragic accounts of betrayal in Greek mythology."
            }
        ],

        references: [
            {
                title: "Apollonius of Rhodes — Argonautica",
                description: "Ancient Greek epic describing Jason's voyage with the Argonauts and the quest for the Golden Fleece.",
                url: "https://www.theoi.com/Text/ApolloniusRhodius1.html"
            },
            {
                title: "Euripides — Medea",
                description: "Ancient Greek tragedy exploring Jason's betrayal of Medea and the tragic consequences of their relationship.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Eur.+Med."
            },
            {
                title: "Theoi Greek Mythology — Jason",
                description: "Reference collection covering Jason's mythology and the voyage of the Argonauts.",
                url: "https://www.theoi.com/Heros/Iason.html"
            }
        ]
    },

    bellerophon: {
        name: "𓃗 Bellerophon 𓃗",
        title: "Hero Who Defeated the Chimera",
        image: "Images/Bellerophon_Option.jpg",

        imageCredit: {
    artwork: "Bellerophon",
    artist: "Pierre Jacques",
    photographer: "GualdimG",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Bellerophon_-_Pierre_Jacques_-_Pa%C3%A7o_Ducal_de_Vila_Vi%C3%A7osa.jpg"
},

        family: [
            "<b>Parents:</b> Glaucus (Father in one tradition); Poseidon is identified as his divine father in another tradition; Eurynome (Mother in some accounts)",
            "<b>Siblings:</b> No widely recognized siblings",
            "<b>Children:</b> Isander, Hippolochus and Laodamia",
            "<b>Spouses/Partners:</b> Philonoe, also called Anticleia in some traditions",
            "<b>Notable Lovers:</b> Stheneboea (also called Anteia), who attempted to seduce him"
        ],

        symbols: [
            "<b>Symbols:</b> Winged horse Pegasus, spear and bridle",
            "<b>Sacred Animals:</b> Horse",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Bellerophon was a Greek hero best known for capturing the winged horse Pegasus and defeating the monstrous Chimera. He was associated with Corinth and became famous for his courage, strength and ability to overcome extraordinary challenges. After being falsely accused by Queen Stheneboea, Bellerophon was sent to King Iobates of Lycia, who assigned him several dangerous tasks in the hope that he would not survive. With the help of Pegasus, Bellerophon defeated the Chimera and completed his missions. However, later in life he became arrogant and attempted to fly to Mount Olympus, angering the gods and bringing about his downfall.",

        myths: [
            {
                title: "Bellerophon and Pegasus",
                text: "Bellerophon wanted to capture Pegasus, the magnificent winged horse born from the blood of Medusa. Following the advice of the seer Polyeidus, he received a golden bridle from Athena. With this gift, Bellerophon was able to approach and tame Pegasus. The winged horse later became his companion during his greatest adventures."
            },
            {
                title: "Bellerophon and the Chimera",
                text: "King Iobates of Lycia ordered Bellerophon to destroy the Chimera, a terrifying monster with a lion's head, a goat's body and a serpent's tail that breathed fire. Riding Pegasus, Bellerophon attacked the creature from the air. In one famous account, he used a lead-tipped weapon that melted in the Chimera's fiery breath, defeating the monster from within. His victory made him one of the most celebrated monster-slaying heroes."
            },
            {
                title: "Bellerophon's Fall",
                text: "After his many victories, Bellerophon became increasingly proud and attempted to ride Pegasus to Mount Olympus, hoping to join the gods. Zeus punished his arrogance by sending a gadfly to sting Pegasus, causing the horse to throw Bellerophon from its back. Bellerophon survived the fall but was left wandering the earth in misery. His story became a warning against excessive pride and attempting to rise above one's place."
            }
        ],

        references: [
            {
                title: "Homer — Iliad",
                description: "Ancient Greek epic mentioning Bellerophon and his adventures involving the Chimera.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0133"
            },
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation describing Bellerophon's capture of Pegasus and defeat of the Chimera.",
                url: "https://www.theoi.com/Text/Apollodorus2.html"
            },
            {
                title: "Theoi Greek Mythology — Bellerophon",
                description: "Reference collection covering Bellerophon's mythology, family and adventures.",
                url: "https://www.theoi.com/Heros/Bellerophon.html"
            }
        ]
    },

    atalanta: {
        name: "𓐬 Atalanta 𓐬",
        title: "Legendary Huntress and Heroine",
        image: "Images/Atalanta_Option.jpg",

        imageCredit: {
    artwork: "So-called Atalanta Statue",
    artist: "Pasiteles",
    photographer: "Jastrow",
    license: "Public domain",
    url: "https://commons.wikimedia.org/wiki/File:Atalanta_Vatican_Inv2784.jpg"
},

        family: [
            "<b>Parents:</b> Iasus (Father) and Clymene (Mother) in one tradition; Schoeneus is her father in another",
            "<b>Siblings:</b> No widely recognized siblings",
            "<b>Children:</b> Parthenopaeus (with Melanion or Hippomenes in different traditions)",
            "<b>Spouses/Partners:</b> Melanion or Hippomenes",
            "<b>Notable Lovers:</b> No other widely established lovers"
        ],

        symbols: [
            "<b>Symbols:</b> Bow and arrows, hunting spear and golden apples",
            "<b>Sacred Animals:</b> Bear and wild boar",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Atalanta was a famous huntress and heroine known for her speed, independence and exceptional skill with a bow. Different traditions describe her as the daughter of Iasus or Schoeneus. According to one account, her father abandoned her as an infant because he wanted a son, and she was raised in the wilderness by a bear before being discovered by hunters. Atalanta took part in the Calydonian Boar Hunt and became one of the most respected members of the hunting party. She also became famous for a footrace in which she challenged her suitors to outrun her, promising to marry anyone who could defeat her.",

        myths: [
            {
                title: "Atalanta and the Calydonian Boar",
                text: "When a monstrous boar was sent to ravage the land of Calydon, many famous heroes gathered to hunt it. Atalanta joined the expedition despite objections from some of the male hunters. She was the first to wound the beast, and Meleager eventually killed it. Impressed by her courage and skill, Meleager awarded Atalanta the animal's hide, causing conflict among the other hunters."
            },
            {
                title: "Atalanta's Footrace",
                text: "Atalanta did not wish to marry, so she declared that any suitor who wanted her hand would have to defeat her in a footrace. Those who lost would be killed. Hippomenes, also known as Melanion in some traditions, asked Aphrodite for help. The goddess gave him three golden apples, which he dropped during the race to distract Atalanta. She stopped to collect them, allowing Hippomenes to win and marry her."
            },
            {
                title: "Atalanta and the Transformation",
                text: "After their marriage, Atalanta and her husband entered a sacred place and became involved in an act that angered the gods. In one tradition, they were transformed into lions as punishment. The story is sometimes connected with their failure to respect a sacred sanctuary and with Aphrodite's role in bringing about their marriage. The transformation became one of the most famous endings associated with Atalanta's story."
            }
        ],

        references: [
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation describing Atalanta's family, the Calydonian Boar Hunt and her marriage race.",
                url: "https://www.theoi.com/Text/Apollodorus3.html"
            },
            {
                title: "Ovid — Metamorphoses",
                description: "Ancient Roman poem preserving a version of Atalanta's race and the story of the golden apples.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0028"
            },
            {
                title: "Theoi Greek Mythology — Atalanta",
                description: "Reference collection covering Atalanta's mythology, family and adventures.",
                url: "https://www.theoi.com/Heroine/Atalanta.html"
            }
        ]
    },

    hector: {
        name: "⛉ Hector ⛉",
        title: "Prince of Troy and Greatest Trojan Warrior",
        image: "Images/Hector_Option.jpg",

        imageCredit: {
    artwork: "Hector and Andromache",
    artist: "Giovanni Maria Benzoni",
    photographer: "Metropolitan Museum of Art",
    license: "CC0 1.0",
    url: "https://commons.wikimedia.org/wiki/File:Hector_and_Andromache_MET_33163.jpg"
},

        family: [
            "<b>Parents:</b> Priam (Father), Hecuba (Mother)",
            "<b>Siblings:</b> Paris, Deiphobus, Helenus, Cassandra, Polyxena and several others",
            "<b>Children:</b> Astyanax",
            "<b>Spouses/Partners:</b> Andromache",
            "<b>Notable Lovers:</b> No other widely established lovers"
        ],

        symbols: [
            "<b>Symbols:</b> Spear, shield, helmet and Trojan armor",
            "<b>Sacred Animals:</b> No consistently established sacred animal",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Hector was the eldest son of King Priam and Queen Hecuba of Troy and the greatest warrior defending the city during the Trojan War. Unlike many heroes who sought personal glory, Hector was strongly motivated by his responsibility to protect his family and homeland. He was married to Andromache and had a young son named Astyanax. Hector was respected by both his allies and enemies for his courage, leadership and sense of duty. His most famous conflict was with Achilles, who eventually killed him after Hector had slain Patroclus. Hector's death marked one of the most tragic moments of the Trojan War.",

        myths: [
            {
                title: "Hector and Andromache",
                text: "Before returning to battle, Hector visited his wife Andromache and their young son Astyanax. Andromache begged him to remain inside the city because she feared he would be killed by the Greek warriors. Hector explained that he felt obligated to defend Troy and its people. Their farewell became one of the most emotional scenes in the Iliad, showing Hector's love for his family and his sense of duty."
            },
            {
                title: "Hector and Patroclus",
                text: "During the Trojan War, Patroclus entered battle wearing Achilles's armor in an attempt to help the struggling Greek army. Hector eventually confronted him and killed him with the help of the god Apollo and other Trojan warriors. Believing he had gained a great victory, Hector took Achilles's armor from Patroclus. However, the death of his companion caused Achilles to return to battle seeking revenge."
            },
            {
                title: "The Death of Hector",
                text: "After Patroclus's death, Achilles returned to the battlefield and challenged Hector outside the walls of Troy. Hector initially fled from Achilles, but eventually stopped and faced him in combat. Athena deceived Hector by appearing in the form of his brother Deiphobus, making him believe he had support. Achilles defeated Hector and dragged his body behind his chariot. Later, King Priam visited Achilles and begged for his son's body, and Achilles finally agreed to return it for burial."
            }
        ],

        references: [
            {
                title: "Homer — Iliad",
                description: "Ancient Greek epic describing Hector's role in the Trojan War, his family and his final battle with Achilles.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0133"
            },
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation containing the genealogy of the Trojan royal family and accounts of the Trojan War.",
                url: "https://www.theoi.com/Text/Apollodorus3.html"
            },
            {
                title: "Theoi Greek Mythology — Hector",
                description: "Reference collection covering Hector's mythology, family and role in the Trojan War.",
                url: "https://www.theoi.com/Heros/Hektor.html"
            }
        ]
    },

    cerberus: {
        name: "𓃡 Cerberus 𓃡",
        title: "Three-Headed Guardian of the Underworld",
        image: "Images/Cerberus_Option.jpg",

        imageCredit: {
    artwork: "Cerberus the Three-Headed Dog",
    artist: "Unknown",
    photographer: "Thomas Quine",
    license: "CC BY 2.0",
    url: "https://commons.wikimedia.org/wiki/File:Cerberus_the_three-headed_dog_(25239496470).jpg"
},

        family: [
            "<b>Parents:</b> Typhon (Father), Echidna (Mother)",
            "<b>Siblings:</b> Orthus, Hydra, Chimera, Sphinx and other monsters",
            "<b>Children:</b> No widely established children",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> None"
        ],

        symbols: [
            "<b>Symbols:</b> Three heads, serpent tail and chains",
            "<b>Sacred Animals:</b> Dog and serpent",
            "<b>Sacred Plants:</b> Aconite (associated with Cerberus in later traditions)"
        ],

        description: "Cerberus was the monstrous three-headed dog who guarded the entrance to the Underworld, preventing the dead from escaping and the living from entering without permission. He was the offspring of the monsters Typhon and Echidna and was traditionally described as having three heads, a serpent for a tail and snakes growing from his body. Cerberus served Hades and was feared by both mortals and gods. Although terrifying, he was eventually overcome by Heracles during his final labor, when the hero was ordered to bring the creature out of the Underworld.",

        myths: [
            {
                title: "Cerberus and the Underworld",
                text: "Cerberus guarded the entrance to the realm of Hades, ensuring that the souls of the dead remained inside and that living visitors could not enter freely. His terrifying appearance and strength made him an effective guardian. He was especially feared because he could prevent even powerful heroes from escaping the Underworld."
            },
            {
                title: "Heracles Captures Cerberus",
                text: "As his final labor, Heracles was ordered by King Eurystheus to capture Cerberus and bring him to the world above. Heracles traveled into the Underworld and received permission from Hades to take the creature, provided that he subdued it without using weapons. Heracles fought Cerberus with his bare hands and eventually managed to overpower him, bringing him to Eurystheus before returning him to the Underworld."
            },
            {
                title: "Orpheus and Cerberus",
                text: "When Orpheus traveled into the Underworld to retrieve his wife Eurydice, he used his extraordinary musical abilities to charm the creatures and spirits he encountered. His music softened the hearts of those who guarded the realm, including Cerberus, allowing him to pass. Orpheus's journey demonstrated the power of music even in the land of the dead."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem describing Cerberus's monstrous parentage and his place among the offspring of Typhon and Echidna.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation describing Cerberus and Heracles's final labor.",
                url: "https://www.theoi.com/Text/Apollodorus2.html"
            },
            {
                title: "Theoi Greek Mythology — Cerberus",
                description: "Reference collection covering Cerberus's mythology, family and role as guardian of the Underworld.",
                url: "https://www.theoi.com/Ther/KuonKerberos.html"
            }
        ]
    },

    cyclopes: {
        name: "👁 Cyclopes 👁",
        title: "One-Eyed Giants of Greek Mythology",
        image: "Images/Cyclopes_Option.jpg",

        imageCredit: {
    artwork: "Head of a Cyclops",
    artist: "Unknown",
    photographer: "Steven Lek",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Head_of_a_Cyclops_Colosseum.jpg"
},

        family: [
            "<b>Parents:</b> Uranus (Father), Gaia (Mother), referring to the Elder Cyclopes",
            "<b>Siblings:</b> Titans and Hecatoncheires, in the tradition of the Elder Cyclopes",
            "<b>Children:</b> Polyphemus has a son named Galatos in one tradition",
            "<b>Spouses/Partners:</b> No consistently established partners",
            "<b>Notable Lovers:</b> No widely established lovers"
        ],

        symbols: [
            "<b>Symbols:</b> Single eye, hammer, anvil and forge",
            "<b>Sacred Animals:</b> No consistently established sacred animal",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "The Cyclopes were a race of powerful one-eyed giants in Greek mythology. Different traditions describe more than one group of Cyclopes. The Elder Cyclopes, named Brontes, Steropes and Arges, were divine craftsmen who forged the thunderbolts of Zeus, the trident of Poseidon and the helmet of invisibility belonging to Hades. Another group consisted of the wild Cyclopes encountered by Odysseus during his journey home from Troy. These giants lived in caves, raised livestock and were known for their enormous strength and lack of respect for traditional laws and hospitality.",

        myths: [
            {
                title: "The Elder Cyclopes and the Olympian Gods",
                text: "The Elder Cyclopes were imprisoned by Uranus and later freed by Zeus during his conflict against the Titans. In gratitude, they gave Zeus his powerful thunderbolts, Poseidon his trident and Hades his helmet of invisibility. Their craftsmanship helped the Olympian gods defeat the Titans and establish their rule over the universe."
            },
            {
                title: "Odysseus and Polyphemus",
                text: "During his journey home from Troy, Odysseus and his companions entered the cave of Polyphemus, a Cyclops and son of Poseidon. Polyphemus trapped the men inside and began eating them. Odysseus eventually tricked the giant by telling him that his name was Nobody. After blinding Polyphemus with a sharpened wooden stake, Odysseus and his remaining companions escaped by hiding beneath the Cyclops's sheep. However, Odysseus later revealed his identity, causing Polyphemus to ask Poseidon to punish him."
            },
            {
                title: "The Cyclopes and Hephaestus",
                text: "The Elder Cyclopes were also associated with the workshops of Hephaestus, the god of blacksmiths and metalworking. They helped forge powerful weapons and divine equipment for the gods. Their enormous strength and craftsmanship made them important figures in the mythology surrounding divine weapons and the creation of thunderbolts."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem describing the Elder Cyclopes, their origins and their role in the conflict between the Titans and Olympians.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Homer — Odyssey",
                description: "Ancient Greek epic describing Odysseus's encounter with Polyphemus.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0135"
            },
            {
                title: "Theoi Greek Mythology — Cyclopes",
                description: "Reference collection explaining the different groups of Cyclopes and their mythology.",
                url: "https://www.theoi.com/Titan/Kyklopes.html"
            }
        ]
    },

    hydra: {
        name: "𓆕 Hydra 𓆕",
        title: "Many-Headed Serpent of Lerna",
        image: "Images/Hydra_Option.jpg",

        family: [
            "<b>Parents:</b> Typhon (Father), Echidna (Mother)",
            "<b>Siblings:</b> Cerberus, Orthus, Chimera, Sphinx and other monsters",
            "<b>Children:</b> No widely established children",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> None"
        ],

        symbols: [
            "<b>Symbols:</b> Multiple serpent heads, poisonous breath and venom",
            "<b>Sacred Animals:</b> Serpent",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "The Lernaean Hydra was a terrifying many-headed serpent that lived in the swamps of Lerna in the region of Argolis. It was the offspring of Typhon and Echidna and was raised by Hera to become an enemy of Heracles. The Hydra was famous for its ability to regenerate its heads: whenever one was cut off, two more could grow in its place. One of its heads was immortal, and its poisonous blood and breath made it extremely dangerous. The creature was eventually defeated by Heracles with the assistance of his nephew Iolaus during the second of his Twelve Labors.",

        myths: [
            {
                title: "Heracles and the Lernaean Hydra",
                text: "During his second labor, Heracles was ordered to defeat the Hydra, which terrorized the region of Lerna. Each time Heracles cut off one of its heads, two more grew in its place. His nephew Iolaus helped him by burning the necks after each head was removed, preventing them from regenerating. Heracles eventually destroyed the immortal head and buried it beneath a heavy rock, defeating the monster."
            },
            {
                title: "The Hydra's Poison",
                text: "After defeating the Hydra, Heracles dipped his arrows into its poisonous blood, making them deadly to anyone wounded by them. These poisoned arrows became an important part of several later adventures. However, the poison eventually contributed to Heracles's own suffering when his wife Deianira unknowingly used a substance connected with the centaur Nessus to prepare a poisoned garment for him."
            },
            {
                title: "The Hydra and the Crab",
                text: "While Heracles fought the Hydra, Hera sent a giant crab to assist the monster. The crab attacked Heracles and attempted to distract him during the battle. Heracles eventually crushed it under his foot before continuing his fight against the Hydra. In some traditions, Hera later placed the crab among the stars as the constellation Cancer."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem identifying the Hydra as one of the monstrous offspring of Typhon and Echidna.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation describing Heracles's battle against the Hydra.",
                url: "https://www.theoi.com/Text/Apollodorus2.html"
            },
            {
                title: "Theoi Greek Mythology — Lernaean Hydra",
                description: "Reference collection covering the Hydra's origins, abilities and defeat by Heracles.",
                url: "https://www.theoi.com/Ther/DrakonHydra.html"
            }
        ]
    },

    minotaur: {
        name: "𓄀 Minotaur 𓄀",
        title: "Bull-Headed Monster of the Labyrinth",
        image: "Images/Minotaur_Option.jpg",

        imageCredit: {
    artwork: "Statue of the Minotaur",
    artist: "Myron (original sculpture attribution)",
    photographer: "George E. Koronaios",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Statue_of_the_Minotaur_(Roman_copy_after_an_original_by_Myron)_at_the_National_Archaeological_Museum_of_Athens_on_3_April_2018.jpg"
},

        family: [
            "<b>Parents:</b> The Cretan Bull (Father), Pasiphae (Mother)",
            "<b>Siblings:</b> Ariadne, Phaedra, Androgeus, Catreus, Deucalion and other children of Pasiphae and Minos",
            "<b>Children:</b> No widely established children",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> None"
        ],

        symbols: [
            "<b>Symbols:</b> Bull horns, labyrinth and double axe",
            "<b>Sacred Animals:</b> Bull",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "The Minotaur was a monstrous creature with the body of a human and the head of a bull. He was born from the union of Queen Pasiphae of Crete and a magnificent bull sent by Poseidon. His birth was considered a terrible disgrace, and King Minos ordered the architect Daedalus to construct a massive labyrinth to imprison him. The creature was fed human sacrifices sent from Athens until the hero Theseus entered the labyrinth and defeated him. The Minotaur's story became one of the most famous Greek myths involving monsters, sacrifice and heroic adventures.",

        myths: [
            {
                title: "The Birth of the Minotaur",
                text: "King Minos of Crete failed to sacrifice a magnificent bull sent by Poseidon, angering the god of the sea. As punishment, Poseidon caused Minos's wife Pasiphae to develop an unnatural desire for the animal. With the help of the craftsman Daedalus, Pasiphae concealed herself inside a wooden cow and eventually gave birth to the Minotaur. The creature was named Asterion in some traditions and was described as having the body of a man and the head of a bull."
            },
            {
                title: "The Minotaur and the Labyrinth",
                text: "King Minos ordered Daedalus to construct a complicated maze beneath his palace at Knossos to imprison the Minotaur. The Labyrinth was designed so that anyone entering it would become lost and struggle to find the exit. As punishment for a conflict between Crete and Athens, young men and women were periodically sent into the maze as sacrifices for the creature."
            },
            {
                title: "Theseus and the Minotaur",
                text: "Theseus volunteered to travel to Crete and defeat the Minotaur, hoping to end the suffering of Athens. Ariadne, the daughter of King Minos, fell in love with him and gave him a ball of thread to help him find his way through the Labyrinth. Theseus followed the thread, confronted the Minotaur and killed him. He then escaped the maze with the remaining Athenian youths."
            }
        ],

        references: [
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation describing the birth of the Minotaur and the story of Theseus.",
                url: "https://www.theoi.com/Text/Apollodorus3.html"
            },
            {
                title: "Diodorus Siculus — Library of History, Book 4",
                description: "Ancient historical work preserving a detailed account of Pasiphae, the Cretan Bull and the Minotaur.",
                url: "https://www.theoi.com/Text/DiodorusSiculus4.html"
            },
            {
                title: "Theoi Greek Mythology — Minotaur",
                description: "Reference collection covering the Minotaur's origins, family and defeat by Theseus.",
                url: "https://www.theoi.com/Ther/Minotauros.html"
            }
        ]
    },

    medusa: {
        name: "𓆗 Medusa 𓆗",
        title: "Mortal Gorgon with the Power to Turn People to Stone",
        image: "Images/Medusa_Option.avif",

        imageCredit: {
    artwork: "Medusa",
    artist: "Gian Lorenzo Bernini",
    photographer: "Jastrow",
    license: "Public domain",
    url: "https://commons.wikimedia.org/wiki/File:Medusa_Bernini_Musei_Capitolini_MC1166_n2.jpg"
},

        family: [
            "<b>Parents:</b> Phorcys (Father), Ceto (Mother)",
            "<b>Siblings:</b> Stheno and Euryale (Gorgon Sisters); the Graeae and other children of Phorcys and Ceto",
            "<b>Children:</b> Pegasus and Chrysaor",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> Poseidon"
        ],

        symbols: [
            "<b>Symbols:</b> Serpent hair, petrifying gaze and Gorgoneion (her severed head)",
            "<b>Sacred Animals:</b> Serpent",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Medusa was one of the three Gorgons, monstrous sisters known for their terrifying appearance and ability to turn anyone who looked directly at them into stone. Unlike her immortal sisters Stheno and Euryale, Medusa was mortal. She was the daughter of the sea deities Phorcys and Ceto. In Hesiod's account, Medusa was associated with Poseidon, and her children Pegasus and Chrysaor emerged from her body after Perseus beheaded her. A later Roman version by Ovid describes Medusa as a beautiful woman transformed into a Gorgon by Minerva, the Roman equivalent of Athena. Her story became one of the most recognizable myths in Greek mythology.",

        myths: [
            {
                title: "Medusa and the Gorgons",
                text: "Medusa was the only mortal among the three Gorgon sisters, who were daughters of Phorcys and Ceto. Her appearance was terrifying, with living serpents for hair and a gaze capable of turning anyone who looked directly at her into stone. Her sisters Stheno and Euryale were immortal, making Medusa the only one who could be killed. The Gorgons lived far beyond the inhabited world and were feared by gods and mortals alike."
            },
            {
                title: "Perseus and the Beheading of Medusa",
                text: "King Polydectes sent Perseus to obtain Medusa's head, believing the mission would be impossible. With help from Athena and Hermes, Perseus received special equipment that allowed him to approach the Gorgon safely. He used the reflection in his polished shield to avoid looking directly at her and cut off her head while she slept. Pegasus and Chrysaor emerged from Medusa's body, and Perseus later used her head to turn several enemies to stone."
            },
            {
                title: "The Birth of Pegasus and Chrysaor",
                text: "After Perseus cut off Medusa's head, two extraordinary beings emerged from her body: Pegasus, the winged horse, and Chrysaor, a warrior often described as golden-sworded. They were the children of Medusa and Poseidon. Their unusual birth became one of the most famous details associated with the Gorgon and connected her mythology with the origins of Pegasus."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem describing Medusa's family, her relationship with Poseidon and the birth of Pegasus and Chrysaor.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation describing Perseus's journey and the defeat of Medusa.",
                url: "https://www.theoi.com/Text/Apollodorus2.html"
            },
            {
                title: "Theoi Greek Mythology — Medusa",
                description: "Reference collection covering Medusa's origins, family and mythology.",
                url: "https://www.theoi.com/Pontios/Gorgones.html"
            }
        ]
    },

    pegasus: {
        name: "♘ Pegasus ♘",
        title: "Divine Winged Horse",
        image: "Images/Pegasus_Option.jpg",

        imageCredit: {
    artwork: "Pegasus Statue in the Boboli Gardens",
    artist: "Unknown",
    photographer: "Rufus46",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Pegasus_Boboli-Garten_Florenz-03.jpg"
},

        family: [
            "<b>Parents:</b> Poseidon (Father), Medusa (Mother)",
            "<b>Siblings:</b> Chrysaor",
            "<b>Children:</b> No widely established children",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> None"
        ],

        symbols: [
            "<b>Symbols:</b> Wings, white horse and spring of Hippocrene",
            "<b>Sacred Animals:</b> Horse",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "Pegasus was the magnificent winged horse born from the body of Medusa after she was beheaded by Perseus. He was the child of Poseidon and Medusa and was closely associated with divine power, flight and inspiration. Pegasus became the companion of the hero Bellerophon, helping him defeat the monstrous Chimera. In later traditions, Pegasus eventually joined the service of Zeus and carried his thunderbolts. He was also associated with the creation of the spring of Hippocrene on Mount Helicon, which became sacred to the Muses and inspiration in poetry.",

        myths: [
            {
                title: "The Birth of Pegasus",
                text: "When Perseus beheaded Medusa, the winged horse Pegasus emerged from her body alongside Chrysaor. Pegasus was the child of Medusa and Poseidon and was unlike any ordinary horse because of his enormous wings and supernatural abilities. He eventually became one of the most famous creatures in Greek mythology."
            },
            {
                title: "Bellerophon and Pegasus",
                text: "The hero Bellerophon wanted to capture Pegasus and use him during his adventures. With guidance from Athena, he received a golden bridle that allowed him to tame the winged horse. Pegasus became his companion and helped him defeat the Chimera, a terrifying monster that breathed fire. Their victory made Bellerophon famous throughout the Greek world."
            },
            {
                title: "Pegasus and Mount Olympus",
                text: "After Bellerophon's downfall, Pegasus continued his existence among the gods. In later traditions, he became associated with Zeus and carried the god's thunderbolts. Pegasus was also connected with the spring of Hippocrene, which was said to have appeared when his hoof struck Mount Helicon. The spring became sacred to the Muses and was associated with poetic inspiration."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem describing Pegasus's birth from Medusa and his connection to Poseidon.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Apollodorus — The Library",
                description: "Ancient mythological compilation describing Pegasus and Bellerophon's adventures.",
                url: "https://www.theoi.com/Text/Apollodorus2.html"
            },
            {
                title: "Theoi Greek Mythology — Pegasus",
                description: "Reference collection covering Pegasus's birth, family and mythology.",
                url: "https://www.theoi.com/Ther/HipposPegasos.html"
            }
        ]
    },

    chimera: {
        name: "𓄇 Chimera 𓄇",
        title: "Fire-Breathing Hybrid Monster",
        image: "Images/Chimera_Option.jpg",

        imageCredit: {
    artwork: "Chimera of Arezzo",
    artist: "Unknown (ancient Etruscan sculptor)",
    photographer: "Sailko",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Chimera_d%27arezzo,_fi,_03.JPG"
},

        family: [
            "<b>Parents:</b> Typhon (Father), Echidna (Mother) in one tradition",
            "<b>Siblings:</b> Cerberus, Hydra, Orthus, Sphinx and other monsters",
            "<b>Children:</b> The Nemean Lion and Sphinx in some traditions",
            "<b>Spouses/Partners:</b> Orthus in one tradition",
            "<b>Notable Lovers:</b> No other widely established lovers"
        ],

        symbols: [
            "<b>Symbols:</b> Lion's head, goat's body, serpent's tail and flames",
            "<b>Sacred Animals:</b> Lion, goat and serpent",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "The Chimera was a terrifying fire-breathing monster whose body combined the features of several different animals. It was most commonly described as having the head of a lion, the body of a goat and the tail of a serpent, although some accounts describe additional animal heads. The Chimera was traditionally the offspring of Typhon and Echidna and lived in Lycia, where it devastated the surrounding countryside. The hero Bellerophon eventually defeated the monster while riding the winged horse Pegasus. The Chimera became a symbol of monstrous hybrid creatures and impossible challenges.",

        myths: [
            {
                title: "The Origins of the Chimera",
                text: "The Chimera was described as one of the monstrous offspring of Typhon and Echidna, two of the most terrifying beings in Greek mythology. Its unusual body combined the features of a lion, goat and serpent, and it possessed the ability to breathe fire. The creature lived in Lycia and terrorized the surrounding region, making it a threat to both people and livestock."
            },
            {
                title: "Bellerophon and the Chimera",
                text: "King Iobates of Lycia ordered Bellerophon to defeat the Chimera, believing the task would kill the hero. Riding Pegasus, Bellerophon attacked the monster from the air and avoided its fiery breath. In one famous account, he used a weapon tipped with lead, which melted inside the Chimera's fiery mouth and caused its defeat. Bellerophon survived the mission and became celebrated for his victory."
            },
            {
                title: "The Chimera and the Monsters of Greek Mythology",
                text: "The Chimera belonged to a family of extraordinary monsters that included Cerberus, the Hydra and the Sphinx. These creatures were associated with the destructive and chaotic forces of the world and frequently appeared as challenges for Greek heroes. The Chimera's unusual combination of animal features made it one of the most recognizable monsters in ancient Greek art and literature."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem describing the Chimera's monstrous parentage and its place among the offspring of Typhon and Echidna.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Homer — Iliad",
                description: "Ancient Greek epic mentioning the Chimera and its defeat by Bellerophon.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0133"
            },
            {
                title: "Theoi Greek Mythology — Chimera",
                description: "Reference collection covering the Chimera's mythology, family and appearance.",
                url: "https://www.theoi.com/Ther/Khimaera.html"
            }
        ]
    },

    sphinx: {
        name: "𓄂𓆃 Sphinx 𓄂𓆃",
        title: "Winged Monster of Thebes",
        image: "Images/Sphinx_Option.jpg",

        imageCredit: {
    artwork: "Naxian Sphinx",
    artist: "Unknown",
    photographer: "Ricardo André Frantz",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:028MAD_Sphinx.jpg"
},

        family: [
            "<b>Parents:</b> Orthus and Chimera in one tradition; Typhon and Echidna in another",
            "<b>Siblings:</b> Other monsters associated with Echidna and Typhon, depending on the tradition",
            "<b>Children:</b> No widely established children",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> None"
        ],

        symbols: [
            "<b>Symbols:</b> Lion's body, woman's head, wings and riddles",
            "<b>Sacred Animals:</b> Lion and eagle",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "The Sphinx was a monstrous creature in Greek mythology, usually depicted with the body of a lion, the head of a woman and the wings of a bird. She was associated with the city of Thebes, where she terrorized travelers by presenting them with a difficult riddle. Anyone who failed to solve the riddle was killed. The Sphinx was eventually defeated by Oedipus, who correctly answered her famous question about the creature that walks on four legs in the morning, two legs at noon and three legs in the evening. Her defeat allowed Oedipus to enter Thebes and become its king.",

        myths: [
            {
                title: "The Sphinx and the Riddle of Thebes",
                text: "The Sphinx was sent to terrorize the city of Thebes and its surrounding lands. She stopped travelers and challenged them to solve a mysterious riddle. Those who failed were killed, leaving the people of Thebes desperate for a solution. The riddle asked what creature walks on four legs in the morning, two legs at noon and three legs in the evening. The answer was a human being, who crawls as a baby, walks upright as an adult and uses a walking stick in old age."
            },
            {
                title: "Oedipus Defeats the Sphinx",
                text: "When Oedipus arrived in Thebes, he encountered the Sphinx and successfully solved her riddle. The creature was defeated by his answer, and according to different versions of the story, she either killed herself by throwing herself from a cliff or was destroyed in another way. The people of Thebes celebrated Oedipus as their savior and eventually made him king."
            },
            {
                title: "The Sphinx and Her Origins",
                text: "Different ancient traditions describe the Sphinx as the offspring of several monstrous beings. Hesiod connects her with Orthus and Chimera, while Apollodorus gives Typhon and Echidna as her parents. These differing accounts place her among the many dangerous creatures associated with the monstrous family of Greek mythology."
            }
        ],

        references: [
            {
                title: "Hesiod — Theogony",
                description: "Ancient Greek poem mentioning the Sphinx and one tradition of her parentage.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0129"
            },
            {
                title: "Sophocles — Oedipus the King",
                description: "Ancient Greek tragedy centered on Oedipus and the events surrounding his rule in Thebes.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:abo:tlg:0011:002"
            },
            {
                title: "Theoi Greek Mythology — Sphinx",
                description: "Reference collection describing the Sphinx's origins, appearance and connection with Thebes.",
                url: "https://www.theoi.com/Ther/Sphinx.html"
            }
        ]
    },

    sirens: {
        name: "𓆟 Sirens 𓆟",
        title: "Enchanting Creatures of the Sea",
        image: "Images/Siren_Option.jpg",

        imageCredit: {
    artwork: "Funerary Statue of a Siren from Kerameikos",
    artist: "Unknown",
    photographer: "George E. Koronaios",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Funerary_statue_of_a_Siren_from_the_ancient_cemetery_of_Kerameikos._330-320_B.C.jpg"
},

        family: [
            "<b>Parents:</b> Achelous (Father); one tradition names the Muse Melpomene as their mother",
            "<b>Siblings:</b> Other children of Achelous in different traditions",
            "<b>Children:</b> No widely established children",
            "<b>Spouses/Partners:</b> None",
            "<b>Notable Lovers:</b> None"
        ],

        symbols: [
            "<b>Symbols:</b> Musical instruments, enchanting songs, feathers and wings",
            "<b>Sacred Animals:</b> Birds",
            "<b>Sacred Plants:</b> No consistently established sacred plant"
        ],

        description: "The Sirens were mysterious creatures who used their beautiful voices and enchanting songs to lure sailors toward dangerous waters and their deaths. In early Greek mythology, they were commonly depicted as beings with the bodies of birds and the heads or upper bodies of women, rather than the fish-tailed appearance associated with later mermaid traditions. Their origins vary between ancient accounts, but they were often described as daughters of the river god Achelous and one of the Muses. The Sirens were famously encountered by Odysseus during his journey home from Troy. Their irresistible music represented the dangers of temptation, curiosity and the desire for forbidden knowledge.",

        myths: [
            {
                title: "Odysseus and the Sirens",
                text: "During his journey home from Troy, Odysseus sailed past the island of the Sirens. Their enchanting songs promised knowledge and wisdom to anyone who listened, but sailors who approached them were doomed to die. Following Circe's advice, Odysseus ordered his crew to cover their ears with beeswax and tie him securely to the ship's mast. He was able to hear the Sirens' song without being able to reach them, allowing the ship to pass safely."
            },
            {
                title: "Orpheus and the Sirens",
                text: "The Sirens also attempted to lure the Argonauts toward their island during the voyage of the Argo. However, the hero and musician Orpheus played his lyre so beautifully that his music drowned out the Sirens' voices. The Argonauts continued their journey without falling under the creatures' influence. This story demonstrated the extraordinary power of music and artistic skill."
            },
            {
                title: "The Sirens and Persephone",
                text: "One tradition explains that the Sirens were originally companions or attendants of Persephone. After Persephone was taken by Hades, they searched for her and were eventually given bird-like bodies. In another version, their transformation was connected with their failure to prevent her abduction. The Sirens later settled on an island and became known for their dangerous songs."
            }
        ],

        references: [
            {
                title: "Homer — Odyssey",
                description: "Ancient Greek epic describing Odysseus's encounter with the Sirens and his efforts to resist their song.",
                url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0135"
            },
            {
                title: "Apollonius of Rhodes — Argonautica",
                description: "Ancient Greek epic describing the Argonauts' encounter with the Sirens and Orpheus's music.",
                url: "https://www.theoi.com/Text/ApolloniusRhodius4.html"
            },
            {
                title: "Theoi Greek Mythology — Sirens",
                description: "Reference collection covering the Sirens' origins, appearance and mythology.",
                url: "https://www.theoi.com/Pontios/Seirenes.html"
            }
        ]
    },


    tiresias: {
        name: "𖦹 Tiresias 𖦹",
        title: "The Blind Prophet of Thebes",
        image: "Images/Tiresias_Option.jpg",

        family: [
            "<b>Parents:</b> Everes and Chariclo, a nymph.",
            "<b>Siblings:</b> None widely recorded.",
            "<b>Children:</b> Manto, a prophetess, and other children in some traditions.",
            "<b>Spouses/Partners:</b> None widely established.",
            "<b>Notable Lovers:</b> None widely recorded."
        ],

        symbols: [
            "<b>Symbols:</b> A walking staff, a prophetic seat, and signs of divination.",
            "<b>Sacred Animals:</b> Snakes, connected to the story of his transformation.",
            "<b>Sacred Plants:</b> None specifically established."
        ],

        description: "Tiresias was a famous blind prophet of Thebes who possessed extraordinary knowledge of the future. Ancient stories offer different explanations for his blindness and prophetic abilities. In one tradition, he was blinded after seeing the goddess Athena bathing, while in another, he was blinded by Hera after settling an argument between her and Zeus. Zeus compensated him by granting him the gift of prophecy. Tiresias was also said to have lived for an unusually long time and to have experienced life as both a man and a woman.",

        myths: [
            {
                title: "The Transformation of Tiresias",
                text: "According to one tradition, Tiresias encountered two snakes mating and struck them with his staff. He was transformed into a woman and lived that way for seven years. When he later encountered the same snakes and struck them again, he returned to being a man."
            },
            {
                title: "The Dispute Between Zeus and Hera",
                text: "Zeus and Hera once argued about whether men or women experienced greater pleasure. Because Tiresias had lived as both sexes, they asked him to settle the dispute. His answer angered Hera, who blinded him. Zeus then granted him the gift of prophecy."
            },
            {
                title: "Tiresias and Oedipus",
                text: "In Sophocles' tragedy Oedipus the King, Tiresias is summoned to help discover who caused the plague in Thebes. Although reluctant to reveal the truth, he eventually tells Oedipus that the king himself is responsible for the city's suffering."
            }
        ],

        references: [
            {
                title: "Apollodorus – The Library",
                description: "Ancient account of Tiresias' blindness, transformation, and prophetic abilities.",
                url: "https://www.theoi.com/Text/Apollodorus3.html"
            },
            {
                title: "Ovid – Metamorphoses, Book III",
                description: "Retells the transformation of Tiresias and his involvement in the dispute between Zeus and Hera.",
                url: "https://www.theoi.com/Text/OvidMetamorphoses3.html"
            },
            {
                title: "Sophocles – Oedipus the King",
                description: "A Greek tragedy featuring Tiresias and his revelation to Oedipus.",
                url: "https://www.perseus.tufts.edu/hopper/"
            }
        ]
    },

    hyacinthus: {
        name: "⚘ Hyacinthus ⚘",
        title: "The Beloved of Apollo",
        image: "Images/Hyacinthus_Option.jpg",

        imageCredit: {
    artwork: "Statue of an Ephebe (traditionally identified as Narcissus or Hyacinthus)",
    artist: "Unknown",
    photographer: "Marie-Lan Nguyen",
    license: "Public domain",
    url: "https://commons.wikimedia.org/wiki/File:Ephebe_Narcissus_Louvre_Ma457.jpg"
},

        family: [
            "<b>Parents:</b> In one tradition, Pierus and Clio, one of the Muses. Other traditions give him different parentage.",
            "<b>Siblings:</b> None widely established.",
            "<b>Children:</b> None widely recorded.",
            "<b>Spouses/Partners:</b> None widely established.",
            "<b>Notable Lovers:</b> Apollo; Zephyrus is also associated with him in later traditions."
        ],

        symbols: [
            "<b>Symbols:</b> The hyacinth flower, a discus, and flowers bearing markings resembling his name.",
            "<b>Sacred Animals:</b> None specifically established.",
            "<b>Sacred Plants:</b> The hyacinth flower, which was said to have grown from his blood."
        ],

        description: "Hyacinthus was a beautiful Spartan youth loved by the god Apollo. He was admired for his beauty and became the companion of Apollo, who taught him activities such as hunting and athletic sports. During a discus-throwing contest, Hyacinthus was accidentally struck and killed by the discus. Apollo was devastated by his death, and a flower grew from the ground where his blood had fallen. The flower became known as the hyacinth and served as a reminder of their love and loss.",

        myths: [
            {
                title: "The Death of Hyacinthus",
                text: "While practicing discus throwing with Apollo, Hyacinthus was struck by a discus and fatally wounded. Some versions say that the wind god Zephyrus, jealous of Apollo's affection for the youth, redirected the discus toward him. Apollo tried desperately to save Hyacinthus, but he could not prevent his death."
            },
            {
                title: "The Birth of the Hyacinth Flower",
                text: "After Hyacinthus died, Apollo mourned him deeply. From the blood of the young man, a beautiful flower grew. Apollo gave the flower the name of his beloved, ensuring that Hyacinthus would be remembered."
            },
            {
                title: "The Hyacinthia Festival",
                text: "The people of Sparta honored Hyacinthus through the Hyacinthia, an important religious festival held in his memory. The celebration included mourning rituals and later festivities honoring Apollo, reflecting the connection between the mortal youth and the god."
            }
        ],

        references: [
            {
                title: "Apollodorus – The Library",
                description: "Describes Hyacinthus' parentage and his relationship with Apollo.",
                url: "https://www.theoi.com/Text/Apollodorus1.html"
            },
            {
                title: "Ovid – Metamorphoses, Book X",
                description: "Retells the death of Hyacinthus and the creation of the flower.",
                url: "https://www.theoi.com/Text/OvidMetamorphoses10.html"
            }
        ]
    },

    ariadne: {
        name: "𓍼 Ariadne 𓍼",
        title: "Princess of Crete",
        image: "Images/Ariadne_Option.jpg",

        imageCredit: {
    artwork: "Sleeping Ariadne",
    artist: "Unknown",
    photographer: "Wknight94",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Sleeping_Ariadne_2.jpg"
},

        family: [
            "<b>Parents:</b> King Minos of Crete and Queen Pasiphae.",
            "<b>Siblings:</b> Phaedra, Androgeus, Deucalion, Glaucus, and the Minotaur, among others.",
            "<b>Children:</b> Thoas, Staphylus, Oenopion, and Peparethus in one tradition.",
            "<b>Spouses/Partners:</b> Dionysus, the god of wine and celebration, in the best-known tradition.",
            "<b>Notable Lovers:</b> Theseus, whom she helped escape the Labyrinth."
        ],

        symbols: [
            "<b>Symbols:</b> A ball of thread, a crown, and the Labyrinth.",
            "<b>Sacred Animals:</b> None specifically established.",
            "<b>Sacred Plants:</b> None specifically established."
        ],

        description: "Ariadne was a Cretan princess, daughter of King Minos and Queen Pasiphae. She is best known for helping Theseus survive the Labyrinth and defeat the Minotaur by giving him a ball of thread to find his way back. After escaping Crete with Theseus, she was abandoned on the island of Naxos in one well-known version of the story. Dionysus later found her and made her his wife. Some traditions describe her as becoming immortal and receiving a place among the stars.",

        myths: [
            {
                title: "Ariadne and the Labyrinth",
                text: "When Theseus arrived in Crete to face the Minotaur, Ariadne fell in love with him and decided to help him. She gave him a ball of thread so that he could follow it through the Labyrinth and find his way out after killing the monster. With her help, Theseus escaped and left Crete with her."
            },
            {
                title: "The Abandonment at Naxos",
                text: "During the journey away from Crete, Theseus left Ariadne behind on the island of Naxos. Ancient accounts differ about why he abandoned her. In one famous version, Dionysus discovered her there and fell in love with her."
            },
            {
                title: "Ariadne and Dionysus",
                text: "Dionysus took Ariadne as his wife and gave her a divine crown. In some traditions, the crown was later placed among the stars as the constellation Corona Borealis. Other accounts describe Ariadne receiving immortality through her marriage to the god."
            }
        ],

        references: [
            {
                title: "Apollodorus – Epitome",
                description: "Describes Ariadne's assistance to Theseus, her abandonment, and her relationship with Dionysus.",
                url: "https://www.theoi.com/Text/ApollodorusE.html"
            },
            {
                title: "Ovid – Metamorphoses, Book VIII",
                description: "Includes the story of Theseus, the Labyrinth, and Ariadne.",
                url: "https://www.theoi.com/Text/OvidMetamorphoses8.html"
            }
        ]
    },

    penelope: {
        name: "♕ Penelope ♕",
        title: "The Faithful Queen of Ithaca",
        image: "Images/Penelope_Option.jpg",

        imageCredit: {
    artwork: "Penelope",
    artist: "Leonidas Drosis",
    photographer: "Deiadameian",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Penelope_statue_by_Leonidas_Drosis_in_the_National_Glyptotheque_Athens_Greece_06.jpg"
},

        family: [
            "<b>Parents:</b> Icarius of Sparta and Periboea in one tradition.",
            "<b>Siblings:</b> None widely established.",
            "<b>Children:</b> Telemachus, her son with Odysseus.",
            "<b>Spouses/Partners:</b> Odysseus, king of Ithaca.",
            "<b>Notable Lovers:</b> None in the traditional account; she remained faithful to Odysseus."
        ],

        symbols: [
            "<b>Symbols:</b> A loom, a weaving shuttle, and a woven burial cloth.",
            "<b>Sacred Animals:</b> None specifically established.",
            "<b>Sacred Plants:</b> None specifically established."
        ],

        description: "Penelope was the queen of Ithaca and the wife of the hero Odysseus. During the twenty years of his absence following the Trojan War, she remained faithful to him while many suitors attempted to marry her and claim his kingdom. Known for her intelligence, patience, and loyalty, Penelope delayed the suitors by promising to choose a husband after finishing a burial shroud for Odysseus' father, Laertes. She secretly unraveled the cloth each night, allowing her to postpone her decision for years.",

        myths: [
            {
                title: "The Trick of the Burial Shroud",
                text: "With many suitors pressuring her to remarry, Penelope promised to choose one after completing a burial shroud for Laertes. However, she secretly unraveled the cloth every night after weaving during the day. She managed to deceive the suitors for three years before her trick was discovered."
            },
            {
                title: "The Return of Odysseus",
                text: "When Odysseus finally returned to Ithaca disguised as a beggar, Penelope did not immediately recognize him. She remained cautious because she had been surrounded by deception for years. Odysseus eventually revealed his identity and defeated the suitors who had occupied their home."
            },
            {
                title: "The Test of the Marriage Bed",
                text: "After Odysseus revealed himself, Penelope tested him by pretending that their marriage bed had been moved. Odysseus immediately objected because he had built the bed around the trunk of an olive tree, making it impossible to move without destroying it. His reaction proved his identity to Penelope."
            }
        ],

        references: [
            {
                title: "Homer – The Odyssey",
                description: "The ancient epic describing Penelope's loyalty, intelligence, and reunion with Odysseus.",
                url: "https://www.theoi.com/Text/HomerOdyssey1.html"
            },
            {
                title: "The Perseus Digital Library",
                description: "Ancient Greek literature and translations, including Homer's Odyssey.",
                url: "https://www.perseus.tufts.edu/hopper/"
            }
        ]
    },

    andromeda: {
        name: "⛓ Andromeda ⛓",
        title: "The Princess Saved by Perseus",
        image: "Images/Andromeda_Option.jpg",

        imageCredit: {
    artwork: "Andromeda at Golden Stair Cascade, Peterhof",
    artist: "Unknown",
    photographer: "Yair Haklai",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Andromeda-Golden_stair_Cascade-_Peterhof.jpg"
},

        family: [
            "<b>Parents:</b> King Cepheus of Ethiopia and Queen Cassiopeia.",
            "<b>Siblings:</b> None widely established.",
            "<b>Children:</b> Perses, Alcaeus, Heleus, Mestor, Sthenelus, Electryon, and Gorgophone in one tradition.",
            "<b>Spouses/Partners:</b> Perseus, the hero who rescued her.",
            "<b>Notable Lovers:</b> None widely recorded."
        ],

        symbols: [
            "<b>Symbols:</b> Chains, a sea monster, and the constellation Andromeda.",
            "<b>Sacred Animals:</b> None specifically established.",
            "<b>Sacred Plants:</b> None specifically established."
        ],

        description: "Andromeda was an Ethiopian princess, daughter of King Cepheus and Queen Cassiopeia. After Cassiopeia boasted that her beauty surpassed that of the Nereids, Poseidon sent a sea monster to punish the kingdom. An oracle declared that Andromeda had to be sacrificed to save her people, so she was chained to a rock near the sea. The hero Perseus discovered her and rescued her from the monster. The two later married, and Andromeda was eventually placed among the stars as a constellation.",

        myths: [
            {
                title: "The Sacrifice of Andromeda",
                text: "After Cassiopeia offended the sea deities with her boast, Poseidon sent a sea monster to attack Ethiopia. To save the kingdom, Andromeda was chained to a rock as a sacrifice. Perseus arrived and, after defeating the monster, rescued the princess."
            },
            {
                title: "The Marriage of Perseus and Andromeda",
                text: "After rescuing Andromeda, Perseus wished to marry her. However, her previous suitor Phineus and his followers challenged Perseus. Using Medusa's severed head, Perseus turned his enemies to stone and was able to marry Andromeda."
            },
            {
                title: "Andromeda Among the Stars",
                text: "After her death, Andromeda was placed in the heavens as a constellation. Her story is connected to the constellations Perseus, Cassiopeia, and Cetus, which represent Perseus, her mother, and the sea monster."
            }
        ],

        references: [
            {
                title: "Ovid – Metamorphoses, Book IV",
                description: "Retells the rescue of Andromeda by Perseus and the events surrounding her sacrifice.",
                url: "https://www.theoi.com/Text/OvidMetamorphoses4.html"
            },
            {
                title: "Apollodorus – The Library",
                description: "Contains the mythological genealogy and adventures of Perseus and Andromeda.",
                url: "https://www.theoi.com/Text/Apollodorus2.html"
            }
        ]
    },

    circe: {
        name: "⛥ Circe ⛥",
        title: "The Enchantress of Aeaea",
        image: "Images/Circe_Option.jpg",

        imageCredit: {
    artwork: "Circé (1866)",
    artist: "Pierre Alexandre Schoenewerk",
    photographer: "Thesupermat",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Circ%C3%A9_-_1866_-_Pierre_Alexandre_Schoenewerk_-_Cour_du_Carroussel_-_Aile_de_Flore_-_Palais_du_Louvre.jpg"
},

        family: [
            "<b>Parents:</b> Helios, the sun god, and Perse, an Oceanid.",
            "<b>Siblings:</b> Aeetes and Pasiphae, among others.",
            "<b>Children:</b> Telegonus, Telemachus, and other children in later traditions; accounts differ.",
            "<b>Spouses/Partners:</b> None consistently established.",
            "<b>Notable Lovers:</b> Odysseus; Picus appears as a lover in Roman mythology."
        ],

        symbols: [
            "<b>Symbols:</b> A magic wand, a potion, a drinking cup, and a cauldron.",
            "<b>Sacred Animals:</b> Lions and wolves, which appear as enchanted animals around her home.",
            "<b>Sacred Plants:</b> Magical herbs and poisonous plants, especially moly, an herb used in the story of Odysseus."
        ],

        description: "Circe was a powerful enchantress and goddess of magic who lived on the island of Aeaea. Daughter of the sun god Helios, she was skilled in potions, herbs, and spells. In Homer's Odyssey, she transformed several of Odysseus' companions into pigs after they arrived on her island. With help from the god Hermes, Odysseus resisted her magic and eventually convinced her to restore his men. Circe later became an important guide to Odysseus, helping him prepare for his journey into the Underworld.",

        myths: [
            {
                title: "The Transformation of Odysseus' Men",
                text: "When Odysseus and his companions arrived on Aeaea, Circe welcomed some of the men into her home. She offered them food and drink containing a magical potion, then transformed them into pigs. Odysseus confronted her with the protection of a special herb called moly, provided by Hermes, and eventually persuaded her to restore his companions."
            },
            {
                title: "Circe and the Journey to the Underworld",
                text: "After Odysseus spent time on Aeaea, Circe helped him continue his journey. She explained how to reach the Underworld and instructed him on how to communicate with the spirits of the dead, including the prophet Tiresias."
            },
            {
                title: "Circe and Glaucus",
                text: "In Ovid's Metamorphoses, the sea god Glaucus asked Circe to help him win the love of the nymph Scylla. Circe instead became jealous and transformed Scylla into a terrifying sea monster. This is a Roman literary version of the myth."
            }
        ],

        references: [
            {
                title: "Homer – The Odyssey",
                description: "The ancient epic describing Circe's encounter with Odysseus and his companions.",
                url: "https://www.theoi.com/Text/HomerOdyssey1.html"
            },
            {
                title: "Ovid – Metamorphoses, Book XIV",
                description: "Includes the story of Circe, Glaucus, and Scylla.",
                url: "https://www.theoi.com/Text/OvidMetamorphoses14.html"
            }
        ]
    },

    calypso: {
        name: "ᨒ Calypso ᨒ",
        title: "The Nymph of Ogygia",
        image: "Images/Calypso_Option.jpg",

        imageCredit: {
    artwork: "Calypso (1853)",
    artist: "Célestin-Anatole Calmels",
    photographer: "Vassil",
    license: "Public domain",
    url: "https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Picardie_Beaux-arts_06.jpg"
},

        family: [
            "<b>Parents:</b> Atlas in the tradition followed by Homer; other accounts differ.",
            "<b>Siblings:</b> None clearly established in Homer's account.",
            "<b>Children:</b> Nausithous and Nausinous in some later traditions.",
            "<b>Spouses/Partners:</b> None officially established.",
            "<b>Notable Lovers:</b> Odysseus, whom she kept on her island for seven years."
        ],

        symbols: [
            "<b>Symbols:</b> An island, a cave, weaving, and the sea.",
            "<b>Sacred Animals:</b> None specifically established.",
            "<b>Sacred Plants:</b> Poplar, cypress, and other trees associated with her island in Homer's description."
        ],

        description: "Calypso was a nymph who lived on the secluded island of Ogygia. In Homer's Odyssey, she welcomed Odysseus after he was shipwrecked and fell in love with him. She kept him on her island for seven years, offering him immortality if he would remain with her. However, Odysseus longed to return home to his wife Penelope and his kingdom of Ithaca. Zeus eventually sent Hermes to order Calypso to release him, allowing Odysseus to continue his journey.",

        myths: [
            {
                title: "Odysseus on Ogygia",
                text: "After being shipwrecked, Odysseus reached Calypso's island. She welcomed him into her home and became his lover, but he remained unhappy because he missed his wife and homeland. He spent seven years on the island, often sitting by the shore and longing to return home."
            },
            {
                title: "The Arrival of Hermes",
                text: "Zeus sent Hermes to deliver an order that Calypso must allow Odysseus to leave. Although upset by the command, she eventually agreed and helped Odysseus build a raft so that he could continue his journey."
            },
            {
                title: "The Offer of Immortality",
                text: "Calypso offered Odysseus eternal youth and immortality if he stayed with her. Despite the promise of living forever with a goddess, Odysseus refused because he wished to return to his mortal wife and family."
            }
        ],

        references: [
            {
                title: "Homer – The Odyssey",
                description: "Describes Odysseus' time on Ogygia, Calypso's love for him, and his eventual departure.",
                url: "https://www.theoi.com/Text/HomerOdyssey1.html"
            },
            {
                title: "Hesiod – Theogony",
                description: "Includes Calypso among the daughters of Oceanus and Tethys.",
                url: "https://www.theoi.com/Text/HesiodTheogony.html"
            }
        ]
    },

    narcissus: {
        name: "۝ Narcissus ۝",
        title: "The Youth Who Fell in Love with His Reflection",
        image: "Images/Narcissus_Option.jpg",

        imageCredit: {
    artwork: "Narcissus (1866)",
    artist: "Paul Dubois",
    photographer: "Jastrow (Marie-Lan Nguyen)",
    license: "CC BY 2.5",
    url: "https://commons.wikimedia.org/wiki/File:Narcissus_Dubois_cour_Carree_Louvre.jpg"
},

        family: [
            "<b>Parents:</b> The river god Cephissus and the nymph Liriope.",
            "<b>Siblings:</b> None widely established.",
            "<b>Children:</b> None widely recorded.",
            "<b>Spouses/Partners:</b> None.",
            "<b>Notable Lovers:</b> Echo, the nymph who fell in love with him but was rejected."
        ],

        symbols: [
            "<b>Symbols:</b> A pool of water, a reflection, and a flower.",
            "<b>Sacred Animals:</b> None specifically established.",
            "<b>Sacred Plants:</b> The narcissus flower, which became associated with his story."
        ],

        description: "Narcissus was a beautiful young man known for rejecting those who fell in love with him. His mother, the nymph Liriope, once asked the prophet Tiresias whether her son would live a long life. Tiresias answered that he would, provided he never came to know himself. In the best-known version of the story, Narcissus eventually saw his reflection in a pool of water and became fascinated by his own image. Unable to reach the person he believed he loved, he wasted away, and a flower grew where he died.",

        myths: [
            {
                title: "Narcissus and Echo",
                text: "Echo was a nymph who had been cursed to repeat the last words spoken by others. When she fell in love with Narcissus, she tried to approach him, but he rejected her. Heartbroken, Echo withdrew until only her voice remained. In Ovid's version, Narcissus was eventually punished for his cruelty and made to fall in love with his own reflection."
            },
            {
                title: "The Reflection in the Pool",
                text: "While resting beside a clear pool, Narcissus saw his reflection and became captivated by its beauty. He did not realize that the image was his own. He tried to reach the figure in the water but could never touch it, eventually wasting away from unfulfilled longing."
            },
            {
                title: "The Birth of the Narcissus Flower",
                text: "After Narcissus died, a flower appeared where his body had been. It became known as the narcissus flower and was associated with his story. The myth became a lasting symbol of self-absorption and unreturned love."
            }
        ],

        references: [
            {
                title: "Ovid – Metamorphoses, Book III",
                description: "Contains the famous story of Narcissus and Echo.",
                url: "https://www.theoi.com/Text/OvidMetamorphoses3.html"
            },
            {
                title: "Pausanias – Description of Greece",
                description: "Records another version of the Narcissus story, including a tradition involving his twin sister.",
                url: "https://www.theoi.com/Text/Pausanias9B.html"
            }
        ]
    },

    orpheus: {
        name: "♪ Orpheus ♪",
        title: "The Legendary Musician",
        image: "Images/Orpheus_Option.jpg",

        imageCredit: {
    artwork: "Orpheus",
    artist: "Cristoforo Stati",
    photographer: "Metropolitan Museum of Art",
    license: "CC0 1.0",
    url: "https://commons.wikimedia.org/wiki/File:Orpheus_MET_DP248117.jpg"
},

        family: [
            "<b>Parents:</b> The Muse Calliope and Oeagrus; some traditions name Apollo as his father.",
            "<b>Siblings:</b> Linus in some traditions.",
            "<b>Children:</b> None widely established.",
            "<b>Spouses/Partners:</b> Eurydice, his wife.",
            "<b>Notable Lovers:</b> None widely established."
        ],

        symbols: [
            "<b>Symbols:</b> A lyre, a harp, and musical instruments.",
            "<b>Sacred Animals:</b> Birds and wild animals, which were said to gather peacefully when he played music.",
            "<b>Sacred Plants:</b> Trees and flowers, which were said to move toward his music."
        ],

        description: "Orpheus was a legendary musician, poet, and prophet whose music was so beautiful that it could charm animals, move trees, and even influence stones. He was the son of the Muse Calliope and, in many traditions, the Thracian king Oeagrus. His wife Eurydice died after being bitten by a snake, leading Orpheus to travel into the Underworld in an attempt to bring her back. Although he convinced Hades to release her, he was forbidden from looking back at her until they reached the world of the living. Unable to resist, he turned around and lost her forever.",

        myths: [
            {
                title: "The Journey to the Underworld",
                text: "After Eurydice died, Orpheus traveled to the Underworld and played his lyre before Hades and Persephone. His music moved them so deeply that they agreed to let Eurydice return with him, under the condition that he must not look back at her until they had both reached the surface."
            },
            {
                title: "The Loss of Eurydice",
                text: "As Orpheus and Eurydice walked out of the Underworld, he became anxious and turned around before they had reached the living world. The moment he looked at her, Eurydice disappeared and returned to the realm of the dead. Orpheus had lost her for a second time."
            },
            {
                title: "The Death of Orpheus",
                text: "After losing Eurydice, Orpheus mourned and rejected the advances of other women. In one famous tradition, a group of Maenads, followers of Dionysus, attacked and killed him. His head and lyre were said to have continued singing even after his death."
            }
        ],

        references: [
            {
                title: "Apollodorus – The Library",
                description: "Describes Orpheus' parentage, his journey to the Underworld, and his death.",
                url: "https://www.theoi.com/Text/Apollodorus1.html"
            },
            {
                title: "Ovid – Metamorphoses, Book X",
                description: "Retells the story of Orpheus and Eurydice.",
                url: "https://www.theoi.com/Text/OvidMetamorphoses10.html"
            },
            {
                title: "Ovid – Metamorphoses, Book XI",
                description: "Describes the death of Orpheus.",
                url: "https://www.theoi.com/Text/OvidMetamorphoses11.html"
            }
        ]
    },
};

const params = new URLSearchParams(window.location.search);
const selectedCharacter = params.get("character");
const character = characters[selectedCharacter];

if (character) {
    document.getElementById("character-name").textContent = character.name;
    document.getElementById("character-title").textContent = character.title;

    const image = document.getElementById("character-image");
image.src = character.image;
image.alt = character.name;
image.title = character.name;
image.width = 300;

const credit = character.imageCredit;
const caption = document.getElementById("image-credit");

if (credit) {
    caption.innerHTML = `
        Artwork: ${credit.artwork} |
        Artist: ${credit.artist} |
        Photograph: ${credit.photographer} |
        License: ${credit.license} |
        <a href="${credit.url}" target="_blank" rel="noopener noreferrer">Image Source</a>
    `;
} else {
    caption.textContent = "Image credit unavailable.";
}

    document.getElementById("character-family").innerHTML =
        character.family.map(item => `<p>${item}</p>`).join("");

    document.getElementById("character-symbols").innerHTML =
        character.symbols.map(item => `<p>${item}</p>`).join("");

    document.getElementById("character-description").innerHTML =
        `<p>${character.description}</p>`;

    document.getElementById("character-myth-list").innerHTML =
        character.myths.map(myth => `
            <p><b>${myth.title}</b></p>
            <p>${myth.text}</p>
        `).join("");

    document.getElementById("character-references").innerHTML =
        character.references.map(reference => `
            <div class="reference">
                <h4>${reference.title}</h4>
                <p>${reference.description}</p>
                <a href="${reference.url}" target="_blank" rel="noopener noreferrer">
                    View Source
                </a>
            </div>
        `).join("");

} else {
    document.querySelector(".character-info").innerHTML =
        "<h1>Character not found</h1>";
}

// Previous and Next character navigation
const category = Object.keys(characterCategories).find(key =>
    characterCategories[key].includes(selectedCharacter)
);

const categoryPages = {
    gods: "gods.html",
    heroes: "heroes.html",
    creatures: "creatures.html",
    other: "other.html"
};

// Change the Back button depending on the character's category
const backButton = document.querySelector(".god-navigation > a");

if (backButton && category) {
    backButton.href = categoryPages[category];
}

if (category) {
    const characterList = characterCategories[category];
    const currentIndex = characterList.indexOf(selectedCharacter);

    document.getElementById("previous-button").onclick = function () {
        if (currentIndex > 0) {
            window.location.href =
                `character.html?character=${characterList[currentIndex - 1]}`;
        }
    };

    document.getElementById("next-button").onclick = function () {
        if (currentIndex < characterList.length - 1) {
            window.location.href =
                `character.html?character=${characterList[currentIndex + 1]}`;
        }
    };
}
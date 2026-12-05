/* Shared content for the MadaSnack site.
   Keeping the snack and recipe data in one place means the cards,
   filters, recipe box, and home page all stay in sync. */

window.MADASNACK_DATA = {
    snacks: [
        {
            id: "mofo-gasy",
            name: "Mofo gasy",
            category: "sweet",
            categoryLabel: "Sweet",
            description: "A soft, golden rice cake with a honeycomb top, cooked in a special pan and eaten warm with coffee or honey.",
            tags: ["breakfast", "rice", "street food", "highlands"],
            image: "mofo-gasy",
            alt: "A blue bowl filled with golden, honeycombed mofo gasy rice cakes beside a jar of honey.",
            width: 740,
            height: 444,
            recipeId: "mofo-gasy"
        },
        {
            id: "koba",
            name: "Koba",
            category: "celebration",
            categoryLabel: "Celebration",
            description: "A dense, caramel-sweet cake of rice flour and peanuts, wrapped in banana leaves and sliced thin.",
            tags: ["peanut", "banana leaf", "sweet", "festival"],
            image: "koba",
            alt: "A roll of koba wrapped in banana leaves, cut open to show the dark peanut filling.",
            width: 740,
            height: 494,
            recipeId: "koba"
        },
        {
            id: "lasary",
            name: "Lasary",
            category: "savory",
            categoryLabel: "Savory",
            description: "A bright tomato and onion relish with lime and herbs, made to cut through rich rice dishes.",
            tags: ["tomato", "relish", "side", "fresh"],
            image: "lasary",
            alt: "A black bowl of tomato and onion lasary with a wooden spoon and fresh herbs.",
            width: 740,
            height: 492,
            recipeId: "lasary"
        },
        {
            id: "romazava",
            name: "Romazava",
            category: "savory",
            categoryLabel: "Savory",
            description: "The national dish: tender beef and leafy greens in a gentle ginger and tomato broth.",
            tags: ["beef", "greens", "national dish", "stew"],
            image: "romazava",
            alt: "A blue bowl of romazava beef and greens stew served beside white rice.",
            width: 740,
            height: 555,
            recipeId: "romazava"
        },
        {
            id: "voanjobory",
            name: "Voanjobory sy hena kisoa",
            category: "savory",
            categoryLabel: "Savory",
            description: "Creamy Bambara groundnuts simmered with pork, tomato, and ginger until the broth turns rich.",
            tags: ["pork", "beans", "comfort", "bambara groundnut"],
            image: "voanjobory-sy-hena-kisoa",
            alt: "A white bowl of voanjobory beans and pork in a tomato broth.",
            width: 740,
            height: 497,
            recipeId: "voanjobory"
        },
        {
            id: "vary-gasy",
            name: "Vary gasy",
            category: "street",
            categoryLabel: "Street food",
            description: "Day-old rice stir-fried with egg, peas, carrots, and scallions, a Chinese-Malagasy street favorite.",
            tags: ["fried rice", "eggs", "leftovers", "street food"],
            image: "malagasy-style-fried-rice",
            alt: "A dark bowl of Malagasy-style fried rice with peas, carrots, egg, and scallions.",
            width: 740,
            height: 555,
            recipeId: "vary-gasy"
        }
    ],
    recipes: [
        {
            id: "mofo-gasy",
            name: "Mofo gasy",
            subtitle: "Malagasy rice cakes",
            category: "Breakfast",
            time: "20 min + 4 to 8 hr rise",
            timeShort: "20 min + rise",
            servings: "12 small cakes",
            difficulty: "Easy",
            image: "mofo-gasy",
            alt: "Golden mofo gasy rice cakes piled in a blue bowl.",
            width: 740,
            height: 444,
            intro: "Mofo gasy means \u201cMalagasy bread.\u201d The batter is made from rice flour and yeast, then poured into a hot pan with deep round molds. The result is soft, spongy, and just sweet enough to eat with coffee or a drizzle of honey.",
            ingredients: [
                "2 cups (240 g) rice flour",
                "1 teaspoon instant yeast",
                "3 tablespoons sugar",
                "1/2 teaspoon salt",
                "1 cup (240 ml) warm water",
                "1 cup (240 ml) coconut milk or water",
                "Neutral oil, for the pan"
            ],
            steps: [
                "Whisk the rice flour, yeast, sugar, and salt in a large bowl.",
                "Pour in the warm water and coconut milk. Whisk until the batter is smooth, with no dry pockets.",
                "Cover the bowl and leave it in a warm place for 4 to 8 hours, until the surface is bubbly and the batter smells lightly fermented.",
                "Stir the batter once. It should be thick but pourable; add a splash of water if it has become too stiff.",
                "Heat a mofo gasy pan or a nonstick skillet with round molds over medium heat. Brush the molds with oil.",
                "Fill each mold about two-thirds full. Cover the pan and cook for 3 to 4 minutes, until the tops are set and full of small holes.",
                "Lift one cake to check the bottom. When it is golden, remove the cakes and keep them warm while you cook the rest.",
                "Serve warm with honey, jam, or strong coffee."
            ],
            tips: [
                "Use plain rice flour, not glutinous rice flour. Glutinous flour makes a chewy cake instead of a spongy one.",
                "The batter can ferment overnight in the refrigerator. Bring it to room temperature for 20 minutes before cooking.",
                "A covered pan is important: the steam helps the top set while the bottom turns golden.",
                "If you do not have a molded pan, use a small nonstick skillet and make one large cake at a time."
            ]
        },
        {
            id: "koba",
            name: "Koba",
            subtitle: "Peanut and rice cake",
            category: "Celebration",
            time: "45 min + 6 to 8 hr cook",
            timeShort: "45 min + long cook",
            servings: "8 slices",
            difficulty: "Advanced",
            image: "koba",
            alt: "A banana-leaf-wrapped koba roll cut open to reveal the peanut filling.",
            width: 740,
            height: 494,
            intro: "Koba is a celebration cake with a deep peanut and caramel flavor. Rice flour paste is wrapped around a sweet peanut filling, tied in banana leaves, and cooked slowly until it becomes dense enough to slice. Traditional koba can boil for a day or more; this home version uses a pressure cooker or a long stovetop simmer.",
            ingredients: [
                "2 cups (240 g) glutinous rice flour",
                "1 cup (140 g) roasted peanuts, finely ground",
                "3/4 cup (150 g) brown sugar",
                "1 cup (240 ml) water",
                "1/2 teaspoon vanilla extract",
                "4 to 6 large banana leaves, softened",
                "Kitchen twine",
                "Neutral oil, for brushing the leaves"
            ],
            steps: [
                "Mix the rice flour with the water in a bowl until it forms a thick, smooth paste. Stir in the vanilla.",
                "Combine the ground peanuts and brown sugar in a second bowl.",
                "Lay two banana leaves on a flat surface, overlapping them. Brush the center lightly with oil.",
                "Spread a thin layer of rice paste on the leaves, leaving a wide border. Spoon the peanut mixture along the center.",
                "Fold the paste over the filling and roll the leaves into a tight cylinder. Tie the bundle firmly with kitchen twine at both ends and in the middle.",
                "Pressure cooker: cook the bundle in simmering water for about 90 minutes. Stovetop: keep the bundle covered in gently simmering water for 6 to 8 hours, topping up the water as needed.",
                "Lift the koba out and let it cool completely, still wrapped, before slicing.",
                "Unwrap, cut into thin slices, and serve at room temperature."
            ],
            tips: [
                "Banana leaves are traditional and add a faint green aroma. If you cannot find them, use parchment paper and foil, but the flavor will be less authentic.",
                "Keep the water at a gentle simmer. A hard boil can burst the bundle.",
                "Traditional koba is boiled for 24 to 48 hours. The longer cook gives a darker, denser cake.",
                "Slice with a wet knife to keep the pieces clean."
            ]
        },
        {
            id: "lasary",
            name: "Lasary voatabia",
            subtitle: "Tomato and onion relish",
            category: "Side",
            time: "15 min",
            timeShort: "15 min",
            servings: "4 servings",
            difficulty: "Easy",
            image: "lasary",
            alt: "A bowl of fresh tomato and onion lasary with herbs.",
            width: 740,
            height: 492,
            intro: "Lasary is the bright, fresh counterpoint to rich Malagasy dishes. In the highlands it often means a salad of vegetables in vinaigrette; this tomato and onion version is quick, juicy, and at home beside rice, grilled meat, or a baguette.",
            ingredients: [
                "4 ripe tomatoes, diced",
                "1 small red onion, finely diced",
                "2 scallions, thinly sliced",
                "A small handful of fresh parsley or cilantro, chopped",
                "Juice of 1 lime",
                "1 tablespoon olive oil",
                "1/2 teaspoon salt",
                "Optional: 1 small green chili, finely chopped"
            ],
            steps: [
                "Put the tomatoes, onion, scallions, and herbs in a bowl.",
                "Add the lime juice, olive oil, and salt.",
                "Toss gently and taste. Add the chili if you want a little heat.",
                "Let the relish sit for 10 minutes so the flavors come together, then serve."
            ],
            tips: [
                "If the tomatoes are very juicy, scoop out some of the seeds before dicing.",
                "Make lasary just before serving so the onion stays crisp.",
                "For a highland-style lasary, use blanched green beans, shredded cabbage, and grated carrots with the same lime and oil dressing.",
                "Serve it with romazava, grilled fish, or inside a baguette."
            ]
        },
        {
            id: "romazava",
            name: "Romazava",
            subtitle: "Beef and greens stew",
            category: "Main",
            time: "20 min + 1 hr 30 min cook",
            timeShort: "1 hr 50 min",
            servings: "6 servings",
            difficulty: "Medium",
            image: "romazava",
            alt: "Romazava beef and greens stew in a blue bowl with white rice.",
            width: 740,
            height: 555,
            intro: "Romazava is often called Madagascar\u2019s national dish. Beef simmers with tomato, onion, garlic, and ginger until tender, then handfuls of greens go in at the end. The broth is light but deeply savory, and the greens keep their bright color.",
            ingredients: [
                "1.5 lb (680 g) beef chuck, cut into bite-size pieces",
                "2 tablespoons neutral oil",
                "1 large onion, sliced",
                "3 garlic cloves, minced",
                "1 tablespoon grated fresh ginger",
                "2 ripe tomatoes, chopped",
                "6 cups (1.5 L) water or beef stock",
                "1 lb (450 g) mixed greens: watercress, spinach, or mustard greens",
                "1 teaspoon salt, or to taste",
                "1/2 teaspoon black pepper",
                "Sakay (chili paste), for serving"
            ],
            steps: [
                "Pat the beef dry and season it with half the salt and the pepper.",
                "Heat the oil in a heavy pot over medium-high heat. Brown the beef in batches, then set it aside.",
                "Lower the heat to medium. Add the onion and cook until soft, about 5 minutes.",
                "Stir in the garlic and ginger and cook for 30 seconds, until fragrant.",
                "Add the tomatoes and cook for 3 to 4 minutes, until they begin to break down.",
                "Return the beef to the pot. Add the water or stock and bring it to a gentle simmer.",
                "Cover and simmer for 1 hour, or until the beef is tender. Skim any foam from the surface.",
                "Stir in the greens and the rest of the salt. Cook uncovered for 8 to 10 minutes, until the greens are tender but still bright.",
                "Taste and adjust the seasoning. Serve with rice and sakay on the side."
            ],
            tips: [
                "Use a mix of greens if you can. Watercress and spinach soften quickly; mustard greens need a few extra minutes.",
                "Do not boil the greens hard. A gentle simmer keeps their color and texture.",
                "The stew tastes even better the next day, when the broth has had time to deepen.",
                "For a richer broth, add a small piece of bone marrow or a tablespoon of tomato paste with the tomatoes."
            ]
        },
        {
            id: "voanjobory",
            name: "Voanjobory sy hena kisoa",
            subtitle: "Bambara beans with pork",
            category: "Main",
            time: "20 min + overnight soak + 1 hr 30 min cook",
            timeShort: "Overnight + 1 hr 50 min",
            servings: "6 servings",
            difficulty: "Medium",
            image: "voanjobory-sy-hena-kisoa",
            alt: "A white bowl of voanjobory Bambara beans and pork in tomato broth.",
            width: 740,
            height: 497,
            intro: "Voanjobory are Bambara groundnuts, small creamy beans that hold their shape in a long simmer. Cooked with pork, tomato, and ginger, they make a hearty laoka that is spooned over rice. Black-eyed peas are a good substitute if Bambara groundnuts are hard to find.",
            ingredients: [
                "2 cups (400 g) dried Bambara groundnuts or black-eyed peas",
                "1 lb (450 g) pork belly, cut into cubes",
                "2 tablespoons neutral oil",
                "1 large onion, chopped",
                "3 garlic cloves, minced",
                "1 tablespoon grated fresh ginger",
                "2 ripe tomatoes, chopped",
                "6 cups (1.5 L) water",
                "1 teaspoon salt, or to taste",
                "1/2 teaspoon black pepper"
            ],
            steps: [
                "Rinse the beans and soak them in plenty of water overnight. Drain before cooking.",
                "Put the beans in a pot with 4 cups of fresh water. Bring to a boil, then lower the heat and simmer for 45 to 60 minutes, until they are almost tender. Drain, keeping 1 cup of the cooking water.",
                "Heat the oil in a heavy pot over medium heat. Add the pork and cook until browned on all sides.",
                "Add the onion and cook until soft, about 5 minutes. Stir in the garlic and ginger and cook for 30 seconds.",
                "Add the tomatoes and cook for 3 to 4 minutes, until they soften.",
                "Add the beans, the reserved cooking water, and the remaining water. Season with salt and pepper.",
                "Bring to a gentle simmer, cover, and cook for 30 to 40 minutes, until the beans are creamy and the pork is tender.",
                "Taste and adjust the seasoning. Serve hot with rice."
            ],
            tips: [
                "Soaking is not optional: it shortens the cooking time and helps the beans cook evenly.",
                "If you use black-eyed peas, they will cook faster. Check them after 30 minutes.",
                "Pork belly gives the broth its richness. A leaner cut works, but add an extra tablespoon of oil.",
                "The dish is even better on the second day, when the flavors have settled."
            ]
        },
        {
            id: "vary-gasy",
            name: "Vary gasy",
            subtitle: "Malagasy fried rice",
            category: "Street food",
            time: "15 min",
            timeShort: "15 min",
            servings: "4 servings",
            difficulty: "Easy",
            image: "malagasy-style-fried-rice",
            alt: "Malagasy-style fried rice with peas, carrots, egg, and scallions.",
            width: 740,
            height: 555,
            intro: "Vary gasy is the Malagasy answer to fried rice: cold cooked rice, eggs, peas, carrots, and scallions, all tossed over high heat. It is a practical way to use leftovers and a popular street-food plate in towns and cities.",
            ingredients: [
                "4 cups (600 g) cooked rice, chilled",
                "3 large eggs, beaten",
                "2 tablespoons neutral oil",
                "1 small onion, diced",
                "2 garlic cloves, minced",
                "1 carrot, diced",
                "1 cup (150 g) frozen peas",
                "3 scallions, sliced",
                "2 tablespoons soy sauce (optional)",
                "1/2 teaspoon salt",
                "1/2 teaspoon black pepper"
            ],
            steps: [
                "Break up any clumps in the cold rice with your fingers or a fork.",
                "Heat 1 tablespoon of oil in a large skillet or wok over high heat. Pour in the eggs and scramble them quickly. Transfer the eggs to a plate.",
                "Add the remaining oil to the pan. Cook the onion, garlic, and carrot for 2 to 3 minutes, until the carrot begins to soften.",
                "Stir in the peas and cook for 1 minute.",
                "Add the rice and toss it with the vegetables. Cook for 3 to 4 minutes, pressing the rice against the pan to heat it through.",
                "Return the eggs to the pan. Add the soy sauce, salt, and pepper, and toss well.",
                "Stir in the scallions, taste, and adjust the seasoning. Serve hot."
            ],
            tips: [
                "Day-old rice is best. Fresh rice releases too much steam and turns sticky.",
                "Keep the heat high and do not stir constantly. A little contact with the pan gives the rice a toasted flavor.",
                "Add leftover chicken, pork, or shrimp with the rice if you like.",
                "Soy sauce is a Chinese-Malagasy addition. For a simpler version, season with salt only."
            ]
        }
    ]
};

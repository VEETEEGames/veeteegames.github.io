/* ==========================================================================
   GAMES — the single source of truth for every game on the site.

   Each game shows up on: the home page lineup, games.html, its own page
   (games/<slug>.html), the privacy hub and the support form.

   To add a game:
     1. Add an entry below.
     2. Copy any file in /games, rename it to <slug>.html and change
        data-game="..." plus the <title>/description tags at the top.
     3. (optional) Add its privacy policy to /privacy.

   Fields
     slug        url name, matches games/<slug>.html
     title       display name
     tagline     one punchy line
     description array of paragraphs
     image       path from the site root, or null for a typographic cover
     art         "portrait" | "square" | "wide"  (shape of the image)
     focus       CSS object-position used when the image is cropped on cards
     color/on    the game's block color and the text color that sits on it
     status      "Available Now" | "In Development" | "Coming Soon"
     links       store buttons. type: steam | play | appstore | trailer | web
     trailer     YouTube video id (optional)
     privacy     path to its privacy policy (optional)
     pressKit    { file, size } (optional)
   ========================================================================== */

const GAMES_DATA = [
    {
        slug: "project-jazzgame",
        title: "Project Jazzgame",
        featured: true,
        tagline: "Run. Flip. Fight. Ragdoll.",
        description: [
            "Parkour meets combat in an open world where the whole environment is dynamic and interactable.",
            "Chain movement into combos and combos into fights. When it all goes wrong, enjoy the ragdoll."
        ],
        image: "images/games/projectjazzgame.png",
        art: "portrait",
        focus: "50% 22%",
        color: "#1d86f0",
        on: "#fffdf8",
        platforms: ["PC", "Mobile"],
        genre: "Open World Action Adventure",
        status: "In Development",
        features: [
            "Dynamic parkour",
            "Free-flow combat",
            "Satisfying ragdoll",
            "In-depth character customization"
        ],
        links: [
            { type: "steam", label: "Wishlist on Steam", url: "https://store.steampowered.com/app/3965270/Project_Jazzgame/" },
            { type: "play", label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.VEETEEGames.JazzGame" }
        ],
        trailer: "fk-5LRoLAfk",
        trailerThumb: "images/news/pjgtrailer.jpg",
        privacy: "privacy/projectjazzgame.html",
        pressKit: { file: "downloads/Project_Jazzgame_Press_Kit.zip", size: "39 MB" }
    },
    {
        slug: "blob-dash",
        title: "Blob Dash",
        tagline: "Swipe. Dash. Survive the blobby chaos.",
        description: [
            "Move, swipe and dash your way through endless, blobby chaos.",
            "Grab power-ups, unlock new looks, climb the leaderboards and chase every achievement."
        ],
        image: "images/games/blobdashicon.jpg",
        art: "square",
        focus: "50% 45%",
        color: "#00c2e8",
        on: "#0b0f1a",
        platforms: ["Mobile"],
        genre: "Casual · Arcade · Endless",
        status: "Available Now",
        features: [
            "Stunning visual effects",
            "Deep character customization",
            "Endless gameplay",
            "Leaderboards",
            "Achievements",
            "Power-ups"
        ],
        links: [
            { type: "play", label: "Get it on Google Play", url: "https://play.google.com/store/apps/details?id=com.VEETEEgames.BlobDash" }
        ],
        privacy: "privacy/blobdash.html"
    },
    {
        slug: "quad-ball",
        title: "Quad Ball",
        tagline: "Four goals. Too many balls. One survivor.",
        description: [
            "Defend your goal and score on your opponents to knock them out in a fast-paced, four-player arena packed with balls.",
            "Be the last one standing."
        ],
        image: "images/games/quadball.jpg",
        art: "wide",
        focus: "40% 50%",
        color: "#22b24c",
        on: "#0b0f1a",
        platforms: ["Mobile"],
        genre: "Casual · Sports",
        status: "Available Now",
        features: [
            "Online multiplayer for up to 4 players",
            "Advanced bot AI",
            "In-depth character customization",
            "Toon stylized graphics"
        ],
        links: [
            { type: "play", label: "Get it on Google Play", url: "https://play.google.com/store/apps/details?id=com.VEETEEGames.QuadBall" }
        ],
        privacy: "privacy/quadball.html"
    },
    {
        slug: "logic-jam",
        title: "Logic Jam",
        tagline: "Wire it up. Light it up.",
        description: [
            "A 2D educational puzzle game about logic gates and circuits.",
            "Learn how digital logic really works by solving it, one puzzle at a time."
        ],
        // TODO: add cover art at images/games/logicjam.jpg and set image + art below
        image: null,
        art: "square",
        color: "#7b5cff",
        on: "#fffdf8",
        platforms: ["Mobile"],
        genre: "Puzzle · Educational",
        status: "Available Now",
        features: [
            "Logic gate puzzles",
            "Learn circuits by playing",
            "Clean 2D puzzle design"
        ],
        links: [
            // TODO: confirm this store link (package id taken from the public Android listing)
            { type: "play", label: "Get it on Google Play", url: "https://play.google.com/store/apps/details?id=com.VEETEEGames.LogicJam" }
        ],
        privacy: "privacy/logicjam.html"
    },
    {
        slug: "sneaker-ball",
        title: "Sneaker Ball",
        tagline: "More on this one soon.",
        description: [
            "Sneaker Ball is a mobile game from VEETEE Games. Full details, art and store links are on the way."
        ],
        // TODO: fill in real description, art, genre, status and store link
        image: null,
        art: "square",
        color: "#ff6a2b",
        on: "#0b0f1a",
        platforms: ["Mobile"],
        genre: "Casual",
        status: "Coming Soon",
        features: [],
        links: [],
        privacy: "privacy/sneakerball.html"
    }
];

/* Studio-wide links, used by the header, footer and press page. */
const STUDIO = {
    name: "VEETEE Games",
    email: "support@veeteegames.com",
    youtube: "https://www.youtube.com/@VEETEEGames",
    youtubeChannelId: "UCo5HGBR8fH5bIFdO4t87mSQ",
    x: "https://x.com/VEETEEGames",
    discord: "https://discord.gg/vRTEazs3x5",
    pressKit: { file: "downloads/VEETEE_Press_Kit.zip", size: "102 KB" }
};

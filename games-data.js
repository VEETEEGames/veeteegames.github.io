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
     cardImage   different image for cards (optional), with its own cardFocus
     clips       short gameplay loops (optional): title + file path without the
                 extension. Needs <file>.mp4 and a <file>.webp poster, 16:9.
                 A clip whose title matches a feature replaces it in the list.
     color/on    the game's block color and the text color that sits on it
     players     player count shown in the game's facts, e.g. "1M+" (optional)
     status      "Available Now" | "In Development" | "Coming Soon"
     links       store buttons, first one is highlighted.
                 type: steam | play | appstore | trailer | web
     trailer     YouTube video id (optional)
     screenshots list of image paths shown in a gallery (optional)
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
        image: "images/games/projectjazzgame.webp",
        cardImage: "images/games/projectjazzgame-card.webp",
        cardFocus: "100% 50%",
        art: "portrait",
        focus: "50% 22%",
        color: "#1471dc",
        on: "#fffdf8",
        platforms: ["PC", "Mobile"],
        genre: "Open World Action Adventure",
        players: "1M+",
        status: "In Development",
        features: [
            "Dynamic parkour",
            "Free-flow combat",
            "Satisfying ragdoll",
            "In-depth character customization"
        ],
        clips: [
            { title: "Dynamic parkour", file: "images/clips/pjg-parkour" },
            { title: "Free-flow combat", file: "images/clips/pjg-combat" },
            { title: "Satisfying ragdoll", file: "images/clips/pjg-ragdoll" }
        ],
        links: [
            { type: "steam", label: "Wishlist on Steam", url: "https://store.steampowered.com/app/3965270/Project_Jazzgame/" },
            { type: "play", label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.VEETEEGames.JazzGame" },
            { type: "appstore", label: "App Store", url: "https://apps.apple.com/app/project-jazzgame/id6778920182" }
        ],
        trailer: "fk-5LRoLAfk",
        trailerThumb: "images/news/pjgtrailer.webp",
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
        image: "images/games/quadball.webp",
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
            "Master the art of logic gates. Drag and drop AND, OR, NOT, XOR and more into circuit slots to steer binary signals and match the target output.",
            "A built-in codex explains every gate, so it works for complete beginners, students exploring computer science and puzzle fans looking for a real challenge."
        ],
        image: "images/games/logicjam-icon.jpg",
        art: "square",
        focus: "50% 45%",
        color: "#7352f5",
        on: "#fffdf8",
        platforms: ["Mobile"],
        genre: "Puzzle · Educational",
        status: "Available Now",
        features: [
            "100+ handcrafted puzzles",
            "Built-in logic gate codex",
            "Instant feedback",
            "Progressive difficulty",
            "Sleek 2D design"
        ],
        screenshots: [
            "images/games/logicjam-1.jpg",
            "images/games/logicjam-2.jpg",
            "images/games/logicjam-3.jpg",
            "images/games/logicjam-4.jpg"
        ],
        links: [
            { type: "play", label: "Get it on Google Play", url: "https://play.google.com/store/apps/details?id=com.VEETEEGames.LogicJam" }
        ],
        privacy: "privacy/logicjam.html"
    },
    {
        slug: "sneaker-ball",
        title: "Sneaker Ball",
        tagline: "Stay out of sight. Strike first.",
        description: [
            "Sneak, strategize and eliminate. Guide a clever blue ball through puzzle-filled levels packed with shadows and obstacles, and take out the red enemies before they spot you.",
            "Easy controls make it perfect for quick sessions, while tougher enemies, power-ups and new levels keep you coming back."
        ],
        image: "images/games/sneakerball-icon.jpg",
        art: "square",
        focus: "50% 40%",
        color: "#d92f2f",
        on: "#fffdf8",
        platforms: ["Mobile"],
        genre: "Casual · Arcade · Stealth",
        status: "Available Now",
        features: [
            "Stealth gameplay",
            "Cunning enemies",
            "Simple, addictive controls",
            "Vibrant visuals",
            "Levels and rewards"
        ],
        screenshots: [
            "images/games/sneakerball-1.jpg",
            "images/games/sneakerball-2.jpg",
            "images/games/sneakerball-3.jpg"
        ],
        links: [
            { type: "play", label: "Get it on Google Play", url: "https://play.google.com/store/apps/details?id=com.VEETEEgames.SneakerBall" }
        ],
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

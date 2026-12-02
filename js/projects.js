// Project texts shown on the detail pages. Edit them here.
// "private": set it when the project is confidential; the page shows a "can't show this one" panel instead of media.
// about / intro / learned are the three tabs. Projects without them show summary and "built" instead.
var PROJECTS = {
  "tadreex-lobby": {
    "private": "at Tadreex for their clients",
    "title": "Tadreex Lobby",
    "tag": "Professional<br>Tadreex · Unity",
    "summary": "The entry point of a VR safety-training platform. One app connects to the server, checks what each client subscribed to, and downloads only their modules.",
    "built": "<b>I built</b> the full client side: lobby and navigation, the entitlement requests, and the delivery pipeline on Unity Addressables, with remote catalogs, download progress, caching, update detection, and recovery from interrupted downloads on standalone headsets.",
    "stack": "Unity, C#, Addressables, REST API, Meta Quest",
    "about": "The Tadreex Lobby is the entry point of our VR training platform. Instead of shipping one huge build with every game inside, the lobby connects to our server, checks what the client has subscribed to, and downloads only the modules they are entitled to.",
    "intro": "Each client buys a different subscription, so each needs a different set of training games. The goal was one application that adapts to every client without a custom build per subscription.<br>I designed and built the full client side: the lobby scene and navigation, the server communication to get the client's entitlements, and the content delivery pipeline on Unity Addressables, with groups and remote catalogs, runtime loading and unloading, and a download flow with progress feedback, caching, and update detection. New games and fixes can be delivered without rebuilding and redistributing the application.",
    "learned": "This project took me beyond gameplay into system architecture: structuring Addressable groups for remote delivery, managing catalogs and updates, and handling interrupted downloads, storage limits on standalone headsets, and keeping the user informed during heavy loads.<br>It also taught me to design around a business requirement, subscription-based access, and to build something other people depend on in production."
  },
  "chemical-spill": {
    "private": "at Tadreex for their clients",
    "title": "Chemical Spill Simulator",
    "tag": "Serious game<br>Tadreex · Unity",
    "summary": "VR chemical-safety training: workers practice cleaning up multiple spills and storing chemicals safely, and get scored on their mistakes.",
    "built": "<b>I built</b> the exercise logic: hazard-compatibility rules, randomized exercises, mistake scoring and the final review.",
    "stack": "Unity, C#, XR Interaction Toolkit, URP, Unity Localization",
    "about": "Chemical Spill Simulator trains workers to clean up multiple chemical spills and to store chemicals safely. In the spill exercise the trainee handles gloves, the cabinet door and the bottle, pours sand, scoops with a dustpan, throws waste away and washes their hands. In the storage exercise they load a cabinet from a trolley and must decide which bottles can go together.<br>Mistakes have consequences: close the cap while wearing gloves and the gloves tear, which adds steps to remove and replace them.",
    "intro": "I built the systems behind both exercises:<br>• <b>Pouring and scooping:</b> pour rate that follows how far the bag is tilted, trigger zones that link the bag to the tank, and a dustpan that scoops and pours into a bin.<br>• <b>Storage logic:</b> a nine-hazard compatibility matrix with live red, yellow and green feedback per shelf, and a generator that builds a new exercise every time the scene starts and always leaves a solution without conflicts.<br>• <b>Assessment:</b> a guided mode and a no-assistance mode, a free-order mode that scores steps done out of order or not at all, a mistake tracker for dropped and knocked-over objects, and a review screen with a score and a step-by-step timeline.<br>• <b>Comfort and reach:</b> controller haptics, procedural VR arms with different outfits, hand-restricted interactions, and Arabic, French and English with right-to-left text."
  },
  "first-aid": {
    "private": "at Tadreex for their clients",
    "title": "First Aid Simulator",
    "tag": "Serious game<br>Tadreex · Unity",
    "summary": "VR first-aid training with seven emergency scenarios where trainees treat the victims correctly and call for help, with coaching and scoring. More scenarios are in development.",
    "built": "<b>I built</b> the scenario flow and interactions, from the emergency call to the treatment steps, the coaching and the scoring.",
    "stack": "Unity, C#, XR Interaction Toolkit",
    "about": "First Aid Simulator puts the trainee in front of an injured person and asks them to react like a first responder. Seven emergency scenarios cover bleeding wounds, a wound with an object in it, open fractures, first-degree and third-degree burns, bruises and concussion.",
    "intro": "The trainee follows a coaching card step by step. A correct action adds points and plays a sound, a mistake deducts points, and each step has its own voice instruction.<br>I built:<br>• <b>A working phone:</b> the trainee dials the emergency number on a keypad, a wrong number shows an error, and a correct one rings and changes the phone screen.<br>• <b>Timed treatment:</b> a radial progress ring with a minimum duration, for actions like applying pressure.<br>• <b>First-aid items that restock</b> when you grab them, so the supply never runs out.<br>• <b>Characters that react</b> after a delay, with animation triggers and props.<br>• <b>Quiz and score screens</b> at the end of each scenario."
  },
  "tour-360": {
    "private": "at Tadreex for their clients",
    "title": "Interactive 360° Video Tours",
    "tag": "Professional<br>Tadreex · Unity",
    "summary": "VR training built from 360° video and images captured on the client's own site. Trainees move through the site, answer questions and spot hazards. Delivered to more than 5 industrial clients.",
    "built": "<b>I do</b> the whole chain: visiting clients to capture the footage, building the tour engine, and setting up each tour to the client's request.",
    "stack": "Unity, C#, XR Interaction Toolkit, Shaders, ScriptableObjects, Meta Quest",
    "about": "For each tour I visit the client's site, capture the 360° video and images, and build the experience to their specification. These tours turn that footage into interactive training. The trainee watches in a headset, and at set moments the video slows down, stops and asks something: a quiz question, or a find-the-problems exercise where they point at hazards in the frozen scene. A score screen closes the tour and sends them back to the lobby.",
    "intro": "I built the engine that runs every tour:<br>• <b>Pauses, quizzes and hazard hunts:</b> hits and misses are checked by viewing direction, with a miss limit, optional hints, and a replay of the last seconds.<br>• <b>Time skips:</b> fast motion with blur, wave and darkened view edges to reduce discomfort, or a fade to black that jumps ahead.<br>• <b>A patch that hides the camera operator</b> and follows them as the video changes.<br>• <b>A safe zone</b> that brings the user back if they walk away, so panels stay lined up with the image.<br>• <b>Tour content stored as editable assets</b> (start, end, pauses, questions, info pop-ups), shared across scenes, plus an editor mode that places hazard zones by aiming at them.<br>• <b>Large videos</b> loaded from an imported clip, StreamingAssets or headset storage, with a loading bar and performance logging on the headset."
  },
  "endoscopy-simulator": {
    "private": "at Tadreex with doctors and hospitals",
    "title": "Endoscopy simulator",
    "tag": "Professional<br>Tadreex · Medical",
    "summary": "VR training that lets medical students practice endoscopy when real opportunities are scarce, built with Tunisian doctors and university hospitals.",
    "built": "<b>I built</b> anatomical models from real medical data, endoscope movement, tissue resistance, patient reactions, and haptic feedback through controllers and gloves, with scenarios for diagnosis, emergencies, and common mistakes.",
    "stack": "Unity, Unreal Engine, C#, C++, Blueprints, Oculus SDK"
  },
  "risk-hunt": {
    "private": "at Tadreex for their clients",
    "title": "Risk Hunt series and PPE selection",
    "tag": "Professional<br>Tadreex · Safety",
    "summary": "VR exercises that train workers to spot risks and choose the right protective equipment for fire, chemical, and other hazards.",
    "built": "<b>I built</b> the game architecture, modular systems reused across scenarios, a scoring system based on safety standards, API tracking of learner performance, and builds for Oculus and enterprise headsets.",
    "stack": "Unity, C#, Blender, Cascadeur, Oculus SDK"
  },
  "behaviorcloning": {
    "title": "Behavior Cloning",
    "tag": "Personal<br>Unreal 5.4 · AI",
    "summary": "A racing game where you drive and an AI slowly learns from your inputs until it plays like you.",
    "built": "<b>I built</b> the imitation-learning setup with Unreal’s Learning Agents and PyTorch, connecting Python training to Unreal. My first AI project in the engine.",
    "stack": "Unreal Engine 5.4, Learning Agents, PyTorch, C++, Blueprints · <a href=\"https://youtu.be/mM7a91IuEfI\">Watch demo</a>",
    "about": "Behavior Cloning is my end-of-year project. You drive a car, and the AI slowly learns from your actions and starts to mimic your driving until it plays exactly as you do.",
    "intro": "I made it to push my knowledge and limits of AI in video games, a very specialized topic.",
    "learned": "I learned how to integrate Python scripts and AI into Unreal Engine 5 projects. It was my first AI project in the engine."
  },
  "soulslike": {
    "title": "SoulsLike",
    "tag": "Personal<br>Unreal 5 · Action RPG",
    "summary": "A Souls-like with an advanced combat system, built as my end-of-degree project.",
    "built": "<b>I built</b> movement, health and stamina, several attack types with distinct effects, and animation for drawing weapons and taking hits, with enemy AI on behavior trees.",
    "stack": "Unreal Engine 5, C++, Blueprints, Behavior Trees · <a href=\"https://youtu.be/HYxvh69Uadg\">Watch demo</a>",
    "about": "SoulsLike was my end-of-year project for my software engineering degree. You play as a fallen hero who crosses the map, fights different enemies, and faces tough bosses.",
    "intro": "I made this project to get better at Unreal Engine 5, C++, Blueprints and Behavior Trees.<br>I focused on gameplay mechanics and the combat system: movement, stat bars like health and stamina, different attack types and their effects, plus animation work such as drawing weapons, getting hit, and attacking, to give the game some life.",
    "learned": "I learned to use Unreal Engine 5 and Blueprints much better.<br>It was my first big project in Unreal Engine 5, and I was amazed by how much Blueprints and the engine let a developer build whatever game or mechanic they want."
  },
  "heroknight": {
    "title": "HeroKnight",
    "tag": "Personal<br>Unity 2D",
    "summary": "A 2D side-scroller where a knight fights with sword and shield. My first fully finished game.",
    "built": "<b>I built</b> wall-jumping, blocking, dodging, rolling, stat bars, varied attacks with their own effects, and AI for the different enemies.",
    "stack": "Unity 2D, C# · <a href=\"https://youtu.be/a1l9yv18Mzk\">Watch demo</a>",
    "about": "HeroKnight is a 2D side-scroller created in Unity, where players take the role of a knight on a heroic quest. It offers fast-paced action and challenging enemies, in the spirit of classic platformers like Super Mario, with a combat twist.",
    "intro": "This game was my introduction to Unity and C#, and my first fully completed project. I focused on movement, wall-jumping, blocking, dodging, rolling, health and stamina bars, a variety of attacks with distinct effects and animations, and AI behavior for the different NPCs.",
    "learned": "Finishing it gave me a solid understanding of Unity and C#. I gained confidence in creating and polishing small games and learned how important it is to blend mechanics with fluid animation and responsive AI."
  },
  "witchandcraft": {
    "title": "Witch and Craft",
    "tag": "Personal<br>Unity 3D",
    "summary": "A 3D demo with quests, NPC dialogue, and staff-projectile combat against giant spiders. I made it as a job-interview test, and it helped me get an internship.",
    "built": "",
    "stack": "Unity 3D, C# · <a href=\"https://youtu.be/iAmeZXckum8\">Watch demo</a>",
    "about": "This Unity 3D demo was a test for a job interview. The player follows quests such as collecting samples and flowers, talks to NPCs to get new missions, and fights large spiders roaming the village with projectiles from a staff.",
    "intro": "It was designed to test my Unity 3D skills, covering quest mechanics, NPC interaction, and simple combat. It helped me secure an internship.",
    "learned": "I gained confidence in Unity 3D and learned how to combine quests, NPC dialogue, and combat into one coherent experience. The demo was decisive in landing my internship."
  },
  "smartsport": {
    "title": "Smart Sport (Dominos)",
    "tag": "Client work<br>Unity 2D · Android",
    "summary": "A digital Dominos game for PC and Android, built for a client. Play against an AI or a friend on one device.",
    "built": "<b>I built</b> tile matching, turn flow, AI opponent, UI and UX, and Android performance tuning.",
    "stack": "Unity 2D, C#, Android · <a href=\"https://youtu.be/YAtgQAVaffw\">Watch demo</a>",
    "about": "The Dominos game was built for a client who wanted a digital version of the popular game for PC and Android. It has a clean, easy interface and lets you play against an AI opponent or a friend.",
    "intro": "The project improved my Unity 2D and C# skills: tile matching, turn-based play, and local multiplayer on one device. I also worked on the UI and UX to make it look good and easy to use.",
    "learned": "I got better at Unity 2D and C#, and more proficient at mobile-friendly games, including optimizing performance for Android devices."
  },
  "worms": {
    "title": "Worms Armageddon remake",
    "tag": "Personal<br>Unreal 5 · 2D",
    "summary": "A remake of the turn-based classic, my first Unreal project. Unreal dropped 2D support, so I used PaperZD to rebuild it.",
    "built": "<b>I built</b> the physics, weapons, interactions, and levels. Only the character animations came from the internet.",
    "stack": "Unreal Engine 5, PaperZD, Blueprints, C++ · <a href=\"https://youtu.be/YSdKY1CHntc\">Watch demo</a>",
    "about": "This was my first project in Unreal Engine: a remake of the classic Worms Armageddon. Since Unreal no longer supports 2D games natively, I used PaperZD to recreate the 2D environment. Everything from mechanics to level design was built by me, except the character animations, which came from the internet.",
    "intro": "I started it to learn Unreal Engine and its tools. I rebuilt the physics, weapon mechanics, and interactions with Blueprints, and used PaperZD for 2D animation, even though Unreal is not designed for 2D.",
    "learned": "It taught me a lot about working around Unreal's 2D limitations, and improved my Blueprints, asset management, and 2D game development with PaperZD."
  },
  "production-plus": {
    "private": "for Production Plus and the factories that run it",
    "title": "Production Plus (ERP)",
    "tag": "Industry<br>Production Plus",
    "summary": "A custom ERP for cardboard manufacturers covering stock, traceability from order to delivery, quotes, invoicing, and production costs.",
    "built": "<b>I built</b> a modular architecture for client customization, a cutting-optimization engine that cut waste by 18%, reporting, stock alerts, and a React Native app for workshop managers.",
    "stack": ".NET, WPF, C#, SQL, React, React Native"
  },
  "cablepro": {
    "private": "during my internship at KBE Elektrotechnik",
    "title": "CâblePro",
    "tag": "Internship<br>KBE Elektrotechnik",
    "summary": "An ERP for an automotive cable manufacturer, designed around IATF 16949 quality and traceability.",
    "built": "<b>I built</b> the technical database, material-cost calculations, integration with industrial scales and measurement systems, quality dashboards with threshold alerts, and a React and Three.js platform for workshops.",
    "stack": ".NET, WPF, C#, SQL, React, Three.js"
  },
  "freelance": {
    "title": "Web and mobile for clients",
    "tag": "Freelance<br>Upwork",
    "summary": "Websites, custom web platforms, and cross-platform apps, delivered from design to deployment, with third-party APIs such as payments and maps.",
    "built": "",
    "stack": "React, Next.js, Node.js, Flutter, Firebase, MongoDB, Laravel"
  }
};

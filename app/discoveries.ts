import type { Exhibit } from "./exhibit-types";
import { playfulDiscoveries } from "./playful-discoveries.ts";

export const discoveries: Exhibit[] = [
  {
    "id": "radio-garden",
    "slug": "radio-garden",
    "title": "Radio Garden",
    "category": "culture",
    "room": "signals",
    "permanent": false,
    "accession": "WEB-001",
    "summary": "A globe you can tune like a radio.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "Radio Garden",
    "status": "OPEN WEB",
    "detailCategory": "culture",
    "date": "",
    "detailTitle": "Radio Garden",
    "paragraphs": [
      "Rotate the globe and select a station to hear a broadcast from another place. Radio Garden began as a project by Jonathan Puckey and Moniker, connecting geography with listening."
    ],
    "curatorNote": "Picking a place before picking a genre makes room for voices and sounds you might never search for.",
    "creator": {
      "name": "Jonathan Puckey & Moniker",
      "website": "https://radio.garden/settings/radio-garden"
    },
    "source": "Jonathan Puckey & Moniker",
    "originalUrl": "https://radio.garden/",
    "availability": "limited",
    "verifiedOn": "2026-12-27",
    "accessNote": "JavaScript and audio playback required. Station availability and regional restrictions vary.",
    "mission": "Listen to stations in two different cities. What sounds familiar, even when you do not understand the words?",
    "related": [
      {
        "id": "earth-nullschool",
        "reason": "Travel the globe again, this time following moving weather patterns."
      },
      {
        "id": "window-swap",
        "reason": "Hear another place, then look through a window there."
      }
    ],
    "references": [
      {
        "title": "Project / creator reference",
        "url": "https://radio.garden/settings/radio-garden"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "Radio Garden / Jonathan Puckey & Moniker. Map imagery: MapTiler.",
      "preview": {
        "src": "/site-previews/radio-garden.jpg",
        "alt": "Radio Garden's actual station map centered on Bengaluru, with green station markers and listening controls.",
        "sourceUrl": "https://radio.garden/",
        "capturedOn": "2026-12-01",
        "width": 1280,
        "height": 800
      }
    }
  },
  {
    "id": "window-swap",
    "slug": "window-swap",
    "title": "WindowSwap",
    "category": "culture",
    "room": "signals",
    "permanent": false,
    "accession": "WEB-002",
    "summary": "Borrow somebody else\u2019s view for a moment.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "WindowSwap",
    "status": "OPEN WEB",
    "detailCategory": "culture",
    "date": "",
    "detailTitle": "WindowSwap",
    "paragraphs": [
      "WindowSwap turns the browser into a view through another person's window. Its creators describe making it together during lockdown, giving people a way to travel through ordinary views."
    ],
    "curatorNote": "Small movements and ambient sounds make a place feel different from a travel photograph. There is time to notice what sits at the edge of the frame.",
    "creator": {
      "name": "Sonali Ranjit & Vaishnav Balasubramaniam",
      "website": "https://www.sonaliranjit.com/work/windowswap"
    },
    "source": "Sonali Ranjit & Vaishnav Balasubramaniam",
    "originalUrl": "https://www.window-swap.com/",
    "availability": "limited",
    "verifiedOn": "2026-12-27",
    "accessNote": "Basic window viewing is offered without login. All-Access, bookmarks and playlists are promoted as paid features. Video playback required.",
    "mission": "Open a window view and watch for a detail you missed in the first few seconds.",
    "related": [
      {
        "id": "slow-roads",
        "reason": "Trade a borrowed real window for a quiet virtual road trip."
      },
      {
        "id": "radio-garden",
        "reason": "Trade a borrowed view for a broadcast from a different city."
      }
    ],
    "references": [
      {
        "title": "Project / creator reference",
        "url": "https://www.sonaliranjit.com/work/windowswap"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "WindowSwap / Sonali Ranjit & Vaishnav Balasubramaniam; window video by a WindowSwap contributor.",
      "preview": {
        "src": "/site-previews/window-swap.jpg",
        "alt": "A real WindowSwap video view through a window onto a green field, grazing cattle, and a cloudy sky.",
        "sourceUrl": "https://www.window-swap.com/",
        "capturedOn": "2026-12-01",
        "width": 1280,
        "height": 800
      }
    }
  },
  {
    "id": "wayback-machine",
    "slug": "wayback-machine",
    "title": "Wayback Machine",
    "category": "internet",
    "room": "memory",
    "permanent": false,
    "accession": "WEB-004",
    "summary": "Look up a website\u2019s past lives.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "Wayback Machine",
    "status": "OPEN WEB",
    "detailCategory": "internet",
    "date": "",
    "detailTitle": "Wayback Machine",
    "paragraphs": [
      "Enter a web address to look for captures held by the Internet Archive. Available snapshots can show how a page looked at different moments, although a capture may omit images or other resources."
    ],
    "curatorNote": "A familiar homepage becomes a record of changing priorities, design habits, and lost links. Missing captures also reveal the limits of preservation.",
    "creator": {
      "name": "Internet Archive",
      "website": "https://help.archive.org/help/using-the-wayback-machine/"
    },
    "source": "Internet Archive",
    "originalUrl": "https://web.archive.org/",
    "availability": "available",
    "verifiedOn": "2026-12-27",
    "accessNote": "Coverage varies. Some captures have missing assets, exclusions, or loading failures.",
    "mission": "Enter a familiar homepage. If two captures are available, compare their navigation and the first thing they ask you to do.",
    "related": [
      {
        "id": "ryo-lu",
        "reason": "Compare captured old websites with a working browser desktop inspired by older interfaces."
      }
    ],
    "references": [
      {
        "title": "Project / creator reference",
        "url": "https://help.archive.org/help/using-the-wayback-machine/"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "Internet Archive / Wayback Machine.",
      "preview": {
        "src": "/site-previews/wayback-machine.jpg",
        "alt": "The actual Wayback Machine homepage, showing its address search, captured-page previews, and archive tools.",
        "sourceUrl": "https://web.archive.org/",
        "capturedOn": "2026-12-01",
        "width": 1280,
        "height": 800
      }
    }
  },
  {
    "id": "the-pudding",
    "slug": "the-pudding",
    "title": "The Pudding",
    "category": "design",
    "room": "visual",
    "permanent": false,
    "accession": "WEB-005",
    "summary": "A story that changes as you interact with it.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "The Pudding",
    "status": "OPEN WEB",
    "detailCategory": "design",
    "date": "",
    "detailTitle": "The Pudding",
    "paragraphs": [
      "The Pudding is a digital publication that uses visual essays to explore cultural questions. Its team describes a process that combines reporting, data, design, and code."
    ],
    "curatorNote": "An interactive graphic can turn reading into a small investigation. Try noticing what the interface makes easy to compare, and what it leaves out.",
    "creator": {
      "name": "The Pudding collective",
      "website": "https://pudding.cool/about/"
    },
    "source": "The Pudding collective",
    "originalUrl": "https://pudding.cool/",
    "availability": "available",
    "verifiedOn": "2026-12-27",
    "accessNote": "Interaction and media requirements vary by essay.",
    "mission": "Choose an essay and find a moment where scrolling or interacting changes what you understand.",
    "related": [
      {
        "id": "evolution-of-trust",
        "reason": "Try a visual explanation where your own choices reveal the model."
      },
      {
        "id": "plasticlist",
        "reason": "Go from a visual story to an open dataset, and compare how each explains uncertainty."
      },
      {
        "id": "onezoom",
        "reason": "Compare a guided visual essay with a diagram you can explore in any direction."
      }
    ],
    "references": [
      {
        "title": "Project / creator reference",
        "url": "https://pudding.cool/about/"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "The Pudding and its contributing authors and illustrators.",
      "preview": {
        "src": "/site-previews/the-pudding.jpg",
        "alt": "The Pudding's actual homepage with three illustrated visual-essay covers.",
        "sourceUrl": "https://pudding.cool/",
        "capturedOn": "2026-12-01",
        "width": 1280,
        "height": 800
      }
    }
  },
  {
    "id": "lax-space",
    "slug": "lax-space",
    "title": "Lax Space",
    "category": "design",
    "room": "visual",
    "permanent": false,
    "accession": "WEB-006",
    "summary": "Step into a portfolio where design and code share the stage.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "Lax Space",
    "status": "OPEN WEB",
    "detailCategory": "design",
    "date": "",
    "detailTitle": "Lax Space",
    "paragraphs": [
      "Lax Chee presents creative direction, design, and development work through a portfolio of projects. The site includes a work index and a sandbox link, inviting different ways to explore."
    ],
    "curatorNote": "The interface is part of the work on display. Compare the expressive presentation with the practical task of finding a project.",
    "creator": {
      "name": "Lax Chee",
      "website": "https://laxspace.co/"
    },
    "source": "Lax Chee",
    "originalUrl": "https://laxspace.co/",
    "availability": "available",
    "verifiedOn": "2026-12-27",
    "accessNote": "Redirects to www.laxspace.co. JavaScript and graphics support affect interactive features.",
    "mission": "Choose a project from the work index. Look for one detail that connects its visual design with how the page behaves.",
    "related": [
      {
        "id": "paper-mono",
        "reason": "Explore how a portfolio and a type specimen turn browsing into a hands-on interface."
      }
    ],
    "references": [
      {
        "title": "Original website",
        "url": "https://laxspace.co/"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "Lax Chee. Reference image supplied by the visitor.",
      "preview": {
        "src": "/site-previews/lax-space.png",
        "alt": "Reference preview of the Lax Space website and its distinctive interface.",
        "sourceUrl": "https://laxspace.co/",
        "providedByUser": true,
        "width": 800,
        "height": 462
      }
    }
  },
  {
    "id": "plasticlist",
    "slug": "plasticlist",
    "title": "PlasticList",
    "category": "science",
    "room": "science",
    "permanent": false,
    "accession": "WEB-007",
    "summary": "Explore a dataset, then look closely at what it can tell you.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "PlasticList",
    "status": "OPEN WEB",
    "detailCategory": "science",
    "date": "",
    "detailTitle": "PlasticList",
    "paragraphs": [
      "PlasticList publishes test results for plastic-related chemicals in sampled foods and other products, with a report and methodology. Its table makes the underlying results available for inspection."
    ],
    "curatorNote": "A data interface can invite curiosity while also explaining uncertainty. The methodology is as important as the visual comparison.",
    "creator": {
      "name": "PlasticList team",
      "website": "https://www.plasticlist.org/"
    },
    "source": "PlasticList team",
    "originalUrl": "https://www.plasticlist.org/",
    "availability": "available",
    "verifiedOn": "2026-12-27",
    "accessNote": "Point-in-time results from limited samples are not a product-safety ranking or a basis for health or purchasing advice. Read the project limitations.",
    "mission": "Open one result and then the methodology. Find a limitation that changes how you interpret the number.",
    "related": [
      {
        "id": "zooniverse",
        "reason": "Move from reading published research data to exploring ways volunteers can help with research."
      }
    ],
    "references": [
      {
        "title": "Original website",
        "url": "https://www.plasticlist.org/"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "PlasticList team. Reference image supplied by the visitor.",
      "preview": {
        "src": "/site-previews/plasticlist.png",
        "alt": "Reference preview of the PlasticList website and its distinctive interface.",
        "sourceUrl": "https://www.plasticlist.org/",
        "providedByUser": true,
        "width": 1600,
        "height": 923
      }
    }
  },
  {
    "id": "onezoom",
    "slug": "onezoom",
    "title": "OneZoom",
    "category": "science",
    "room": "maps",
    "permanent": false,
    "accession": "WEB-009",
    "summary": "Zoom out until two species meet.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "OneZoom",
    "status": "OPEN WEB",
    "detailCategory": "science",
    "date": "",
    "detailTitle": "OneZoom",
    "paragraphs": [
      "OneZoom presents the tree of life as an interactive, zoomable diagram. Its organisation describes using fractal geometry to make a very large tree explorable on one page."
    ],
    "curatorNote": "Zooming connects a close-up view of one species with a much wider network of relationships. It makes scale something you can explore.",
    "creator": {
      "name": "OneZoom charitable organisation",
      "website": "https://www.onezoom.org/about.html"
    },
    "source": "OneZoom charitable organisation",
    "originalUrl": "https://www.onezoom.org/",
    "availability": "available",
    "verifiedOn": "2026-12-27",
    "accessNote": "Cookie choices appear before exploration. JavaScript required. Images and linked resources have their own credits.",
    "mission": "Start from two familiar species and trace their branches outward. Where do they join?",
    "related": [
      {
        "id": "zooniverse",
        "reason": "Follow a scientific visualization into a platform for helping researchers interpret observations."
      }
    ],
    "references": [
      {
        "title": "Project / creator reference",
        "url": "https://www.onezoom.org/about.html"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "OneZoom.org. Screenshot taken using its public-domain image setting.",
      "preview": {
        "src": "/site-previews/onezoom.jpg",
        "alt": "OneZoom's actual tree of life explorer, showing branching relationships with the public-domain image setting.",
        "sourceUrl": "https://www.onezoom.org/life_expert.html?img=best_pd",
        "capturedOn": "2026-12-01",
        "width": 1280,
        "height": 800
      }
    }
  },
  {
    "id": "zooniverse",
    "slug": "zooniverse",
    "title": "Zooniverse",
    "category": "science",
    "room": "science",
    "permanent": false,
    "accession": "WEB-010",
    "summary": "Try seeing a research image through a volunteer\u2019s eyes.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "Zooniverse",
    "status": "OPEN WEB",
    "detailCategory": "science",
    "date": "",
    "detailTitle": "Zooniverse",
    "paragraphs": [
      "Zooniverse hosts research projects in which volunteers work with material such as images, historical records, and animal videos. Project tutorials explain the judgments participants are asked to make."
    ],
    "curatorNote": "A tutorial makes a research question concrete. You can see what counts as evidence and where an observer has to make a decision.",
    "creator": {
      "name": "Zooniverse research community",
      "website": "https://www.zooniverse.org/about"
    },
    "source": "Zooniverse research community",
    "originalUrl": "https://www.zooniverse.org/",
    "availability": "available",
    "verifiedOn": "2026-12-27",
    "accessNote": "Project availability, account requirements, and participation instructions vary.",
    "mission": "Choose a project and read its tutorial. What does it ask a volunteer to notice before classifying anything?",
    "related": [
      {
        "id": "the-pudding",
        "reason": "Compare a research tutorial with visual stories that explain evidence."
      }
    ],
    "references": [
      {
        "title": "Project / creator reference",
        "url": "https://www.zooniverse.org/about"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "Zooniverse and its contributing institutions.",
      "preview": {
        "src": "/site-previews/zooniverse.jpg",
        "alt": "The actual Zooniverse homepage with its people-powered research introduction and Explore projects action.",
        "sourceUrl": "https://www.zooniverse.org/",
        "capturedOn": "2026-12-01",
        "width": 1280,
        "height": 800
      }
    }
  },
  {
    "id": "paper-mono",
    "slug": "paper-mono",
    "title": "Paper Mono",
    "category": "design",
    "room": "visual",
    "permanent": false,
    "accession": "WEB-011",
    "summary": "A type specimen you can rearrange like a desktop.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "Paper Mono",
    "status": "OPEN WEB",
    "detailCategory": "design",
    "date": "",
    "detailTitle": "Paper Mono",
    "paragraphs": [
      "Paper presents its free, open-source monospaced font family as a collection of movable cards. Glyphs, metrics, and typographic details share the same playful workspace."
    ],
    "curatorNote": "A font specimen becomes something you can handle. Moving a card changes how you compare letters and notice small design decisions.",
    "creator": {
      "name": "Paper",
      "website": "https://paper.design/mono"
    },
    "source": "Paper",
    "originalUrl": "https://paper.design/mono",
    "availability": "available",
    "verifiedOn": "2026-12-27",
    "accessNote": "JavaScript enables the movable cards. Font download is optional; the museum does not install or change its own fonts.",
    "mission": "Focus a specimen card and try the arrow keys. Compare two glyphs, then press Home to reset the card.",
    "related": [
      {
        "id": "randoma11y",
        "reason": "Pair a closer look at letterforms with a tool for testing how colors affect readability."
      }
    ],
    "references": [
      {
        "title": "Original website / project credit",
        "url": "https://paper.design/mono"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "Paper. Reference image supplied by the visitor; website rights remain with its creators.",
      "preview": {
        "src": "/site-previews/paper-mono.png",
        "alt": "Supplied Paper Mono reference preview showing a three-dimensional book-like typographic specimen.",
        "sourceUrl": "https://paper.design/mono",
        "providedByUser": true,
        "width": 700,
        "height": 392
      }
    }
  },
  {
    "id": "randoma11y",
    "slug": "randoma11y",
    "title": "RandomA11y",
    "category": "design",
    "room": "visual",
    "permanent": false,
    "accession": "WEB-012",
    "summary": "Find a surprising color pair, then test how it reads.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "RandomA11y",
    "status": "OPEN WEB",
    "detailCategory": "design",
    "date": "",
    "detailTitle": "RandomA11y",
    "paragraphs": [
      "RandomA11y generates foreground and background color combinations and shows contrast information alongside interface samples. Its controls let you explore the relationship between color choices and readability."
    ],
    "curatorNote": "It gives an abstract design decision a visible consequence. A palette can be unusual and useful, and the sample controls make differences easier to inspect.",
    "creator": {
      "name": "RandomA11y project",
      "website": "https://randoma11y.com/"
    },
    "source": "RandomA11y project",
    "originalUrl": "https://randoma11y.com/",
    "availability": "available",
    "verifiedOn": "2026-12-27",
    "accessNote": "JavaScript required for generation. Contrast results depend on the selected algorithm and settings; a color pair alone does not establish whole-page accessibility.",
    "mission": "Generate three combinations. Pick one and compare the heading, small text, and button samples before copying any colors.",
    "related": [
      {
        "id": "silk",
        "reason": "Take a contrast-tested color idea into a luminous drawing experiment."
      },
      {
        "id": "lax-space",
        "reason": "Look for how a creative portfolio uses color and contrast to organize its work."
      }
    ],
    "references": [
      {
        "title": "Original website / project credit",
        "url": "https://randoma11y.com/"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "RandomA11y project. Reference image supplied by the visitor; website rights remain with its creators.",
      "preview": {
        "src": "/site-previews/randoma11y.png",
        "alt": "Supplied reference preview of RandomA11y showing its two-color palette and typography.",
        "sourceUrl": "https://randoma11y.com/",
        "providedByUser": true,
        "width": 1600,
        "height": 923
      }
    }
  },
  {
    "id": "ryo-lu",
    "slug": "ryo-lu",
    "title": "ryOS",
    "category": "culture",
    "room": "memory",
    "permanent": false,
    "accession": "WEB-014",
    "summary": "A whole retro desktop running in your browser.",
    "dateLabel": "CURRENT DISCOVERY",
    "collection": "ryOS",
    "status": "OPEN WEB",
    "detailCategory": "culture",
    "date": "",
    "detailTitle": "ryOS",
    "paragraphs": [
      "ryOS is Ryo Lu\u2019s browser-based desktop. It brings familiar file and application metaphors into an interactive website, with a Finder-style menu and desktop icons to explore."
    ],
    "curatorNote": "It turns a website into a place you can poke around. Opening applications and moving between windows feels very different from scrolling through a portfolio.",
    "creator": {
      "name": "Ryo Lu",
      "website": "https://ryo.lu/"
    },
    "source": "Ryo Lu",
    "originalUrl": "https://os.ryo.lu/",
    "availability": "available",
    "verifiedOn": "2026-12-27",
    "accessNote": "JavaScript required. Some apps use optional accounts, online services, or AI features. You can explore the desktop without using those extras.",
    "mission": "Open Macintosh HD and explore one app. Compare how its menus and windows work with the museum you came from.",
    "related": [
      {
        "id": "wayback-machine",
        "reason": "Compare a recreated desktop experience with real captures of the older web."
      }
    ],
    "references": [
      {
        "title": "ryOS overview and features",
        "url": "https://os.ryo.lu/docs/overview"
      },
      {
        "title": "Ryo Lu\u2019s website",
        "url": "https://ryo.lu/"
      }
    ],
    "artwork": {
      "kind": "screenshot",
      "credit": "Ryo Lu. Reference image supplied by the visitor; website rights remain with its creators.",
      "preview": {
        "src": "/site-previews/ryo-lu.png",
        "alt": "Supplied Ryo Lu reference preview showing a desktop interface with overlapping project windows and an iPod.",
        "sourceUrl": "https://os.ryo.lu/",
        "providedByUser": true,
        "width": 1600,
        "height": 931
      }
    }
  },
  ...playfulDiscoveries,
];

/*
 * Quiz, windfall planner and share tools for 100k1m.com (rich.html).
 * Stands alone: it never loads or changes the calculator in index.html.
 * It only links to it, using the share-link parameters the calculator already supports.
 * Everything a visitor enters stays in localStorage.
 */
(() => {
    "use strict";

    const $ = (s) => document.querySelector(s);
    const S = [
        [
            "Audit",
            "Expensive means good",
            "What do I get for it?",
            "Tag 90 days of spend: signal, comfort or capacity.",
            "Signal share is known.",
        ],
        [
            "Subtract",
            "Reward is consumption",
            "Reward is recovery",
            "Alcohol from default to exception. Fixed sleep window.",
            "30 days without default drinking.",
            "Daily heavy drinking: stopping abruptly can be dangerous. Taper under medical supervision.",
        ],
        [
            "Body",
            "Health is the doctor's job",
            "Health is an asset I operate",
            "Baseline bloods. Lift 2–3 times a week. Keep cardio.",
            "Strength is up over 12 weeks.",
        ],
        [
            "Food",
            "Luxury is richness",
            "Luxury is ingredient quality",
            "Protein and plants by default. Sauce optional.",
            "Default meals need no willpower.",
        ],
        [
            "Space",
            "Objects prove history",
            "Space removes friction",
            "Remove anything both unused and unloved.",
            "Less upkeep, fewer decisions.",
        ],
        [
            "People",
            "People should flatter me",
            "People should tell me the truth",
            "Thank people who speak up early. Say what you want once, in writing.",
            "Bad news arrives early, unprompted.",
            "Hardest step. Flattery hides its own cost, and a yes-man problem can take years to surface.",
        ],
        [
            "Places",
            "Exclusive means better",
            "Lively means better",
            "Choose places for their energy and people, not their name.",
            "One trip booked without thinking how it looks.",
        ],
        [
            "Money",
            "Delegate to prestige",
            "Understand, then delegate",
            "Know every fee, every holding and the reason for each.",
            "Portfolio explained on one page.",
        ],
        [
            "Identity",
            "I am what I own",
            "I am what I can do",
            "Replace one status ritual with one skill.",
            "You would do it with nobody watching.",
        ],
    ];
    const D = [
        [
            "Nobody can fix spending they have not named. Sorting purchases by what they give back shows how much of the budget buys other people's attention.",
            "The watch gets noticed twice a year. The cleaner gives back four hours every week. Same budget, very different return.",
            [
                "Export 90 days of card transactions.",
                "Label each one signal, comfort or capacity.",
                "Circle the three largest signal items.",
            ],
            "Turning the audit into guilt. It is a map, not a verdict.",
        ],
        [
            "Removing a drain is cheaper than adding a fix. Alcohol disrupts sleep, and poor sleep weakens training, appetite control and judgement.",
            "Friday still has a dinner and friends. The bottle is no longer the reason for it.",
            [
                "Pick two fixed alcohol-free evenings.",
                "Set one bedtime and one wake time.",
                "Choose a replacement ritual: walk, bath, book.",
            ],
            "Replacing one default with another, such as late-night scrolling.",
        ],
        [
            "A doctor sees you a few times a year. You run the body every day. Strength and aerobic fitness protect independence later in life.",
            "Carrying your own luggage at 75 is a better flex than the luggage.",
            ["Schedule two 40-minute strength sessions.", "Book baseline blood tests.", "Keep one brisk walk, ride or run."],
            "Going too hard in week one. Existing conditions or a long break: get medical clearance first.",
        ],
        [
            "Status food is judged by price and ceremony. Useful food is judged by ingredients and by how you feel two hours later.",
            "Grilled fish, good olive oil, tomatoes in season. Still a luxury, no performance.",
            [
                "Pick two default breakfasts and three default dinners.",
                "Stock the ingredients for them.",
                "Keep restaurant meals for people, not for habit.",
            ],
            "Moralizing food. One rich dinner changes nothing.",
        ],
        [
            "Every object asks for storage, cleaning, insurance or attention. A calm room charges no rent on your mind.",
            "Grandfather's desk stays because you write at it. The unused dinner set for 24 goes.",
            ["Clear one room, not the house.", "Box the doubtful items for 30 days.", "Give away whatever nobody missed."],
            "Buying expensive minimalism. An empty room full of designer chairs is still a display.",
        ],
        [
            "People around wealth learn what gets rewarded. Reward laughter and you get laughter. Reward early warnings and you get early warnings.",
            "The room is already cool on arrival because someone read the note, not because someone was shouted at.",
            ["Ask one person what you are getting wrong.", "Thank them. Do not argue.", "Write a one-page list of preferences."],
            "Asking for candour, then punishing it once. Once is enough to end it.",
        ],
        [
            "Exclusive places filter out most people, and often the energy goes with them. Mixed company brings new ideas, friends and stories.",
            "You still pay for a good bed. Dinner is the packed pizza place next door, not the silent dining room.",
            [
                "Eat once where the locals queue.",
                "Talk to one person outside your usual circle.",
                "Swap one resort on your list for a lively town.",
            ],
            "Treating everyday people as scenery. Join in.",
        ],
        [
            "A prestigious name is not a strategy. Delegation works when you can judge the work, including what it costs you.",
            'An adviser says "trust us". You ask for total annual cost in currency, not percent.',
            ["List every account and holding.", "Write the yearly fee beside each.", "Mark any holding you cannot explain."],
            "Swapping an adviser for app-based speculation. Self-serve is not the same as understood.",
        ],
        [
            "Possessions can be lost, copied or outshone. Skill, health and relationships travel with you and keep working without an audience.",
            "At dinner you talk about what you are learning, not what you just bought.",
            [
                "Name one ritual done mainly to be seen.",
                "Pick one skill you would practise in private.",
                "Give the skill that ritual's time slot.",
            ],
            "Making the new identity another badge. If it needs posting, ask who it is for.",
        ],
    ];
    // Company map from the source post, matched to steps: [step index, old theme, old companies, new theme, new companies].
    const M = [
        [1, "Wine and spirits", "Constellation Brands|Brown-Forman", "Wellness and saunas", "Masco|Pentair"],
        [
            2,
            "",
            "",
            "Fitness, longevity and testing",
            "Lululemon|Nike|Deckers|Garmin|Alphabet|Monster|Quest Diagnostics|Labcorp|Dexcom|Abbott",
        ],
        [
            3,
            "Rich and processed food",
            "Darden|Sysco|Kraft Heinz|McCormick|Mondelez|Hershey|General Mills|Hormel|J.M. Smucker|Tyson|McDonald's|Yum! Brands|Domino's",
            "Whole, clean food",
            "Chipotle|Amazon|Kroger|SharkNinja",
        ],
        [4, "Heritage look", "Ralph Lauren|Tapestry|Estée Lauder|eBay", "Minimalist design", "Apple|Tesla"],
        [5, "", "", "Smart service", "Carrier|Trane|Lennox|Johnson Controls|Uber"],
        [
            6,
            "Grand hotels, cruises and casinos",
            "Marriott|Wynn Resorts|Las Vegas Sands|MGM Resorts|Norwegian Cruise Line|Hilton|Royal Caribbean|Carnival|Host Hotels|Vici Properties|Loews",
            "Stays without ceremony",
            "Airbnb",
        ],
        [
            7,
            "Older-wealth services",
            "Morgan Stanley|Ameriprise|Raymond James|Northern Trust|Welltower|Goldman Sachs|Chubb|Ventas|PulteGroup",
            "Self-serve money",
            "Robinhood|Coinbase|Interactive Brokers",
        ],
    ];
    // Companies the source marks as serving this group with their main business. The rest do so with a smaller line.
    const MAIN = new Set(
        "Constellation Brands|Brown-Forman|Marriott|Wynn Resorts|Las Vegas Sands|MGM Resorts|Norwegian Cruise Line|Darden|Ralph Lauren|Morgan Stanley|Ameriprise|Raymond James|Northern Trust|Welltower|Lululemon|Nike|Deckers|Garmin|Chipotle|Apple|Tesla|Robinhood|Coinbase|Interactive Brokers".split(
            "|",
        ),
    );
    const names = (s) =>
        s
            .split("|")
            .map((n) => (MAIN.has(n) ? `<strong>${n}</strong>` : n))
            .join(", ");
    const BOTH =
        "Eli Lilly|American Express|Costco|Williams-Sonoma|Charles Schwab|Booking|Expedia|Coca-Cola|PepsiCo|Keurig Dr Pepper".split("|");
    // Traits from the posts, paraphrased: step index -> [old, new].
    const T = {
        1: ["Lots of wine and champagne", "Wellness and saunas"],
        2: ["Treadmills", "Weights, and planning for a long life"],
        3: ["Processed food under sauces", "Whole, clean food"],
        4: ["Grandma interiors, called heritage", "Minimalist design"],
        5: ["Staff who flatter and laugh at the jokes", "Staff who are sharp and practical: the AC is already cold"],
        6: ["Megève: caviar and quiet, starred restaurants", "Chamonix: a packed pizza and beer spot. Boutique hotels over grand ones"],
    };

    S.push(["Making", "Paying for it is the same", "Making it is the point", "", "You can show one thing only you could have made."]);
    D.push([
        "Money buys the same result for everyone who pays. Months of work leave you with skill, taste and something of your own.",
        "",
        ["Pick one thing you planned to pay for.", "Block two evenings to start it yourself.", "Write down what you learn."],
        "Making everything yourself. Your months cost money too. Make what teaches you or sets you apart, and pay for the rest.",
    ]);
    // ---------- Quiz ----------
    // Illustrations on a 96-unit grid. Fill classes: a gold, b rose, c bronze, e green, w cream, k ink
    const I = {
        logo: '<path class="b" d="M34 14L14 26l9 19 9-4v43h32V41l9 4 9-19-20-12c-4 10-24 10-28 0z"/><circle class="a" cx="48" cy="46" r="13"/><path class="k" d="M48.0 37.0L50.4 42.8L56.6 43.2L51.8 47.2L53.3 53.3L48.0 50.0L42.7 53.3L44.2 47.2L39.4 43.2L45.6 42.8z"/>',
        plain: '<path class="a" d="M34 14L14 26l9 19 9-4v43h32V41l9 4 9-19-20-12c-4 10-24 10-28 0z"/><path d="M32 76h32M40 30c4 6 12 6 16 0M42 52c2 8 0 14-2 18M56 50c0 8 2 14 2 18"/>',
        wine: '<path class="w" d="M30 8h36c3 28-5 42-18 42S27 36 30 8z"/><path class="b" d="M29 24h38c0 17-7 26-19 26S29 41 29 24z"/><path d="M48 50v32M31 86h34"/>',
        sauna: '<path d="M34 6c-7 8 7 13 0 22M48 4c-7 8 7 13 0 22M62 6c-7 8 7 13 0 22"/><path class="a" d="M20 46h56l-6 40H26z"/><path d="M22 57h52M24 73h48M37 57v29M59 57v29"/><path d="M20 46c4-14 52-14 56 0"/><path d="M64 46L84 22"/><circle class="b" cx="86" cy="19" r="5"/>',
        tread: '<path class="b" d="M8 78h62l8 8H8z"/><path d="M68 78L80 30"/><path class="a" d="M58 24h28v9H58z"/><circle class="a" cx="40" cy="16" r="8"/><g stroke-width="6"><path d="M39 28l-4 22 13 8-1 17M35 50L22 68M39 31l15 9M38 32L26 42"/></g>',
        bar: '<path d="M4 48h88" stroke-width="6"/><rect class="b" x="14" y="22" width="12" height="52" rx="3"/><rect class="a" x="28" y="31" width="9" height="34" rx="3"/><rect class="b" x="70" y="22" width="12" height="52" rx="3"/><rect class="a" x="59" y="31" width="9" height="34" rx="3"/>',
        cloche: '<circle class="b" cx="48" cy="20" r="6"/><path class="a" d="M12 66c0-54 72-54 72 0z"/><path d="M24 58c1-14 9-22 20-25"/><path class="b" d="M6 66h84l-5 10H11z"/>',
        fish: '<path class="b" d="M66 48l24-19v38z"/><path class="a" d="M8 48c17-28 46-28 62 0-16 28-45 28-62 0z"/><circle class="k" cx="24" cy="43" r="3"/><path d="M36 33c7 9 7 21 0 30M46 40c4 5 4 11 0 16M56 40c4 5 4 11 0 16"/>',
        frame: '<rect class="a" x="12" y="6" width="72" height="84"/><rect class="w" x="24" y="18" width="48" height="60"/><path class="b" d="M30 78c0-32 36-32 36 0z"/><circle class="c" cx="48" cy="40" r="11"/><path d="M37 36c2-14 20-14 22 0"/>',
        lamp: '<path d="M66 34v50M54 86h24M4 86h88"/><path class="a" d="M56 10h20l8 24H48z"/><rect class="b" x="8" y="60" width="38" height="10" rx="2"/><path d="M14 70v16M40 70v16"/>',
        star: '<path class="a" d="M48.0 8.0L58.6 35.4L87.9 37.0L65.1 55.6L72.7 84.0L48.0 68.0L23.3 84.0L30.9 55.6L8.1 37.0L37.4 35.4z"/><path class="b" d="M48.0 30.0L53.3 42.7L67.0 43.8L56.6 52.8L59.8 66.2L48.0 59.0L36.2 66.2L39.4 52.8L29.0 43.8L42.7 42.7z"/><path d="M80 12v12M74 18h12M14 76v10M9 81h10"/>',
        cold: '<rect class="w" x="8" y="14" width="80" height="32" rx="6"/><path d="M18 36h60"/><circle class="b" cx="76" cy="24" r="3.5"/><path d="M28 56c-6 8 6 14 0 24M48 56c-6 8 6 14 0 24M68 56c-6 8 6 14 0 24"/>',
        peak: '<circle class="a" cx="76" cy="20" r="9"/><path class="c" d="M42 84l24-44 26 44z"/><path class="b" d="M4 84l34-62 34 62z"/><path class="w" d="M38 22L25 46l8-4 6 6 6-7 6 5z"/><path d="M2 85h92"/>',
        pizza: '<path class="a" d="M16 28c20-12 44-12 64 0L48 90z"/><path class="c" d="M12 24c22-18 50-18 72 0l-5 10c-19-14-43-14-62 0z"/><circle class="b" cx="38" cy="46" r="6.5"/><circle class="b" cx="57" cy="43" r="6.5"/><circle class="b" cx="48" cy="63" r="5.5"/>',
        house: '<rect class="a" x="14" y="42" width="68" height="44"/><path class="b" d="M6 42L48 10l42 32z"/><circle class="w" cx="48" cy="30" r="5"/><path class="c" d="M41 86V60c0-9 14-9 14 0v26z"/><path d="M23 48v32M32 48v32M64 48v32M73 48v32M4 87h88"/>',
        clock: '<circle class="w" cx="48" cy="50" r="38"/><path class="a" d="M48 50V12a38 38 0 0 1 32.900 19z"/><path d="M48 50V22M48 50l22-13"/><circle class="b" cx="48" cy="50" r="4"/><path d="M48 82v5M80 50h5M11 50h5"/>',
        card: '<g transform="rotate(-8 48 48)"><rect class="b" x="8" y="20" width="80" height="54" rx="7"/><rect class="k" x="8" y="31" width="80" height="11"/><rect class="a" x="18" y="53" width="15" height="11" rx="2"/><path d="M58 60h20"/></g>',
        tool: '<g transform="rotate(42 48 48)"><rect class="c" x="43" y="32" width="11" height="60" rx="4"/><rect class="a" x="24" y="8" width="42" height="24" rx="4"/><path class="b" d="M66 12h8l8 8-8 8h-8z"/></g>',
        hotel: '<rect class="b" x="20" y="16" width="56" height="70"/><rect class="a" x="28" y="24" width="8" height="9"/><rect class="a" x="44" y="24" width="8" height="9"/><rect class="a" x="60" y="24" width="8" height="9"/><rect class="a" x="28" y="40" width="8" height="9"/><rect class="a" x="44" y="40" width="8" height="9"/><rect class="a" x="60" y="40" width="8" height="9"/><rect class="a" x="28" y="56" width="8" height="9"/><rect class="a" x="44" y="56" width="8" height="9"/><rect class="a" x="60" y="56" width="8" height="9"/><rect class="c" x="42" y="72" width="12" height="14"/><path d="M14 16h68M10 87h76M48 16V5"/><path class="a" d="M48 5h15l-4 4 4 4H48z"/>',
        pulse: '<path class="b" d="M48 86C-2 54 8 14 31 14c9 0 14 6 17 12 3-6 8-12 17-12 23 0 33 40-17 72z"/><path d="M6 50h22l7-16 11 32 9-24 5 8h30"/>',
        bottle: '<path class="b" d="M39 14h18v16c9 6 13 13 13 22v36H26V52c0-9 4-16 13-22z"/><rect class="c" x="38" y="5" width="20" height="10" rx="2"/><rect class="a" x="26" y="54" width="44" height="20"/><path d="M36 64h24"/>',
        leaf: '<path class="e" d="M14 84C4 38 34 10 86 12c0 50-24 80-72 72z"/><path d="M6 92L64 34M32 66V44M46 52h22M46 52V34"/>',
        bag: '<path d="M34 38V28c0-24 28-24 28 0v10"/><path class="b" d="M16 36h64l7 52H9z"/><path d="M14 52h68"/><rect class="a" x="41" y="45" width="14" height="14" rx="3"/>',
        phone: '<rect class="w" x="26" y="5" width="44" height="86" rx="8"/><rect class="a" x="32" y="15" width="32" height="62" rx="2"/><circle class="k" cx="48" cy="84" r="2.5"/><path d="M42 10h12"/>',
        keys: '<rect class="a" x="18" y="42" width="60" height="45"/><path class="b" d="M6 46L48 10l42 36z"/><circle class="w" cx="38" cy="64" r="8"/><path d="M46 64h22v8M60 64v6"/><path d="M4 88h88"/>',
        safe: '<rect class="a" x="10" y="10" width="76" height="70" rx="6"/><rect class="c" x="20" y="20" width="56" height="50" rx="3"/><circle class="w" cx="46" cy="45" r="14"/><path d="M46 31v28M32 45h28"/><circle class="b" cx="46" cy="45" r="4"/><path d="M68 34v8M68 48v8M20 80v9M76 80v9"/>',
        horn: '<path class="b" d="M26 56l7 26h12l-6-22z"/><path class="a" d="M10 36v22h16l40 20V16L26 36z"/><path d="M26 36v22"/><path class="w" d="M66 34c12 4 12 22 0 26"/><path d="M82 32c8 9 8 21 0 30"/>',
        lock: '<path d="M30 44V30c0-26 36-26 36 0v14" stroke-width="7"/><rect class="a" x="16" y="42" width="64" height="46" rx="7"/><circle class="k" cx="48" cy="60" r="6"/><path class="k" d="M45 62h6l3 14H42z"/>',
        rocket: '<g transform="rotate(30 48 48)"><path class="a" d="M40 70c-2 10 8 22 8 22s10-12 8-22z"/><path class="b" d="M34 42L18 60v16l17-10zM62 42l16 18v16L61 66z"/><path class="w" d="M48 2c19 15 22 44 14 68H34C26 46 29 17 48 2z"/><path class="b" d="M48 2c8 6 13 14 16 23H32c3-9 8-17 16-23z"/><circle class="a" cx="48" cy="40" r="8"/></g>',
        grid: '<rect class="a" x="6" y="6" width="25" height="25" rx="4"/><rect class="b" x="35" y="6" width="25" height="25" rx="4"/><rect class="c" x="64" y="6" width="25" height="25" rx="4"/><rect class="a" x="6" y="35" width="25" height="25" rx="4"/><rect class="b" x="35" y="35" width="25" height="25" rx="4"/><rect class="e" x="64" y="35" width="25" height="25" rx="4"/><rect class="b" x="6" y="64" width="25" height="25" rx="4"/><rect class="c" x="35" y="64" width="25" height="25" rx="4"/><rect class="a" x="64" y="64" width="25" height="25" rx="4"/>',
    };
    // [question, old [text,small,icon], new [text,small,icon], move index into S, new side shown first?]
    const R = [
        ["You get a free jacket. Which one?", ["Famous logo on the chest", "", "logo"], ["No logo, better fabric", "", "plain"], 0, 0],
        [
            "Friday night is paid for. What do you pick?",
            ["A great bottle of wine", "", "wine"],
            ["An evening at a sauna", "", "sauna"],
            1,
            1,
        ],
        ["You have one hour in the gym. Where do you go?", ["The treadmill", "", "tread"], ["The weights", "", "bar"], 2, 1],
        [
            "Dinner is free tonight. Which one?",
            ["French classics in rich sauces", "", "cloche"],
            ["Grilled fish and fresh vegetables", "", "fish"],
            3,
            0,
        ],
        [
            "One room gets redone for free. Which style?",
            ["Antiques and family portraits", "", "frame"],
            ["Few things, clean lines", "", "lamp"],
            4,
            1,
        ],
        [
            "Two hotels, same price. Which staff do you prefer?",
            ["They make you feel like a star", "", "star"],
            ["They fix things before you notice", "", "cold"],
            5,
            0,
        ],
        [
            "A free week in the Alps. Which town?",
            ["Quiet and exclusive, with starred restaurants", "", "peak"],
            ["Busy and lively, with a packed pizza place", "", "pizza"],
            6,
            0,
        ],
        [
            "You can have one for the next ten years. Which?",
            ["A house everyone admires", "", "house"],
            ["Two extra free hours a day", "", "clock"],
            8,
            1,
        ],
        [
            "Say you have an idea for a product. How would you get it built?",
            ["Pay $1,000 and have it made", "", "card"],
            ["Spend three months making it yourself", "", "tool"],
            9,
            0,
        ],
        [
            "If you could own part of one business, which would it be?",
            ["A grand hotel and casino group", "Such as Marriott, Wynn, Carnival", "hotel"],
            ["A fitness and health-testing group", "Such as Nike, Garmin, Abbott", "pulse"],
            7,
            1,
        ],
        [
            "If you inherited shares in two companies and had to sell one, which would you keep?",
            ["The wine, spirits and snacks maker", "Such as Constellation, Hershey", "bottle"],
            ["The fresh and organic food seller", "Such as Chipotle, Kroger, Amazon", "leaf"],
            7,
            0,
        ],
        [
            "Which kind of brand will still be growing in 20 years?",
            ["Heritage fashion and beauty", "Such as Ralph Lauren, Estée Lauder", "bag"],
            ["Minimalist tech", "Such as Apple, Tesla", "phone"],
            7,
            1,
        ],
        [
            "Imagine you suddenly got $1 million. What would you do in the first month?",
            ["Buy the home you always wanted", "", "keys"],
            ["Keep it somewhere safe and wait", "", "safe"],
            -1,
            0,
        ],
        [
            "Imagine you got that $1 million. Who would hear about it in the first week?",
            ["Family and friends, to celebrate", "", "horn"],
            ["Almost nobody, for now", "", "lock"],
            -1,
            1,
        ],
        [
            "Imagine it is a year later. Where would most of the $1 million be?",
            ["In a friend's promising start-up", "", "rocket"],
            ["In funds that own the whole market", "", "grid"],
            -1,
            0,
        ],
    ];
    const RW = ["Under $10,000", "$10,000 to $99,999", "$100,000 to $999,999", "$1 million or more"],
        LIFE = 9,
        OWN = 12,
        LAST = 15,
        NQ = 16;
    const STAY = [
        "Wait before you buy. Keep the money in safe accounts for up to a year while the shock wears off.",
        "Tell as few people as possible at first. You can always tell them later.",
        "Be careful with start-ups and private deals. New money attracts bad offers, and you no longer need high returns.",
    ];
    // Result by stage: [title, text, calculator start, monthly amount, horizon]
    const RV = [
        [
            "Not yet, so build the base",
            "The first $100,000 comes mostly from saving, not from returns. Keep a few months of spending in cash, clear expensive debt, then invest every month.",
            0,
            500,
            30,
        ],
        [
            "Not yet, but it is building",
            "You have a real start. At this size, what you add each month usually matters more than your returns.",
            50000,
            1000,
            20,
        ],
        [
            "On the road from 100K to 1M",
            "This site was made for you. Returns now start to do more of the work, and big mistakes start to cost more.",
            100000,
            2000,
            12,
        ],
        ["By this site's target, yes", "You have passed $1 million. Whether it lasts depends on what you spend each year.", 0, 0, 0],
    ];
    let ans = Array(NQ).fill(null),
        at = -1,
        mvd = [],
        busy = false;
    const okq = (x) =>
        x &&
        Array.isArray(x.ans) &&
        x.ans.length === NQ &&
        x.ans.every((v, i) => v === null || (i < LAST ? [0, 0.5, 1] : [0, 1, 2, 3]).includes(v)) &&
        x.at >= -1 &&
        x.at <= NQ &&
        Array.isArray(x.mvd);
    const take = (x) => {
        ans = x.ans;
        at = x.at;
        mvd = x.mvd;
    };
    try {
        const x = JSON.parse(localStorage.getItem("rich-quiz"));
        if (okq(x)) take(x);
    } catch {}
    const save = () => {
        try {
            localStorage.setItem("rich-quiz", JSON.stringify({ ans, at, mvd }));
        } catch {}
    };
    const done = () => at === NQ && ans.every((v) => v !== null);
    const quiz = (focus) => {
        const el = $("#v-quiz");
        busy = false;
        if (at < 0 || at >= NQ) {
            el.innerHTML = `<div class="poster"><div class="l"><svg viewBox="0 0 80 110" aria-hidden="true"><path d="M8 18h64c0 26-14 38-32 38S8 44 8 18zM40 56v46M22 103h36" stroke="#e5bb74" stroke-width="3"/><path d="M11 32h58c-4 16-15 22-29 22S15 48 11 32z" fill="#e5bb74"/><g fill="#e5bb74"><circle cx="34" cy="8" r="3"/><circle cx="48" cy="5" r="2.500"/><circle cx="42" cy="13" r="2"/></g></svg><p class="nm">Boomer rich</p></div><div class="r"><svg viewBox="0 0 110 110" aria-hidden="true"><path d="M3 52h104" stroke="#1f2937" stroke-width="5"/><path d="M18 24v56M92 24v56" stroke="#1f2937" stroke-width="11"/><path d="M32 34v36M78 34v36" stroke="#1f2937" stroke-width="8"/></svg><p class="nm">or new rich?</p></div><div class="ask"><h1>Are you rich?</h1></div></div><p class="sub">16 quick choices. See your style, your stage and your next step.</p><button class="start" id="go">Start</button>`;
            return;
        }
        const dots = `<div class="dots" aria-hidden="true">${ans.map((v, i) => `<i class="${i <= at ? "on" : ""}"></i>`).join("")}</div>`,
            head = (h) =>
                `<div class="qh">${dots}<p>${at < LIFE ? "How you live" : at < OWN ? "What you would own" : at < LAST ? "What if" : "Last one"}, ${at + 1} of ${NQ}</p><h2 tabindex="-1">${h}</h2></div>`,
            foot = (x) => `<div class="qf"><button class="txt" id="bk">Back</button>${x}</div>`;
        if (at < LAST) {
            const q = R[at],
                c = [0, 1];
            if (q[4]) c.reverse();
            el.innerHTML =
                head(q[0]) +
                `<div class="duel">${c
                    .map((k) => {
                        const y = q[1 + k];
                        return `<button data-c="${k}" id="c${k}" class="${ans[at] === k ? "was" : ""}"><svg viewBox="0 0 96 96" aria-hidden="true">${I[y[2]]}</svg><span><b>${y[0]}</b>${y[1] ? `<br><small>${y[1]}</small>` : ""}</span></button>`;
                    })
                    .join("")}</div>` +
                foot(`<button class="txt" data-c="0.5" id="cs">I can't choose</button>`);
        } else
            el.innerHTML =
                head("How much do you have saved or invested?") +
                `<div class="four"><p style="color:var(--cream);text-align:center">Leave out the home you live in.</p>${RW.map((x, i) => `<button data-c="${i}" id="w${i}" class="${ans[LAST] === i ? "was" : ""}">${x}</button>`).join("")}</div>` +
                foot("");
        if (focus) $("#v-quiz h2").focus({ preventScroll: true });
    };
    $("#v-quiz").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b || busy) return;
        if (b.id === "go") {
            if (done()) {
                ans = Array(NQ).fill(null);
                mvd = [];
            }
            at = 0;
        } else if (b.id === "bk") at--;
        else if (b.dataset.c !== undefined) {
            ans[at] = +b.dataset.c;
            const next = () => {
                const n = ans.indexOf(null);
                at = n < 0 ? NQ : n;
                save();
                if (at === NQ) {
                    if (location.hash !== "#result") history.pushState(null, "", "#result");
                    route();
                    $("#res h2").focus({ preventScroll: true });
                } else {
                    quiz(true);
                    scrollTo(0, 0);
                }
            };
            const du = b.closest(".duel");
            if (du && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
                busy = true;
                b.classList.add("pick");
                du.classList.add("done");
                setTimeout(next, 330);
            } else next();
            return;
        }
        save();
        quiz(true);
        scrollTo(0, 0);
    });
    addEventListener("keydown", (e) => {
        const d = $(".duel");
        if (!d || $("#v-quiz").hidden || e.altKey || e.metaKey || e.ctrlKey) return;
        const k = { ArrowLeft: 0, ArrowRight: 1 }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        d.querySelectorAll("button")[k].click();
    });

    // ---------- Result ----------
    const life = () => ans.slice(0, LIFE).reduce((x, v) => x + v, 0) / LIFE,
        quizMoney = () => ans.slice(LIFE, OWN).reduce((x, v) => x + v, 0) / (OWN - LIFE);
    const side = (es, s) => es.reduce((x, [n, v]) => x + (SIDE[n] === s || (n === "" && s === 2) ? v : 0), 0);
    const share = (es) => {
        const a = side(es, 0),
            b = side(es, 2);
        return a + b ? b / (a + b) : null;
    };
    const real = () => !pf.smp && share(pf.h) !== null;
    const money = () => (real() ? share(pf.h) : quizMoney());
    const pct = (v) => Math.round(v * 100) + "%";
    const kind = (x, y) =>
        x >= 0.5
            ? y >= 0.5
                ? ["New rich", "You live the new way, and your money is on the same side."]
                : ["New life, old money", "You live one way and invest in the other. Your money still backs the world you have left."]
            : y >= 0.5
              ? [
                    "Old life, new money",
                    "Your money has moved faster than you have. The next gains are in daily habits, not in more trades.",
                ]
              : [
                    "Boomer rich",
                    "You live the classic way, and your money matches. Two or three small moves will show you what you would miss, and what you would not.",
                ];
    const result = () => {
        const x = life(),
            y = money(),
            k = kind(x, y),
            open = ans
                .slice(0, LIFE)
                .map((v, i) => (v < 1 ? i : -1))
                .filter((i) => i >= 0),
            x2 = Math.min(1, x + mvd.filter((i) => open.includes(i)).reduce((s, i) => s + (1 - ans[i]) / LIFE, 0)),
            y2 = real() ? (share([...plan().a]) ?? y) : y,
            X = (v) => 66 + v * 256,
            Y = (v) => 262 - v * 192,
            mvg = Math.abs(x2 - x) > 0.01 || Math.abs(y2 - y) > 0.01,
            w = RV[ans[LAST]],
            miss = [0, 1, 2].filter((i) => ans[OWN + i] < 1),
            kept = 3 - miss.length;
        const lab = (v, s, h) =>
            `<text x="${X(v) + (v > 0.7 ? 12 : v < 0.3 ? -12 : 0)}" y="${h}" text-anchor="${v > 0.7 ? "end" : v < 0.3 ? "start" : "middle"}" fill="#1f2937" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
        $("#res").innerHTML =
            `<section class="band rt"><div class="rg"><div><p>Your style, on any budget</p><h2 tabindex="-1">${k[0]}</h2><p class="big">${k[1]}</p><div class="two"><p><b>${pct(x)}</b>new in how you live</p><p><b>${pct(y)}</b>${real() ? "new in what you own, from your portfolio" : "new in what you would own, from your quiz picks"}</p></div>
 <div class="acts"><a class="pri" href="#moves">See my moves</a><a href="#shares">${real() ? "Rebalance" : "Use my real portfolio"}</a><button id="copy">Copy result</button><button id="again">Retake</button></div></div>
 <svg id="map" viewBox="0 0 360 356" role="img" aria-label="Map: ${pct(x)} new in how you live, ${pct(y)} new in what you own"><rect x="44" y="16" width="150" height="150" fill="#94a3b8"/><rect x="194" y="16" width="150" height="150" fill="#fff"/><rect x="44" y="166" width="150" height="150" fill="#334155"/><rect x="194" y="166" width="150" height="150" fill="#cbd5e1"/>
 <g style="font-size:13px"><text x="54" y="36" fill="#0f172a" style="font-size:13px">Old life, new money</text><text x="334" y="36" text-anchor="end" fill="#1f2937" style="font-size:13px">New rich</text><text x="54" y="306" fill="#f3f4f6" style="font-size:13px">Boomer rich</text><text x="334" y="306" text-anchor="end" fill="#0f172a" style="font-size:13px">New life, old money</text></g>
 <text x="194" y="344" text-anchor="middle" fill="#f3f4f6">How you live →</text><text transform="translate(26 166) rotate(-90)" text-anchor="middle" fill="#f3f4f6">What you own →</text>
 ${mvg ? `<path d="M${X(x)} ${Y(y)}L${X(x2)} ${Y(y2)}" stroke="#1f2937" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/><circle cx="${X(x2)}" cy="${Y(y2)}" r="9" fill="#fff" stroke="#1f2937" stroke-width="3"/>` : ""}<circle cx="${X(x)}" cy="${Y(y)}" r="11" fill="#38bdf8" stroke="#1f2937" stroke-width="3"/>${lab(x, "You", Y(y) - 18)}${mvg ? lab(x2, "After your moves", Y(y2) + (y2 > y + 0.1 ? -18 : 27)) : ""}</svg></div></section>
 <section class="band rich"><div><h2>Are you rich? ${w[0]}</h2><p>${w[1]}</p><p style="margin-top:12px">${ans[LAST] === 3 ? `<a href="${GUIDE}exit.md" target="_blank" rel="noopener noreferrer">Read what to do after $1 million</a>` : `<a href="${calcLink(w[2], w[3], w[4])}">Try ${usd(w[2])} plus ${usd(w[3])} a month in the calculator</a>`}</p></div>
 <div><h2>Would you keep a sudden million? ${["Probably not", "At risk", "Likely", "Very likely"][kept]}</h2><p>${kept} of 3 safe choices.</p>${miss.length ? `<ul>${miss.map((i) => `<li>${STAY[i]}</li>`).join("")}</ul>` : "<p>You would wait, keep quiet and spread the money. That is how windfalls survive.</p>"}<p style="margin-top:12px"><a href="#windfall">Plan a lump sum of any size</a></p></div></section>`;
        $("#mvlead").textContent = open.length
            ? `These are the ${open.length > 1 ? open.length + " areas" : "one area"} where you did not pick the new side. Tick two or three to try, not all of them. The map above moves as you tick.`
            : "You picked the new side every time in how you live. Nothing to change here. Check your portfolio next.";
        const was = [...document.querySelectorAll("#mvs details[open]")].map((d) => d.dataset.i);
        $("#mvs").innerHTML = open
            .map((i) => {
                const s = R[i][3],
                    m = M.find((z) => z[0] === s);
                return `<div class="mv"><button class="tk" id="tk${i}" data-m="${i}" aria-pressed="${mvd.includes(i)}" aria-label="Try this move: ${S[s][2]}">${mvd.includes(i) ? "✓" : ""}</button><div><h3><em>${S[s][1]}</em> → ${S[s][2]}</h3><p><b>This week:</b> ${D[s][2][0]}</p>
 <details data-i="${i}"${was.includes("" + i) ? " open" : ""}><summary>Why, and how</summary><p>${D[s][0]}</p><ol>${D[s][2].map((z) => `<li>${z}</li>`).join("")}</ol>${s === 1 ? `<p><b>Careful:</b> ${S[1][5]}</p>` : ""}<p><b>Trap:</b> ${D[s][3]}</p><p><b>Done when:</b> ${S[s][4]}</p>${T[s] ? `<div class="co"><div><b>Boomer rich, per the posts</b>${T[s][0]}</div><div><b>New rich, per the posts</b>${T[s][1]}</div></div>` : ""}${m ? `<div class="co"><div><b>Companies, old side</b>${m[2] ? names(m[2]) : "None listed in the source."}</div><div><b>Companies, new side</b>${names(m[4])}</div><p class="bold">Bold: main business. Others: a smaller line, or sold to everyone.</p></div>` : ""}</details></div></div>`;
            })
            .join("");
    };
    $("#v-result").addEventListener("click", (e) => {
        const b = e.target;
        if (b.dataset.m !== undefined) {
            const i = +b.dataset.m;
            mvd = mvd.includes(i) ? mvd.filter((z) => z !== i) : [...mvd, i];
            save();
            result();
            $("#tk" + i).focus({ preventScroll: true });
        } else if (b.id === "again") {
            at = -1;
            ans = Array(NQ).fill(null);
            mvd = [];
            save();
            location.hash === "#quiz" ? route() : (location.hash = "quiz");
        } else if (b.id === "copy") {
            const x = life(),
                y = money();
            navigator.clipboard
                .writeText(
                    `Are you rich? ${RV[ans[LAST]][0]}\nMy style: ${kind(x, y)[0]}\nWould I keep a sudden million? ${3 - [0, 1, 2].filter((i) => ans[OWN + i] < 1).length} of 3 safe choices\nHow I live: ${pct(x)} new\nWhat I own: ${pct(y)} new\n100k1m.com/rich.html`,
                )
                .then(
                    () => (b.textContent = "Copied"),
                    () => (b.textContent = "Copy blocked"),
                );
        }
    });
    const gapline = () => {
        const el = $("#gapline"),
            s = share(pf.h);
        el.innerHTML = !done()
            ? 'Take the <a href="#quiz">quick quiz</a> first to compare this with how you live.'
            : s === null
              ? `You live ${pct(life())} new. Add old-side or new-side companies to compare.`
              : `You live <b>${pct(life())} new</b>. ${pf.smp ? "This sample portfolio" : "Your portfolio"} is <b>${pct(s)} new</b>, and would be ${pct(share([...plan().a]) ?? s)} after the move below. Only old-side and new-side companies count.`;
    };

    // ---------- Navigation ----------
    const VW = {
        quiz: "quiz",
        result: "result",
        moves: "result",
        windfall: "windfall",
        make: "buying",
        shares: "shares",
        portfolio: "shares",
        ai: "shares",
        buying: "buying",
        check: "buying",
    };
    const route = () => {
        const h = location.hash.slice(1);
        let v = VW[h] || (done() ? "result" : "quiz");
        if (v === "result" && !done()) v = "quiz";
        if (v === "quiz" && done()) v = "result";
        document.querySelectorAll(".view").forEach((x) => (x.hidden = x.id !== "v-" + v));
        const tab = v === "result" ? "quiz" : v;
        document
            .querySelectorAll("nav a")
            .forEach((a) => (a.id === "t-" + tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
        $("#t-quiz").textContent = done() ? "Result" : "Quiz";
        $("#t-quiz").href = done() ? "#result" : "#quiz";
        if (v === "quiz") quiz();
        if (v === "result") result();
        gapline();
        const t = ["moves", "check", "make", "ai"].includes(h) && $("#" + h);
        t ? t.scrollIntoView() : scrollTo(0, 0);
    };
    addEventListener("hashchange", route);

    // ---------- Links to the calculator ----------
    // Uses the share-link parameters index.html already reads (see buildShareUrl there).
    const GUIDE = "https://github.com/sliday/100K-1M-in-10Y/blob/main/chapters/";
    const CALC_MAX = 500000,
        usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
    // Return is the blended yearly rate of each mix with the calculator's default assumptions.
    const MIXES = [
        { name: "The site's default mix", note: "40% in crypto and DeFi, 14.15% a year assumed", rate: 0.1415, params: "" },
        {
            name: "No crypto or DeFi",
            note: "75% ETFs, 25% deposits and bonds, 8.65% a year assumed",
            rate: 0.0865,
            params: "&etf=75&stocks=0&crypto=0&td=15&bonds=10&defi=0",
        },
    ];
    // The calculator's sliders move in steps of 1,000 and 100, so round the same way.
    const toStep = (v, step, max) => Math.min(max, Math.max(0, Math.round(v / step) * step));
    const calcLink = (start, monthly, years, extra = "") =>
        `index.html?ic=${toStep(start, 1000, CALC_MAX)}&mc=${toStep(monthly, 100, 10000)}&y=${Math.min(30, Math.max(1, years))}${extra}`;
    // Same loop as calculateYearsUntilTarget() in index.html, without inflation.
    const yearsToMillion = (start, monthly, rate) => {
        let b = start,
            y = 0;
        while (b < 1e6 && y < 100) {
            b = b * (1 + rate) + monthly * 12;
            y++;
        }
        return y;
    };

    // ---------- Windfall ----------
    let wn = { a: 100000, t: 5000, d: 10000, s: 36000, i: 0, m: 2000, smp: true },
        mk = { p: 1000, h: 200, r: 50, l: 1, u: 0 };
    const WK = ["a", "t", "d", "s", "i", "m"],
        WID = { a: "wa", t: "wt", d: "wd", s: "ws", i: "wi", m: "wm2" };
    const oko = (x, k) => x && k.every((z) => typeof x[z] === "number" && x[z] >= 0);
    try {
        const g = (k) => JSON.parse(localStorage.getItem(k)),
            x = g("rich-windfall"),
            y = g("rich-make");
        if (oko(x, WK)) wn = x;
        if (oko(y, ["p", "h", "r", "l", "u"])) mk = y;
    } catch {}
    const num = (n) => Math.round(n).toLocaleString("en-US");
    const wind = () => {
        let left = wn.a;
        const use = (v) => {
                const x = Math.min(left, v);
                left -= x;
                return x;
            },
            tax = use(wn.t),
            debt = use(wn.d),
            cash = use(wn.s / 2),
            inv = left + wn.i,
            lo = inv * 0.03,
            hi = inv * 0.04,
            sp = wn.s;
        $("#wsm").hidden = !wn.smp;
        $("#wv").textContent = inv <= 0 ? "Nothing left to invest yet." : `${usd(inv)} to invest.`;
        $("#wx").textContent = !sp
            ? "Enter what you spend in a year to see how far it goes."
            : inv <= 0
              ? "Tax, debts and a cash buffer come first. Clearing them is still a real gain."
              : lo >= sp
                ? `At 3% to 4% a year it pays about ${usd(lo)} to ${usd(hi)}. That covers your life. You could stop here.`
                : hi >= sp
                  ? `At 3% to 4% a year it pays about ${usd(lo)} to ${usd(hi)}. That just covers your life, with little room for error.`
                  : `At 3% to 4% a year it pays about ${usd(lo)} to ${usd(hi)}. You spend ${usd(sp)}, so this is a head start, not an exit. Keep it growing.`;
        const P = [
            ["Tax", tax, "light-dark(#9ca3af,#6b7280)"],
            ["Debts", debt, "#ef4444"],
            ["Six months of cash", cash, "#f59e0b"],
            ["Invested", left, "#10b981"],
        ];
        $("#wm").innerHTML = P.map((x) => `<i style="--f:${wn.a ? (x[1] / wn.a) * 100 : 0}%;--k:${x[2]}"></i>`).join("");
        $("#wl").innerHTML =
            P.map((x) => `<span style="--k:${x[2]}"><b style="font-size:clamp(15px,2.2vw,21px)">${num(x[1])}</b>${x[0]}</span>`).join("") +
            (wn.t + wn.d + wn.s / 2 > wn.a
                ? `<p style="grid-column:1/-1">The money does not cover everything. It was used in this order.</p>`
                : "");
        const start = toStep(inv, 1000, CALC_MAX),
            month = toStep(wn.m, 100, 10000);
        $("#wn").innerHTML =
            inv >= 1e6
                ? `<a href="${GUIDE}exit.md" target="_blank" rel="noopener noreferrer"><b>You are already there</b><small>This is past the site's $1 million target.</small><span>What to do after $1 million</span></a>`
                : MIXES.map((x) => {
                      const y = yearsToMillion(start, month, x.rate);
                      return `<a href="${calcLink(start, month, Math.max(10, y), x.params)}"><b>${y >= 100 ? "Not in 100 years" : `${y} ${y === 1 ? "year" : "years"}`}</b>${x.name}<small>${x.note}</small><span>Open in the calculator</span></a>`;
                  }).join("");
        $("#wq").textContent =
            inv >= 1e6
                ? ""
                : `Based on ${usd(start)} now and ${usd(month)} a month.${inv > CALC_MAX ? " The calculator starts from $500,000 at most, so the real time would be shorter." : ""} These are assumptions, not forecasts. Crypto and DeFi can lose most of their value, and you may get a lump sum only once.`;
    };
    const make = () => {
        const c = mk.h * mk.r,
            cheap = c <= mk.p,
            m = mk.l || mk.u || cheap,
            d = c - mk.p;
        $("#kv").textContent = m ? "Make it yourself" : "Pay for it";
        $("#kx").textContent =
            `Your time would cost ${num(c)}, against ${num(mk.p)} to pay someone. ` +
            (cheap
                ? "Making it is no dearer."
                : mk.l && mk.u
                  ? `The extra ${num(d)} buys skill and something others cannot order.`
                  : mk.l
                    ? `The extra ${num(d)} is the price of learning. Do it for that, not to stand out: anyone can buy the same result.`
                    : mk.u
                      ? `The extra ${num(d)} buys a result others cannot order. Check that someone wants the difference.`
                      : `You would spend ${num(d)} more to learn nothing new and end up with the same thing.`);
        document.querySelectorAll("[data-k]").forEach((b) => b.setAttribute("aria-pressed", mk[b.dataset.k] === +b.dataset.v));
    };
    const fillw = () => {
        for (const k of WK) $("#" + WID[k]).value = wn[k];
        for (const k of ["p", "h", "r"]) $("#k" + k).value = mk[k];
        wind();
        make();
    };
    const keepw = () => {
        try {
            localStorage.setItem("rich-windfall", JSON.stringify(wn));
            localStorage.setItem("rich-make", JSON.stringify(mk));
        } catch {}
    };
    $("#v-windfall").addEventListener("input", (e) => {
        const k = WK.find((z) => WID[z] === e.target.id);
        if (!k) return;
        wn[k] = Math.max(0, +e.target.value || 0);
        wn.smp = false;
        keepw();
        wind();
    });
    $("#make").addEventListener("input", (e) => {
        mk[e.target.id[1]] = Math.max(0, +e.target.value || 0);
        keepw();
        make();
    });
    $("#make").addEventListener("click", (e) => {
        const d = e.target.dataset;
        if (!d.k) return;
        mk[d.k] = +d.v;
        keepw();
        make();
    });

    const Q = ["Would I buy it if nobody knew?", "Does it add energy, time or clarity within 12 months?", "Does it create upkeep?"];
    const P = [
        ["Barbell set", [1, 1, 0]],
        ["Status watch", [0, 0, 1]],
        ["Home sauna", [1, 1, 1]],
    ];
    let a = [...P[0][1]];
    $("#pre").innerHTML = P.map((p, i) => `<button id="p${i}" data-p="${i}">${p[0]}</button>`).join("");
    $("#qs").innerHTML = Q.map(
        (q, i) =>
            `<div class="q" role="group" aria-label="${q}"><span>${q}</span><span class="yn"><button id="q${i}y" data-q="${i}" data-v="1">Yes</button><button id="q${i}n" data-q="${i}" data-v="0">No</button></span></div>`,
    ).join("");
    const draw = () => {
        document.querySelectorAll("[data-q]").forEach((b) => b.setAttribute("aria-pressed", a[b.dataset.q] == b.dataset.v));
        document.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", P[b.dataset.p][1].join() == a.join()));
        const why = [!a[0] && "it needs an audience", !a[1] && "it adds no capacity", a[2] && "it creates upkeep"].filter(Boolean);
        $("#out strong").textContent = why.length ? "Entertainment" : "Buy";
        $("#out p").textContent = why.length
            ? "Budget it as fun, not investment: " + why.join(", ") + "."
            : "Wanted without an audience, adds capacity, no upkeep.";
    };
    $(".filter").addEventListener("click", (e) => {
        const d = e.target.dataset;
        if (d.p) a = [...P[d.p][1]];
        else if (d.q) a[d.q] = +d.v;
        else return;
        draw();
    });

    // Portfolio: holdings are [name, amount]. Side: 0 old, 1 both, 2 new, 3 other.
    const SIDE = {},
        THEME = {};
    M.forEach((x) => {
        x[2] &&
            x[2].split("|").forEach((n) => {
                SIDE[n] = 0;
                THEME[n] = x[1];
            });
        x[4].split("|").forEach((n) => {
            SIDE[n] = 2;
            THEME[n] = x[3];
        });
    });
    BOTH.forEach((n) => {
        SIDE[n] = 1;
        THEME[n] = "Sells to both";
    });
    // AI lens: 0 wiped out, 1 becomes an API, 2 survives, 3 goes invisible, 4 not addressed. NAMED appear in the posts; READ are placed here by the post's wording.
    const AIN = [
        ["Wiped out", "Tools, aggregators and utilities. AI does the job directly.", 1.2],
        ["Becomes an API", "Online shops, banks and most business software. AI uses them in the background, with thinner margins.", 18.6],
        ["Survives", "Games, social media, messengers and marketplaces. People come for other people.", 4.3],
        ["Goes invisible", "The operating system. You talk to the AI, not the device.", 17.7],
        ["Not addressed", "Everything the post does not mention.", 58.3],
    ];
    const NAMED = {
        Booking: 0,
        Expedia: 0,
        Adobe: 0,
        Cadence: 0,
        Amazon: 1,
        "JPMorgan Chase": 1,
        Visa: 1,
        Workday: 1,
        Uber: 2,
        Airbnb: 2,
        Meta: 2,
        Apple: 3,
        Alphabet: 3,
        Microsoft: 3,
        Tesla: 4,
        Nvidia: 4,
        Broadcom: 4,
        Exxon: 4,
        Walmart: 4,
    };
    const READ = {
        "Morgan Stanley": 1,
        "Goldman Sachs": 1,
        "Northern Trust": 1,
        Ameriprise: 1,
        "Raymond James": 1,
        "Charles Schwab": 1,
        "American Express": 1,
        Robinhood: 1,
        Coinbase: 1,
        "Interactive Brokers": 1,
        eBay: 2,
    };
    const EXTRA = Object.keys(NAMED).filter((n) => !(n in SIDE));
    EXTRA.forEach((n) => {
        SIDE[n] = 3;
        THEME[n] = "Outside the map";
    });
    const REST = ["Index funds", "Bonds and cash", "Other shares", "Property funds", "Crypto"];
    REST.forEach((n) => {
        SIDE[n] = 3;
        THEME[n] = "Outside the map";
    });
    const SN = ["Old side", "Both", "New side", "Other"],
        SK = ["light-dark(#4f46e5,#818cf8)", "#f59e0b", "#10b981", "light-dark(#9ca3af,#6b7280)"];
    let pf = {
        h: [
            ["Index funds", 40000],
            ["Constellation Brands", 9000],
            ["Marriott", 6000],
            ["Morgan Stanley", 5000],
            ["Costco", 5000],
            ["Apple", 9000],
            ["Garmin", 3000],
        ],
        mv: 30,
        to: "index",
        smp: true,
        d: [100, 30],
    };
    const okp = (x) =>
        x &&
        Array.isArray(x.h) &&
        x.h.every((y) => Array.isArray(y) && y[0] in SIDE && y[1] >= 0) &&
        x.mv >= 0 &&
        x.mv <= 100 &&
        ["index", "new", "half"].includes(x.to) &&
        (!x.d || (x.d.length === 2 && x.d.every((v) => v >= 0 && v <= 100)));
    try {
        const x = JSON.parse(localStorage.getItem("migration-portfolio"));
        if (okp(x)) pf = x;
    } catch {}
    const keep = () => {
        try {
            localStorage.setItem("migration-portfolio", JSON.stringify(pf));
        } catch {}
    };
    const fmt = (n) => Math.round(n).toLocaleString("en-US"),
        pc = (n, d) => (d ? Math.round((n / d) * 100) + "%" : "0%");
    const plan = () => {
        const sum = (s) => pf.h.reduce((x, y) => x + (SIDE[y[0]] === s ? y[1] : 0), 0),
            old = sum(0),
            nw = sum(2),
            out = (old * pf.mv) / 100;
        let ix = pf.to === "index" ? out : pf.to === "half" ? out / 2 : 0,
            nn = out - ix;
        const noNew = nn > 0 && !nw;
        const a = new Map(pf.h.map((y) => [y[0], y[1]]));
        pf.h.forEach(([n, v]) => {
            if (SIDE[n] === 0) a.set(n, v * (1 - pf.mv / 100));
            else if (SIDE[n] === 2 && nw) a.set(n, v + (nn * v) / nw);
        });
        if (ix) a.set("Index funds", (a.get("Index funds") || 0) + ix);
        if (noNew) a.set("", nn);
        return { a, noNew, old, tot: pf.h.reduce((x, y) => x + y[1], 0) };
    };
    const aiMix = (es) => {
        const b = [0, 0, 0, 0, 0];
        let tot = 0;
        es.forEach(([n, v]) => {
            tot += v;
            if (n === "Index funds") AIN.forEach((x, i) => (b[i] += (v * x[2]) / 100.1));
            else b[NAMED[n] ?? READ[n] ?? 4] += v;
        });
        return b.map((x) => (tot ? (x / tot) * 100 : 0));
    };
    const ai = (p) => {
        const now = aiMix(pf.h),
            aft = aiMix([...p.a]),
            d = pf.d || [100, 30],
            f1 = (x) => (x && x < 10 ? x.toFixed(1) : Math.round(x)) + "%";
        $("#bks").innerHTML = AIN.map((x, i) => {
            const own = pf.h
                .filter(([n, v]) => v && !REST.includes(n) && (NAMED[n] ?? READ[n] ?? 4) === i)
                .map(([n]) => n + (n in READ ? "*" : ""));
            return `<div class="bk"><div><h3>${x[0]}</h3><p>${x[1]}</p>${own.length ? `<p class="own">You own: ${own.join(", ")}</p>` : ""}</div><div>${[
                ["S&amp;P 500", x[2], "light-dark(#9ca3af,#6b7280)"],
                ["You, now", now[i], "light-dark(#4f46e5,#818cf8)"],
                ["You, after", aft[i], "#10b981"],
            ]
                .map((y) => `<div class="br"><span>${y[0]}</span><i style="--f:${y[1]}%;--k:${y[2]}"></i><b>${f1(y[1])}</b></div>`)
                .join("")}</div></div>`;
        }).join("");
        d.forEach((v, i) => {
            $("#d" + i).value = v;
            $("#d" + i + "l").textContent = v + "%";
        });
        const L = (m) => (m[0] * d[0] + m[1] * d[1]) / 100;
        $("#loss").innerHTML = [
            ["Now", now],
            ["After your move", aft],
        ]
            .map((y) => `<p><b>${L(y[1]) ? "−" : ""}${f1(L(y[1]))}</b>${y[0]}</p>`)
            .join("") + (p.noNew ? "<p style=\"grid-column:1/-1\">The money you move is counted as flat until you add a new-side company.</p>" : "");
    };
    const calc = () => {
        const p = plan();
        ai(p);
        $("#smp2").hidden = !pf.smp;
        if (done()) result();
        gapline();
        const was = new Map(pf.h),
            sd = [0, 1, 2, 3].map((s) => pf.h.reduce((x, y) => x + (SIDE[y[0]] === s ? y[1] : 0), 0));
        $("#mix").innerHTML = sd.map((v, i) => `<i style="--f:${p.tot ? (v / p.tot) * 100 : 0}%;--k:${SK[i]}"></i>`).join("");
        $("#lab").innerHTML = sd.map((v, i) => `<span style="--k:${SK[i]}"><b>${pc(v, p.tot)}</b>${SN[i]}</span>`).join("");
        $("#mvl").textContent = pf.mv + "%";
        $("#mv").value = pf.mv;
        $("#to").value = pf.to;
        $("#smp").hidden = !pf.smp;
        const ch = [...p.a].map(([n, v]) => [n, was.get(n) || 0, v]).filter((x) => Math.abs(x[2] - x[1]) >= 0.5);
        $("#chg").innerHTML = ch.length
            ? ch
                  .map(
                      ([n, b, v]) =>
                          `<div><span>${n || "New-side companies you choose"}<small>${fmt(b)} → ${fmt(v)}</small></span><b class="${v > b ? "up" : "dn"}">${v > b ? "Buy +" : "Sell −"}${fmt(Math.abs(v - b))}</b></div>`,
                  )
                  .join("")
            : `<div><span>${!p.tot ? "Add a holding to start." : !p.old ? "You own nothing on the old side, so there is nothing to move." : "No changes at 0%."}</span></div>`;
        const notes = [];
        const co = [...p.a].reduce((x, [n, v]) => x + (REST.includes(n) ? 0 : v), 0);
        if (p.tot && co / p.tot > 0.005)
            notes.push(
                `Single companies are ${pc(co, p.tot)} of the portfolio after the move. This site's <a href="https://github.com/sliday/100K-1M-in-10Y/blob/main/chapters/stocks.md" target="_blank" rel="noopener noreferrer" style="color:var(--go)">guide</a> favours index funds and keeps single shares to 5% to 10%.`,
            );
        if (p.noNew) notes.push("You own no new-side companies yet. Add one above to see how the money splits.");
        const big = [...p.a].filter(([n, v]) => n && SIDE[n] !== 3 && p.tot && v / p.tot > 0.1);
        if (big.length)
            notes.push(
                `${big.map(([n, v]) => `${n} (${pc(v, p.tot)})`).join(", ")}: above 10% of the portfolio after the move. A common rule of thumb treats that as concentrated.`,
            );
        const thin = [...p.a].filter(([n]) => SIDE[n] === 2 && !MAIN.has(n)).map((x) => x[0]);
        if (thin.length)
            notes.push(
                `${thin.join(", ")}: only a smaller line of the business serves the new rich. The share price mostly follows the rest.`,
            );
        if (p.a.get("Index funds"))
            notes.push("Broad US index funds already hold many of these companies on both sides. That overlap is not counted here.");
        $("#chk").innerHTML = notes.map((x) => `<li>${x}</li>`).join("");
    };
    const rows = () => {
        $("#holds").innerHTML = pf.h
            .map(
                ([n, v], i) =>
                    `<div class="hold"><label for="h${i}">${n}<small>${SN[SIDE[n]]}${SIDE[n] === 3 || SIDE[n] === 1 ? "" : " · " + THEME[n]}</small></label><input id="h${i}" data-h="${i}" type="number" inputmode="decimal" min="0" value="${v || ""}" placeholder="Amount"><button data-x="${i}" aria-label="Remove ${n}">✕</button></div>`,
            )
            .join("");
        const have = new Set(pf.h.map((y) => y[0])),
            op = (a) =>
                a
                    .filter((n) => !have.has(n))
                    .map((n) => `<option>${n}</option>`)
                    .join("");
        $("#pick").innerHTML =
            '<option value="">Choose a holding</option>' +
            `<optgroup label="Funds and other">${op(REST)}</optgroup>` +
            M.map((x) => (x[2] ? `<optgroup label="Old: ${x[1]}">${op(x[2].split("|"))}</optgroup>` : "")).join("") +
            M.map((x) => `<optgroup label="New: ${x[3]}">${op(x[4].split("|"))}</optgroup>`).join("") +
            `<optgroup label="Sells to both">${op(BOTH)}</optgroup><optgroup label="Tech and others from the AI post">${op(EXTRA)}</optgroup>`;
        calc();
    };
    $("#ai").addEventListener("input", (e) => {
        const k = e.target.id;
        if (k !== "d0" && k !== "d1") return;
        pf.d = [...(pf.d || [100, 30])];
        pf.d[+k[1]] = +e.target.value;
        keep();
        ai(plan());
    });
    $("#portfolio").addEventListener("input", (e) => {
        const el = e.target;
        if (el.dataset.h) {
            pf.h[el.dataset.h][1] = Math.max(0, +el.value || 0);
            pf.smp = false;
        } else if (el.id === "mv") pf.mv = +el.value;
        else if (el.id === "to") pf.to = el.value;
        else return;
        keep();
        calc();
    });
    $("#portfolio").addEventListener("click", (e) => {
        const el = e.target;
        if (el.dataset.x) {
            pf.h.splice(+el.dataset.x, 1);
            pf.smp = false;
        } else if (el.id === "clr") {
            pf.h = [];
            pf.smp = false;
        } else if (el.id === "addh") {
            const n = $("#pick").value;
            if (!n) return;
            pf.h.push([n, 0]);
            pf.smp = false;
            keep();
            rows();
            $("#h" + (pf.h.length - 1)).focus();
            return;
        } else return;
        keep();
        rows();
    });

    fillw();
    rows();
    draw();
    route();
})();

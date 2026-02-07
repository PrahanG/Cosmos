export interface Event {
    id: string;
    year: string;
    title: string;
    description: string;
    fullDescription?: string;
    icon: string;
    model?: string;
    subEvents?: Event[];
    sketchfabEmbedUrl?: string;
}

export const events: Event[] = [
    {
        id: 'abyss-talk-show',
        year: 'DAY 1',
        title: 'THE ABYSS: TALK SHOW',
        description: 'Ice-breaking, engagement, and creative inspiration. A stand-up comedy and talk show event at Pharmacy Hall.',
        fullDescription: 'Join us for an evening of laughter and inspiration at The Abyss Talk Show. Featuring renowned stand-up comedians and industry thought leaders, this event is designed to break the ice and spark creativity before the hackathon begins.',
        icon: '🎤',
        model: 'abyss',
    },
    {
        id: 'hawkins-lab-workshop',
        year: 'DAY 1 & 2',
        title: 'HAWKINS LAB: AI/ML WORKSHOP',
        description: 'Skill-building and exposure to emerging technologies at the AI/ML Seminar Hall.',
        fullDescription: 'Enter Hawkins Lab for an intensive workshop on Artificial Intelligence and Machine Learning. Learn from experts about the latest models, neural networks, and how to apply them in real-world scenarios.',
        icon: '🤖',
        model: 'hawkins',
    },
    {
        id: 'the-upside-down',
        year: 'MAIN EVENT',
        title: 'THE UPSIDE DOWN',
        description: 'The Hackathon. 5 Rounds of coding, debugging, and creativity.',
        fullDescription: 'Welcome to the Upside Down. This is the main hackathon event consisting of 5 grueling rounds. Only the strongest code survives.',
        icon: '🌌',
        model: 'castle_byers',
        subEvents: [
            {
                id: 'round-1-missing-algorithm',
                year: 'ROUND 1',
                title: 'THE MISSING ALGORITHM',
                description: 'Solve incomplete, missing, or broken algorithmic logic.',
                fullDescription: 'The code is corrupted. Logic is missing. In this round, you must debug and restore broken algorithms to clear the path forward. Expect puzzle-style coding questions inspired by the glitches of the Upside Down.',
                icon: '🧩',
            },
            {
                id: 'round-2-will-spying',
                year: 'ROUND 2',
                title: 'WILL SPYING',
                description: 'Imposter Detection via Firebase.',
                fullDescription: 'There is a spy among us. Using Firebase and cyber-forensics, you must analyze logs, track data footprints, and identify the imposter before they sabotage the mission.',
                icon: '🕵️',
                model: 'castle_byers',
            },
            {
                id: 'round-3-designathon',
                year: 'ROUND 3',
                title: 'DESIGNATHON',
                description: 'Website Design Challenge using GenAI.',
                fullDescription: 'Unleash your creativity in the Designathon. Use Generative AI tools to create stunning, themed website designs that capture the essence of the Mindscape.',
                icon: '🎨',
            },
            {
                id: 'round-4-github-game',
                year: 'ROUND 4',
                title: 'GITHUB GAME',
                description: 'Repository exploration and issue solving.',
                fullDescription: 'Navigate the complex repositories of Hawkins Lab. Solve issues, merge pull requests, and demonstrate your mastery of version control in this GitHub-themed challenge.',
                icon: '🐙',
            },
            {
                id: 'finale-closing-gate',
                year: 'FINALE',
                title: 'THE CLOSING GATE',
                description: 'Final score calculation and awards.',
                fullDescription: 'The portal closes. Winners are crowned. Join us for the grand finale as we tally scores, present awards, and celebrate the survivors of Cosmos 2026.',
                icon: '🏆',
                model: 'vecna',
            },
        ]
    },
];

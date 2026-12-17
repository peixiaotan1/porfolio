import profile_img from './profile-img.png';

export const assets = { profile_img };

export const profileIntro = [
    'Undergraduate studies in computer science.',
    "I've taken courses in programming and operating systems."
];

export const aboutMe = 'Interest in computers and programming, and enjoy working on projects. Still in the process of learning, love to find an opportunity to join a team where I can learn and grow alongside others.';

export const workData = [
    {
        title: 'Tan Handy Memphis',
        summary: [
            'Built a bilingual website for a home renovation contractor.',
            'Customers can send inquiries with photos, and the contractor can review them.'
        ],
        links: [
            { label: 'Project website', href: 'https://tanhandymemphis.com' }
        ]
    },
    {
        title: 'GitHub Issue Investigator',
        summary: [
            'Built a tool to help investigate GitHub issues.',
            'It reads issues, comments, and code, then links to the sources behind its findings.'
        ],
        links: [
            { label: 'Open the tool', href: 'https://w4p7hynbmrtpu7ruag466nfyei0qqliv.lambda-url.ap-northeast-1.on.aws/' }
        ]
    },
    {
        title: 'Jgraph Maze Generator',
        summary: [
            {
                text: "Wrote a C++ program that generates random mazes and draws them with Dr. Plank's",
                link: { label: 'Jgraph', href: 'https://web.eecs.utk.edu/~jplank/plank/jgraph/jgraph.html' }
            },
            'You can add -solution to see the shortest path in red.'
        ],
        links: [
            { label: 'Source code', href: 'https://github.com/peixiaotan1/Jgraph_Maze_Generator' }
        ]
    },
    {
        title: 'Cross-Platform Medical Image Viewer',
        summary: [
            'Built a desktop app for viewing DICOM medical images.',
            'It can turn a stack of image slices into a 3D model.'
        ],
        links: [
            { label: 'Source code', href: 'https://github.com/peixiaotan1/MedicalImageViewer' }
        ]
    },
]

export const paperData = [
    {
        title: 'Thinking While Driving: A Concurrent Framework for Real-Time, LLM-Based Adaptive Routing',
        description: 'A paper about letting simulated agents keep moving while the LLM is still thinking about routes.',
        links: [
            { href: 'https://arxiv.org/abs/2512.10610' }
        ]
    }
]

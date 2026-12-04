import profile_img from './profile-img.png';

export const assets = { profile_img };

export const profileIntro = [
    'Undergraduate studies in computer science.',
    "I've taken courses in programming and operating systems."
];

export const aboutMe = 'Interest in computers and programming, and enjoy working on small projects. Still in the process of learning, I am eager to find an opportunity to join a team where I can learn and grow alongside others.';

export const workData = [
    {
        title: 'Tan Handy Memphis',
        description: 'A bilingual (EN/中文) lead platform I built and shipped on my own for a home-renovation contractor. It is in production: marketing pages, a server-validated submission pipeline, and an admin console.',
        tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Cloudflare R2'],
        highlights: [
            'Notifications go out through a transactional outbox, so they commit with the lead and drain asynchronously; workers claim rows with an atomic SKIP LOCKED grab, plus capped retries and stale-claim recovery.',
            'Job photos are processed in the browser first (HEIC transcoding, EXIF orientation baked into the pixels, metadata stripped so home GPS never leaves the device), then uploaded straight to a private R2 bucket with a presigned PUT.'
        ],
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
        description: 'An issue-investigation tool built on read-only Octokit queries, where every claim links back to the source it came from.',
        tech: ['TypeScript', 'Next.js', 'AWS Lambda', 'Terraform', 'Zod', 'Octokit', 'Docker'],
        highlights: [
            'Streamed LLM output is validated against a Zod report schema, so malformed chunks get dropped before render and permission or rate-limit failures come back as typed results.',
            'It runs on Lambda containers behind a response-streaming Function URL to keep SSE intact, provisioned as 12 Terraform resources and shipped through keyless GitHub Actions OIDC.'
        ],
        summary: [
            'Built a tool to help investigate GitHub issues.',
            'It reads issues, comments, and code, then links to the sources behind its findings.'
        ],
        links: [
            { label: 'Open the tool', href: 'https://w4p7hynbmrtpu7ruag466nfyei0qqliv.lambda-url.ap-northeast-1.on.aws/' }
        ]
    },
    {
        title: 'Unix Shell Implementation',
        description: 'A little POSIX shell in C. Mostly an excuse to get closer to fork(), exec(), pipes, and signals.',
        tech: ['C', 'POSIX APIs', 'Linux'],
        highlights: [
            'Process control with fork/exec/wait, plus background job control.',
            'Multi-stage pipelines with explicit file-descriptor wiring, I/O redirection, and signal handling.'
        ],
        summary: [
            'Wrote a small Unix shell in C to learn how processes work.',
            'It can run commands in the background and supports pipes and redirection.'
        ],
        links: []
    },
    {
        title: 'Cross-Platform Medical Image Viewer',
        description: 'A desktop viewer for poking at DICOM files and turning slices into a 3D surface. Ships for Windows, macOS, and Linux.',
        tech: ['C++', 'Qt6', 'OpenGL', 'DCMTK', 'CMake'],
        highlights: [
            'A DCMTK parsing pipeline handles the medical imaging formats, including the compressed ones.',
            'The fun part is the marching-cubes path from image slices to a mesh rendered through OpenGL.'
        ],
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

export const engineeringFocus = [
    {
        title: 'Production web platforms',
        description: 'Next.js and TypeScript apps with server-side validation, bilingual content, admin tooling, and the boring parts that keep them running.'
    },
    {
        title: 'Backend reliability & data',
        description: 'PostgreSQL schema design, transactions, transactional outboxes, concurrent job claims, retries, and recovery paths.'
    },
    {
        title: 'Cloud infrastructure',
        description: 'AWS Lambda containers, Terraform-provisioned environments, keyless GitHub Actions OIDC deploys, and object storage with presigned uploads.'
    },
    {
        title: 'C/C++ systems programming',
        description: 'Process control, POSIX APIs, concurrency and async I/O, desktop rendering, and cross-platform build pipelines.'
    }
];

export const skillGroups = [
    { title: 'Languages', items: ['Python', 'C++', 'C', 'TypeScript', 'JavaScript', 'SQL'] },
    { title: 'Backend & Data', items: ['Flask', 'Node.js', 'Next.js', 'React', 'PostgreSQL', 'MySQL', 'Redis', 'REST APIs', 'Schema Design', 'Transactions'] },
    { title: 'Cloud & Infrastructure', items: ['AWS Lambda', 'Docker', 'Terraform', 'GitHub Actions', 'Cloudflare R2', 'Vercel'] },
    { title: 'Systems & Tools', items: ['Linux/POSIX', 'Concurrency', 'Async I/O', 'Git', 'CMake', 'Qt6', 'OpenGL'] }
];

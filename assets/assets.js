import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark
};

export const workData = [
    {
        title: 'Tan Handy Memphis',
        description: 'A bilingual (EN/中文) lead platform I built and shipped on my own for a home-renovation contractor. It is in production: marketing pages, a server-validated submission pipeline, and an admin console.',
        tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Cloudflare R2'],
        highlights: [
            'Notifications go out through a transactional outbox, so they commit with the lead and drain asynchronously; workers claim rows with an atomic SKIP LOCKED grab, plus capped retries and stale-claim recovery.',
            'Job photos are processed in the browser first (HEIC transcoding, EXIF orientation baked into the pixels, metadata stripped so home GPS never leaves the device), then uploaded straight to a private R2 bucket with a presigned PUT.'
        ],
        links: [
            { href: 'https://tanhandymemphis.com' }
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
        links: [
            { href: 'https://w4p7hynbmrtpu7ruag466nfyei0qqliv.lambda-url.ap-northeast-1.on.aws/' }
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
        links: [
            { href: 'https://github.com/peixiaotan1/MedicalImageViewer' }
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

export const toolsData = [
    assets.vscode, assets.firebase, assets.mongodb, assets.figma, assets.git
];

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
        title: 'GitHub Issue Investigator',
        description: 'A small web app that lets an LLM read a GitHub issue and gather repo context without writing anything.',
        tech: ['Next.js', 'TypeScript', 'React', 'AI SDK', 'OpenAI', 'NextAuth', 'Octokit', 'Zod', 'Docker', 'Render'],
        highlights: [
            'The interesting bit is the tool layer: issue reads, comments, file reads, repo metadata, and code search.',
            'I also added boring checks around schema shape and source links so the output is easier to trust.'
        ],
        links: [
            { href: 'https://issue-investigator-dev.onrender.com/' }
        ]
    },
    {
        title: 'Unix Shell Implementation',
        description: 'A little Unix shell. Mostly an excuse to get closer to fork(), exec(), pipes, and signals.',
        tech: ['C', 'Linux', 'POSIX APIs'],
        highlights: [
            'It runs foreground and background jobs with fork(), exec(), and wait().',
            'It also handles pipelines, redirection, and basic signal behavior.'
        ],
        links: []
    },
    {
        title: 'Real-Time Multi-Room Chat Application',
        description: 'A class project chat app with a C++ backend, rooms, sockets, and a real database.',
        tech: ['C++', 'React', 'PostgreSQL', 'Docker', 'Boost.Asio', 'WebSocket'],
        highlights: [
            'Boost.Asio handles the socket side; PostgreSQL stores the messages and account data.',
            'The React frontend is plain, but it is enough to test the realtime room behavior.'
        ],
        links: [
            { href: 'https://github.com/peixiaotan1/CS302_Final_Project' }
        ]
    },
    {
        title: 'Cross-Platform Medical Image Viewer',
        description: 'A desktop viewer for poking at DICOM files and turning slices into a 3D surface.',
        tech: ['C++', 'Qt6', 'OpenGL', 'DCMTK', 'CMake'],
        highlights: [
            'DCMTK handles the medical image files; Qt6 and OpenGL handle the viewer side.',
            'The fun part is the marching-cubes path from image slices to a renderable mesh.'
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
        title: 'AI tooling & agent workflows',
        description: 'Tool calling, structured output validation, evals, and evidence-backed developer workflows.'
    },
    {
        title: 'Full-stack systems',
        description: 'React and Next.js interfaces connected to backend APIs, auth, streaming routes, and deployment checks.'
    },
    {
        title: 'C/C++ systems programming',
        description: 'Process control, POSIX APIs, async networking, desktop rendering, and cross-platform build pipelines.'
    },
    {
        title: 'Async/runtime reliability',
        description: 'Non-blocking orchestration, real-time synchronization, deterministic checks, and production health paths.'
    }
];

export const skillGroups = [
    { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C', 'C++', 'C#', 'SQL'] },
    { title: 'AI & Developer Tools', items: ['AI SDK', 'OpenAI-compatible APIs', 'Tool Calling', 'Prompt Design', 'Structured Output Validation', 'Evals', 'Octokit', 'Zod'] },
    { title: 'Web/API', items: ['React', 'Next.js', 'Node.js', 'Flask', 'REST APIs', 'OAuth', 'NextAuth'] },
    { title: 'Systems', items: ['Linux', 'POSIX APIs', 'Boost.Asio', 'Qt6', 'OpenGL', 'DCMTK', 'CMake'] },
    { title: 'Infrastructure/Data', items: ['Docker', 'Render', 'GitHub Actions', 'PostgreSQL', 'MySQL', 'Microsoft Azure'] }
];

export const toolsData = [
    assets.vscode, assets.firebase, assets.mongodb, assets.figma, assets.git
];

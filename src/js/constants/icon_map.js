// 1. Helper functions to keep the code clean and DRY
const img = (src) => ({ type: 'img', src });
const ion = (cls) => ({ type: 'ion', class: cls });

// Pinned to v2.17.0 — @latest (v2.18.0) exceeds jsDelivr's 50 MB package limit and returns 403 for uncached icons
const DEVICON = 'https://cdn.jsdelivr.net/npm/devicon@2.17.0/icons';
const devicon = (path) => img(`${DEVICON}/${path}`);

// 2. Define each used icon exactly once
// Programming Languages
const _js = devicon('javascript/javascript-original.svg');
const _ts = devicon('typescript/typescript-original.svg');
const _go = devicon('go/go-original-wordmark.svg');
const _python = devicon('python/python-original.svg');
const _rust = devicon('rust/rust-line.svg');
const _cpp = img('https://cdn.simpleicons.org/cplusplus');
const _c = devicon('c/c-original.svg');
const _java = devicon('java/java-original-wordmark.svg');
const _php = devicon('php/php-original.svg');
const _ruby = devicon('ruby/ruby-original.svg');

// Web & Markup
const _html = devicon('html5/html5-original-wordmark.svg');
const _css = devicon('css3/css3-original-wordmark.svg');

// Frameworks & Libraries
const _react = devicon('react/react-original-wordmark.svg');
const _next = devicon('nextjs/nextjs-original.svg');
const _nodejs = devicon('nodejs/nodejs-original.svg');
const _tailwind = devicon('tailwindcss/tailwindcss-original.svg');
const _graphql = devicon('graphql/graphql-plain.svg');
const _apollo = devicon('apollographql/apollographql-original.svg');
const _vite = devicon('vitejs/vitejs-original.svg');
const _laravel = devicon('laravel/laravel-original.svg');
const _bootstrap = devicon('bootstrap/bootstrap-original.svg');

// Databases
const _sqlite = devicon('sqlite/sqlite-original.svg');
const _mongodb = devicon('mongodb/mongodb-original.svg');
const _postgresql = devicon('postgresql/postgresql-original.svg');
const _mysql = devicon('mysql/mysql-original.svg');

// Testing & Quality
const _jest = devicon('jest/jest-plain.svg');
const _playwright = devicon('playwright/playwright-original.svg');

// Networking, Web & Protocols
const _rest = img('https://cdn-icons-png.flaticon.com/512/9784/9784550.png');
const _websocket = img('https://www.svgrepo.com/show/354553/websocket.svg');
const _http = ion('globe-outline');
const _json = devicon('json/json-original.svg');
const _tcpip = img('https://www.svgrepo.com/show/435305/dns.svg');
const _oauth = devicon('oauth/oauth-original.svg');
const _jwt = img('https://cdn-icons-png.flaticon.com/128/8654/8654207.png');

// Software, DevOps & Tools
const _git = devicon('git/git-original.svg');
const _github = devicon('github/github-original.svg');
const _vscode = devicon('vscode/vscode-original.svg');
const _docker = devicon('docker/docker-original.svg');
const _kubernetes = devicon('kubernetes/kubernetes-original.svg');
const _terraform = devicon('terraform/terraform-original.svg');
const _aws = devicon('amazonwebservices/amazonwebservices-plain-wordmark.svg');
const _gcp = devicon('googlecloud/googlecloud-original.svg');
const _unix = ion('terminal-outline');
const _bash = devicon('bash/bash-original.svg');
const _ssh = devicon('ssh/ssh-original.svg');
const _shield = ion('shield-checkmark-outline');
const _scan = ion('scan-outline');
const _postman = devicon('postman/postman-original.svg');
const _mermaid = img('https://mermaid.live/favicon.svg');
const _markdown = devicon('markdown/markdown-original.svg');
const _xcode = devicon('xcode/xcode-original.svg');
const _androidstudio = devicon('androidstudio/androidstudio-original.svg');
const _framer = devicon('framermotion/framermotion-original.svg');

// OS & Environments
const _linux = devicon('linux/linux-original.svg');
const _debian = devicon('debian/debian-original.svg');
const _qemu = img('https://cdn.simpleicons.org/qemu');
const _macos = devicon('apple/apple-original.svg');
const _windows = devicon('windows8/windows8-original.svg');
const _android = devicon('android/android-original.svg');
const _raspberrypi = devicon('raspberrypi/raspberrypi-original.svg');

// Computer Science
const _layers = ion('layers');

// Engineering CAD, Simulation & Hardware
const _autocad = img('https://cdn.simpleicons.org/autocad');
const _matlab = devicon('matlab/matlab-original.svg');
const _everycircuit = img('https://everycircuit.com/website/drawable-ldpi/symbol_spin.png');
const _arduino = devicon('arduino/arduino-original.svg');

// 3. The Map: Only keys used by skills.json, skills_ar.json, projects.json, and projects_ar.json
export const iconMap = {
  // Programming Languages
  'javascript': _js,
  'javascript es6': _js,
  'typescript': _ts,
  'go': _go,
  'golang': _go,
  'python': _python,
  'rust': _rust,
  'cplusplus': _cpp,
  'cpp': _cpp,
  'c': _c,
  'java': _java,
  'php': _php,
  'ruby': _ruby,

  // Web & Markup
  'html5': _html,
  'css3': _css,

  // Frameworks & Libraries
  'react': _react,
  'nextjs': _next,
  'nodejs': _nodejs,
  'tailwind css': _tailwind,
  'graphql': _graphql,
  'apollo client': _apollo,
  'vite': _vite,
  'laravel': _laravel,
  'bootstrap': _bootstrap,

  // Databases
  'sqlite': _sqlite,
  'mongodb': _mongodb,
  'postgresql': _postgresql,
  'mysql': _mysql,

  // Testing & Quality
  'jest': _jest,
  'playwright': _playwright,

  // Networking, Web & Protocols
  'rest apis': _rest,
  'websockets': _websocket,
  'websocket': _websocket,
  'http': _http,
  'json': _json,
  'tcp ip': _tcpip,
  'networking': _tcpip,
  'oauth2': _oauth,
  'jwt': _jwt,

  // Software, DevOps & Tools
  'git': _git,
  'github': _github,
  'vs code': _vscode,
  'docker': _docker,
  'kubernetes': _kubernetes,
  'terraform': _terraform,
  'aws': _aws,
  'gcp': _gcp,
  'unix': _unix,
  'bash': _bash,
  'ssh': _ssh,
  'ufw': _shield,
  'nmap': _scan,
  'postman': _postman,
  'mermaid': _mermaid,
  'markdown': _markdown,
  'xcode': _xcode,
  'android studio': _androidstudio,
  'framer motion': _framer,

  // OS & Environments
  'linux': _linux,
  'debian': _debian,
  'qemu': _qemu,
  'macos': _macos,
  'windows': _windows,
  'android': _android,
  'raspberry pi': _raspberrypi,

  // Computer Science
  'virtual dom': _layers,

  // Engineering CAD, Simulation & Hardware
  'autocad': _autocad,
  'matlab': _matlab,
  'everycircuit': _everycircuit,
  'arduino': _arduino,
};

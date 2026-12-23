import type { Project } from './types';

const project: Project = {
  slug: 'safepasta',
  title: 'SafePasta',
  domain: 'Privacy tools',
  line: 'Hides your secrets before you paste into an AI, then puts them back in the answer.',
  art: 'A config file on a tall card. Black bars cover three of its secrets, and a fourth bar is on its way to the last one. Two heaps of spaghetti sit in front.',
  stack: ['JavaScript', 'Node.js', 'PowerShell', 'Windows OCR', 'VS Code API'],
  repo: 'https://github.com/Rabah-boucenna/safepasta',
  live: 'https://rabah-boucenna.github.io/safepasta/',
  links: [{ label: 'VS Code extension', href: 'https://marketplace.visualstudio.com/items?itemName=rabah-boucenna.safepasta' }],
  shots: [
    { src: 'safepasta-before', width: 900, height: 430, alt: 'A terminal screenshot showing a made-up API key, email address and password.' },
    { src: 'safepasta-after', width: 900, height: 430, alt: 'The same screenshot after SafePasta: solid black bars cover the key, the address and the password.' },
  ],
  facts: [
    { value: '71/71', label: 'secrets hidden in my text benchmark' },
    { value: '25+', label: 'services whose keys it recognises' },
    { value: '0', label: 'network requests and dependencies' },
  ],
  sections: [
    {
      heading: 'The problem',
      body: [
        'People paste errors, emails and config files into AI chats all day, and passwords go along with them. SafePasta works on the clipboard, so it fits any AI. One key press turns each secret into a placeholder such as [PASSWORD_1], and another puts the real values back in the answer.',
        'The same value always gets the same placeholder, so the AI can still follow what is going on.',
      ],
    },
    {
      heading: 'Screenshots too',
      body: [
        'On Windows it also reads the text in a screenshot and paints solid bars over what it finds. Not blur, which can sometimes be undone. If it can’t read something that looks like text, it covers that as well.',
      ],
    },
    {
      heading: 'One engine, four ways in',
      body: [
        'The same engine runs in a Windows tray app, a VS Code extension, a command line tool and a web page that works offline. It is plain JavaScript with nothing else to install.',
        'The apps and the web page only keep the real values in memory. The command line has to remember them between runs, so it encrypts them with AES-256-GCM and leaves the key to the operating system where it can.',
      ],
    },
    {
      heading: 'What it can’t do',
      body: [
        'It misses things, such as names, street addresses, or a secret with no clue around it. The benchmark samples are my own and I tuned the rules on them, so real text will be harder. On screenshots it hid 277 of 284 secrets, and in the other 7 only a public prefix stayed visible.',
        'It is open source, and the rule for Algerian ID numbers came from its first outside contributor.',
      ],
    },
  ],
};

export default project;

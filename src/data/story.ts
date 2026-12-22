export interface Half { word: string; title: string; lines: string[][] }

/** The two columns that scroll past the portrait. Keep lines under about 42 characters. */
export const story: readonly [Half, Half] = [
  {
    word: 'Build',
    title: 'What I build',
    lines: [
      ['Give me a PyTorch model.', 'I’ll trace it, rewrite its graph', 'and hand you back one binary file.'],
      ['Seven passes. Sixteen operators.', 'One allocation for every activation.', 'Turn all the optimizations off', 'and the answer doesn’t change.', 'That’s how I know it’s right.'],
      ['One hundred thousand complaints.', 'Six groups hiding inside them.'],
      ['Ten months of the dinar, held back.', 'All ten landed inside the interval.'],
      ['Clinical notes too long to read,', 'so I kept the start and the end.'],
      ['Billboards you can book.', 'A quiz for people who live football.', 'An app that finds help for your home.'],
      ['Three leaderboards at Odyssea.', 'First on all three.'],
    ],
  },
  {
    word: 'Break',
    title: 'What I break',
    lines: [
      ['Give me a quarter of your private key.', 'I’ll find the rest.'],
      ['Coppersmith’s method, in pure Python.', 'Exact fractions, so rounding', 'can never spoil the attack.'],
      ['Thirty-six leaked bits: nothing.', 'Forty: every single time.'],
      ['On the scoreboard I’m swordv3.', 'CipherQuest 2026, first place.', '1940 points.'],
      ['I sit on the other side too.', 'I wrote security challenges', 'for Hack & Train,', 'and mentored there.'],
      ['At SecAI I lead security', 'and run workshops for students.'],
      ['I like knowing what happens', 'under the library call.'],
    ],
  },
];

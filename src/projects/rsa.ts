import type { Project } from './types';

const project: Project = {
  slug: 'rsa-partial-key-exposure',
  title: 'RSA partial key exposure',
  domain: 'Cryptanalysis',
  line: 'Recovers a full RSA private key from a leaked fraction of its bits.',
  art: 'A lattice of steel spheres. One long red arrow and one short one leave the same point.',
  figure: 'Attack success rate against leaked bits: zero below the threshold, then every attempt succeeds from 40 bits.',
  stack: ['Python', 'Lattice reduction', 'Number theory', 'Jupyter'],
  repo: 'https://github.com/Rabah-boucenna/rsa-partial-key-exposure',
  facts: [
    { value: 'n/4', label: 'leaked low bits are enough' },
    { value: '96', label: 'bits leaked in the 255-bit demo' },
    { value: '11 s', label: 'to factor that modulus' },
  ],
  sections: [
    {
      heading: 'The attack',
      body: [
        'RSA keys can leak in pieces, through memory dumps, cold boot attacks or timing. Boneh, Durfee and Frankel showed that when the public exponent is small, a quarter of the private key is enough to recover all of it.',
        'I implemented the attack in pure Python, for leaks at either end of the key. It lifts the leaked bits into the low half of a prime, then finds the missing half as a small root of a polynomial using Coppersmith’s method.',
      ],
    },
    {
      heading: 'The lattice step',
      body: [
        'The LLL reduction is my own and runs on exact fractions instead of floating point. It is slower, but rounding can never break an attack that should have worked.',
      ],
    },
    {
      heading: 'What the experiment shows',
      body: [
        'On 128-bit keys the theory puts the threshold at 32 bits. Up to 36 leaked bits the attack failed four times out of four. At 40 bits it worked every time. The notebook ends with an intercepted message decrypted using the recovered key.',
      ],
    },
  ],
};

export default project;

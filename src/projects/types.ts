export interface Fact { value: string; label: string }
/** `tall` is a phone screen. */
export interface Shot { src: string; width: number; height: number; alt: string; tall?: boolean }
export interface Section { heading: string; body: string[] }

export interface Project {
  slug: string;
  title: string;
  domain: string;
  /** One line under the title. */
  line: string;
  /** Describes the picture for screen readers. Files are public/work/<slug>-{480,960,1600}.webp. */
  art: string;
  /** Caption of the chart in src/art/, if there is one. */
  figure?: string;
  /** Screens from the real app, in public/work/shots/. */
  shots?: Shot[];
  stack: string[];
  repo?: string;
  live?: string;
  /** Other places to get it, such as a store page. */
  links?: { label: string; href: string }[];
  facts: Fact[];
  sections: Section[];
}

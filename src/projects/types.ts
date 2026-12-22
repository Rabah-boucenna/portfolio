export interface Fact { value: string; label: string }
export interface Section { heading: string; body: string[] }

export interface Project {
  slug: string;
  title: string;
  domain: string;
  /** One line under the title. */
  line: string;
  /** Describes the artwork for screen readers. */
  art: string;
  stack: string[];
  repo?: string;
  live?: string;
  facts: Fact[];
  sections: Section[];
}

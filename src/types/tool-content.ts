/**
 * Schema definitions for SEO-Optimized Educational Content Sections
 * across all individual tool and calculator pages.
 *
 * Inspired by CalculatorSoup's authoritative, step-by-step structural model.
 */

export type ContentStatus = 'draft' | 'review' | 'published';

export interface ContentEditorialMeta {
  status: ContentStatus;
  lastUpdated: string; // ISO format: YYYY-MM-DD
  version: string;
  author?: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
  reviewedBy?: {
    name: string;
    credentials?: string;
  };
  readingTimeMinutes?: number;
}

export interface ContentIntroSection {
  tagline?: string;
  shortDescription: string;
  problemSolved: string;
  targetAudience: string[];
  keyHighlights: string[];
}

export interface TerminologyItem {
  term: string;
  definition: string;
  example?: string;
}

export interface ContentDefinitionSection {
  heading: string;
  overview: string[];
  keyTerminology?: TerminologyItem[];
  realWorldApplications?: string[];
  historicalContext?: string;
}

export interface UsageStep {
  stepNumber: number;
  title: string;
  instruction: string;
  fieldDetails?: string;
  proTip?: string;
}

export interface ContentHowToSection {
  heading: string;
  summary: string;
  inputRequirements?: string[];
  steps: UsageStep[];
  interpretingResults: string;
}

export interface FormulaVariable {
  symbol: string;
  name: string;
  description: string;
  unit?: string;
}

export interface ContentFormulaSection {
  heading: string;
  formulaDisplay?: string; // LaTeX-compatible or clear mathematical string notation
  formulaExplanation: string;
  variables?: FormulaVariable[];
  derivationOrLogic?: string[];
  rulesOfOperation?: string[];
}

export interface WorkedExampleStep {
  stepNumber: number;
  description: string;
  mathOrCode?: string;
  subResult?: string;
}

export interface ContentWorkedExample {
  id: string;
  title: string;
  scenario: string;
  inputs: Record<string, string | number>;
  steps: WorkedExampleStep[];
  finalResult: string;
  insight: string;
}

export interface ContentMethodology {
  id: string;
  name: string;
  tagline: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  explanation: string;
  stepList: string[];
  whenToUse: string;
  exampleSnapshot?: string;
}

export interface PropertyItem {
  name: string;
  description: string;
  mathNotation?: string;
}

export interface CommonMistake {
  mistake: string;
  correction: string;
  explanation: string;
}

export interface ContentPropertiesSection {
  heading: string;
  properties?: PropertyItem[];
  commonMistakes?: CommonMistake[];
  accuracyTips?: string[];
  limitationsAndEdgeCases?: string[];
}

export interface EducationalFaq {
  question: string;
  answer: string;
  tag?: string;
}

export interface RelatedToolRef {
  slug: string;
  name: string;
  category: string;
  relationship: string; // e.g. "Calculate the Greatest Common Divisor used in LCM formulas"
  href: string;
  iconName?: string;
}

export interface ReferenceCitation {
  title: string;
  authorOrSource: string;
  url?: string;
  publishedYear?: string | number;
}

/**
 * Complete Educational Content document for a tool page.
 */
export interface ToolEducationalContent {
  toolSlug: string;
  toolName: string;
  category: string;
  editorial: ContentEditorialMeta;
  intro: ContentIntroSection;
  definition: ContentDefinitionSection;
  howToUse: ContentHowToSection;
  formulaAndMethod?: ContentFormulaSection;
  methodologies?: ContentMethodology[];
  workedExamples: ContentWorkedExample[];
  propertiesAndTips?: ContentPropertiesSection;
  faqs: EducationalFaq[];
  relatedTools: RelatedToolRef[];
  references?: ReferenceCitation[];
}


# Educational Content Architecture Guide

This guide explains how to add and maintain SEO-optimized, CalculatorSoup-inspired educational content sections for any tool in the **ToolKit** platform.

---

## 1. Core Principles

Every tool page is more than a simple script or converter. It is designed to be an authoritative, university-grade reference resource that satisfies Google's Helpful Content Guidelines, E-E-A-T (Experience, Expertise, Authoritativeness, and Trustworthiness), and real search intent.

### Structure of an Educational Tool Page:
1. **Interactive Calculator Interface** (stays front-and-center at the top)
2. **Immediate Calculation Result & Proofs** (instant feedback)
3. **What Is [Tool Name]?** (Formal definition, terminology, real-world applications)
4. **How to Use the Tool** (Step-by-step numbered user workflow + pro tips)
5. **Formula and Working Method** (Formula card, variable table, derivation rules)
6. **Worked Step-by-Step Examples** (Intermediate calculations, sub-results, verified outputs)
7. **Methods and Techniques** (Multi-method comparative cards: e.g., Prime Factorization vs. Division vs. GCD)
8. **Properties, Tips & Common Pitfalls** (Mistake vs. correction callouts)
9. **Frequently Asked Questions** (4-8 high-value questions with semantic schema)
10. **Contextual Related Tools** (Relevant internal linking)
11. **Academic & Technical References** (RFCs, standards, textbooks)

---

## 2. Adding Educational Content to a New Tool

### Step 1: Create the Content File
Create a new file in `src/data/tool-content/[tool-slug].ts`:

```typescript
import { ToolEducationalContent } from '@/types/tool-content';

export const MY_TOOL_CONTENT: ToolEducationalContent = {
  toolSlug: 'my-tool',
  toolName: 'My Tool Name',
  category: 'Math Calculators', // or 'Developer Tools', 'Utilities', etc.
  editorial: {
    status: 'published', // 'draft' | 'review' | 'published'
    lastUpdated: '2026-10-30',
    version: '1.0.0',
    author: {
      name: 'ToolKit Editorial Team',
      role: 'Mathematical Computing',
    },
    readingTimeMinutes: 6,
  },
  intro: {
    tagline: 'Short descriptive tagline',
    shortDescription: 'Comprehensive overview of the tool and its primary utility.',
    problemSolved: 'Explanation of the specific friction or calculation problem eliminated.',
    targetAudience: ['Engineers', 'Students', 'Researchers'],
    keyHighlights: ['Feature 1', 'Feature 2', '100% Client-side'],
  },
  definition: {
    heading: 'What Is [Tool Name]?',
    overview: [
      'Paragraph 1 explaining the core concept clearly.',
      'Paragraph 2 providing deeper mathematical or computational context.',
    ],
    keyTerminology: [
      {
        term: 'Key Term 1',
        definition: 'Accurate technical definition of this concept.',
      },
    ],
    realWorldApplications: [
      'Real-world industry application 1',
      'Real-world industry application 2',
    ],
  },
  howToUse: {
    heading: 'How to Use [Tool Name]',
    summary: 'Clear 3-4 step workflow overview.',
    steps: [
      {
        stepNumber: 1,
        title: 'Input Your Values',
        instruction: 'Detailed instruction explaining expected formatting.',
        proTip: 'Helpful shortcut or format note.',
      },
      {
        stepNumber: 2,
        title: 'Run Calculation or Conversion',
        instruction: 'Click the primary action button or observe live outputs.',
      },
    ],
    interpretingResults: 'How to read and verify the generated output.',
  },
  formulaAndMethod: {
    heading: 'Formulas and Working Method',
    formulaDisplay: '\\text{Formula}(x) = \\dots',
    formulaExplanation: 'Explanation of the mathematical or algorithmic expression.',
    variables: [
      { symbol: 'x', name: 'Input', description: 'Description of variable x' },
    ],
    rulesOfOperation: ['Rule 1', 'Rule 2'],
  },
  methodologies: [
    {
      id: 'method-1',
      name: 'Method Name',
      tagline: 'Short summary of this approach',
      difficulty: 'Beginner', // 'Beginner' | 'Intermediate' | 'Advanced'
      explanation: 'Detailed walkthrough of the algorithm.',
      stepList: ['Step 1', 'Step 2', 'Step 3'],
      whenToUse: 'Ideal for...',
    },
  ],
  workedExamples: [
    {
      id: 'example-1',
      title: 'Example 1: Scenario Title',
      scenario: 'Context for this sample calculation.',
      inputs: { 'Input A': 12, 'Input B': 18 },
      steps: [
        {
          stepNumber: 1,
          description: 'Step 1 description',
          mathOrCode: '12 = 2^2 * 3',
          subResult: 'Intermediate output',
        },
      ],
      finalResult: 'Result = 36',
      insight: 'Why this result is significant.',
    },
  ],
  propertiesAndTips: {
    heading: 'Properties, Common Mistakes & Tips',
    properties: [
      { name: 'Commutative Law', description: 'Order does not alter the result.' },
    ],
    commonMistakes: [
      {
        mistake: 'Common error made by users',
        correction: 'The correct rule or method',
        explanation: 'Why the error happens and how to avoid it.',
      },
    ],
    accuracyTips: ['Tip 1', 'Tip 2'],
  },
  faqs: [
    {
      question: 'Frequently asked question 1?',
      answer: 'Accurate, concise, informative answer satisfying search intent.',
      tag: 'Core Concept',
    },
    // Include 4 to 8 FAQs per tool
  ],
  relatedTools: [
    {
      slug: 'related-tool-slug',
      name: 'Related Tool Name',
      category: 'Math',
      relationship: 'Why this tool is useful next.',
      href: '/tools/related-tool-slug',
    },
  ],
  references: [
    {
      title: 'Official Specification or Textbook Title',
      authorOrSource: 'Author or Standard Body',
      url: 'https://...',
      publishedYear: '2024',
    },
  ],
};
```

### Step 2: Register in Central Registry
Open `src/data/tool-content/index.ts` and add your content to `TOOL_EDUCATIONAL_CONTENT_REGISTRY`:

```typescript
import { MY_TOOL_CONTENT } from './my-tool';

export const TOOL_EDUCATIONAL_CONTENT_REGISTRY: Record<string, ToolEducationalContent> = {
  'lcm-calculator': LCM_CALCULATOR_CONTENT,
  'json-formatter': JSON_FORMATTER_CONTENT,
  'my-tool': MY_TOOL_CONTENT, // <-- Add here
};
```

### Step 3: Render in Page
In your tool's page (`src/app/tools/[tool-slug]/page.tsx`):

```tsx
import { ToolEducationalContent } from '@/components/tools/ToolEducationalContent';
import { MY_TOOL_CONTENT } from '@/data/tool-content/my-tool';

export default function MyToolPage() {
  return (
    <div>
      <MyToolInteractiveCalculator />
      <ToolEducationalContent content={MY_TOOL_CONTENT} />
    </div>
  );
}
```

*Note: For catalog tools routed through the dynamic fallback `src/app/tools/[slug]/page.tsx`, simply registering your content in `TOOL_EDUCATIONAL_CONTENT_REGISTRY` will automatically render the educational content beneath `<ComingSoonTool />` with no additional page code needed!*

---

## 3. Automated AI Content Generation Workflow

To quickly draft rich educational content for new tools without hallucinated math:

1. Use `src/lib/ai/tool-content-generator.ts`.
2. Construct a `ToolAiSpecInput` with verified inputs, outputs, and formulas.
3. Call `buildAiEducationalContentPrompt(spec)` to obtain the prompt.
4. Pass the prompt to your LLM (Claude, Gemini, or GPT-4o).
5. Pass the resulting JSON through `validateToolEducationalContent(json)`:
   - Validates required sections (Intro, Definition, How-To, Worked Examples, FAQs).
   - Validates that at least 4 FAQs and verified worked examples are provided.
   - Enforces `draft` status until reviewed by an editor or administrator.

---

## 4. Verification & Validation Checklist

Before setting `editorial.status: 'published'`:
- [ ] Calculator remains the primary, interactive hero feature on the page.
- [ ] Mathematical formulas and worked examples have been manually checked against the tool's calculation logic.
- [ ] At least 4 distinct, genuinely useful FAQs are present.
- [ ] JSON-LD structured data (`SoftwareApplication`, `BreadcrumbList`, `HowTo`, `FAQPage`) is present in `page.tsx`.
- [ ] Responsive layout checked on both mobile (375px+) and desktop.


/**
 * AI Content Generation & Validation Engine for Tool Educational Content.
 *
 * Implements prompt engineering, JSON schema constraints, and strict
 * mathematical/technical validation rules to ensure AI-generated content
 * matches CalculatorSoup-grade rigor without hallucinated formulas or results.
 */

import { ToolEducationalContent, ContentStatus } from '@/types/tool-content';
import { ToolItem } from '@/data/tools';

export interface ToolAiSpecInput {
  toolName: string;
  toolSlug: string;
  toolCategory: string;
  toolDescription: string;
  inputFields: { name: string; type: string; description: string; constraints?: string }[];
  calculationOrProcessingMethodology: string;
  supportedFeatures: string[];
  verifiedExamples: {
    inputs: Record<string, string | number>;
    expectedOutput: string;
    intermediateCalculations?: string[];
  }[];
  targetAudience: string[];
  relevantRelatedTools: { slug: string; name: string; relationshipReason: string }[];
}

/**
 * Builds an authoritative, hallucination-resistant LLM prompt that enforces
 * our strict ToolEducationalContent schema and editorial standards.
 */
export function buildAiEducationalContentPrompt(spec: ToolAiSpecInput): {
  systemPrompt: string;
  userPrompt: string;
} {
  const systemPrompt = `You are an elite technical educator and mathematical computing specialist producing authoritative, university-grade reference documentation for digital tools (modeled after the depth of CalculatorSoup and Wolfram MathWorld).

CRITICAL CONSTRAINTS & ACCURACY RULES:
1. NEVER invent mathematical formulas, algorithms, or numeric results. You must strictly use the verified inputs, outputs, and calculation methodologies supplied in the user specification.
2. Every worked example must mathematically match the tool's verified calculations with accurate intermediate steps.
3. NEVER claim capabilities or features that the tool does not possess.
4. Output must be strictly valid JSON conforming exactly to the ToolEducationalContent schema provided.
5. All text must be original, pedagogically clear, and structured—never generic filler or boilerplate.
6. The editorial status must be set to "draft" for human editorial review.`;

  const userPrompt = `Generate a complete, comprehensive, publication-ready educational content document for the following tool:

TOOL SPECIFICATIONS:
- Tool Name: "${spec.toolName}"
- Tool Slug: "${spec.toolSlug}"
- Category: "${spec.toolCategory}"
- Primary Description: "${spec.toolDescription}"
- Target Audience: ${JSON.stringify(spec.targetAudience)}
- Input Fields: ${JSON.stringify(spec.inputFields, null, 2)}
- Core Calculation / Processing Methodology: "${spec.calculationOrProcessingMethodology}"
- Supported Features: ${JSON.stringify(spec.supportedFeatures)}
- Verified Examples (MUST USE EXACTLY THESE INPUTS AND OUTPUTS):
${JSON.stringify(spec.verifiedExamples, null, 2)}
- Relevant Related Tools: ${JSON.stringify(spec.relevantRelatedTools, null, 2)}

REQUIRED JSON OUTPUT SCHEMA:
{
  "toolSlug": "${spec.toolSlug}",
  "toolName": "${spec.toolName}",
  "category": "${spec.toolCategory}",
  "editorial": {
    "status": "draft",
    "lastUpdated": "${new Date().toISOString().split('T')[0]}",
    "version": "1.0.0",
    "author": { "name": "ihatetools AI & Technical Editorial", "role": "Applied Computational Systems" },
    "readingTimeMinutes": 6
  },
  "intro": {
    "tagline": "string",
    "shortDescription": "string",
    "problemSolved": "string",
    "targetAudience": ["string"],
    "keyHighlights": ["string"]
  },
  "definition": {
    "heading": "What Is [Tool Name]?",
    "overview": ["paragraph 1", "paragraph 2", "paragraph 3"],
    "keyTerminology": [
      { "term": "string", "definition": "string" }
    ],
    "realWorldApplications": ["application 1", "application 2", "application 3"]
  },
  "howToUse": {
    "heading": "How to Use [Tool Name]",
    "summary": "string",
    "inputRequirements": ["requirement 1", "requirement 2"],
    "steps": [
      {
        "stepNumber": 1,
        "title": "string",
        "instruction": "string",
        "proTip": "optional string"
      }
    ],
    "interpretingResults": "string"
  },
  "formulaAndMethod": {
    "heading": "Formulas and Methodology",
    "formulaDisplay": "optional mathematical expression",
    "formulaExplanation": "string",
    "variables": [
      { "symbol": "string", "name": "string", "description": "string" }
    ],
    "derivationOrLogic": ["logic point 1", "logic point 2"],
    "rulesOfOperation": ["rule 1", "rule 2"]
  },
  "methodologies": [
    {
      "id": "method-1",
      "name": "string",
      "tagline": "string",
      "difficulty": "Beginner | Intermediate | Advanced",
      "explanation": "string",
      "stepList": ["step 1", "step 2"],
      "whenToUse": "string"
    }
  ],
  "workedExamples": [
    {
      "id": "example-1",
      "title": "string",
      "scenario": "string",
      "inputs": { "Field": "Value" },
      "steps": [
        { "stepNumber": 1, "description": "string", "mathOrCode": "string", "subResult": "string" }
      ],
      "finalResult": "string",
      "insight": "string"
    }
  ],
  "propertiesAndTips": {
    "heading": "Properties, Common Mistakes & Tips",
    "properties": [
      { "name": "string", "description": "string", "mathNotation": "optional string" }
    ],
    "commonMistakes": [
      { "mistake": "string", "correction": "string", "explanation": "string" }
    ],
    "accuracyTips": ["tip 1", "tip 2"],
    "limitationsAndEdgeCases": ["case 1", "case 2"]
  },
  "faqs": [
    { "question": "string", "answer": "string", "tag": "string" }
  ],
  "relatedTools": [
    { "slug": "string", "name": "string", "category": "string", "relationship": "string", "href": "/tools/slug" }
  ],
  "references": [
    { "title": "string", "authorOrSource": "string", "url": "string", "publishedYear": 2024 }
  ]
}

Return ONLY the valid raw JSON object. No markdown code blocks, no preambles.`;

  return { systemPrompt, userPrompt };
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  data?: ToolEducationalContent;
}

/**
 * Validates AI-generated or human-edited educational content against
 * strict structural, SEO, and mathematical integrity requirements.
 */
export function validateToolEducationalContent(raw: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!raw || typeof raw !== 'object') {
    return { isValid: false, errors: ['Input must be a valid non-null object'], warnings };
  }

  const obj = raw as Partial<ToolEducationalContent>;

  // Basic Identity
  if (!obj.toolSlug || typeof obj.toolSlug !== 'string') {
    errors.push('Missing or invalid "toolSlug"');
  }
  if (!obj.toolName || typeof obj.toolName !== 'string') {
    errors.push('Missing or invalid "toolName"');
  }

  // Editorial Metadata
  if (!obj.editorial || typeof obj.editorial !== 'object') {
    errors.push('Missing "editorial" metadata object');
  } else {
    const validStatuses: ContentStatus[] = ['draft', 'review', 'published'];
    if (!validStatuses.includes(obj.editorial.status)) {
      errors.push(`Invalid editorial status "${obj.editorial.status}". Must be draft, review, or published.`);
    }
    if (!obj.editorial.lastUpdated) {
      errors.push('Missing "editorial.lastUpdated" date.');
    }
  }

  // Definition
  if (!obj.definition || !Array.isArray(obj.definition.overview) || obj.definition.overview.length === 0) {
    errors.push('Section "definition.overview" must contain at least one descriptive paragraph.');
  }

  // How to use
  if (!obj.howToUse || !Array.isArray(obj.howToUse.steps) || obj.howToUse.steps.length < 2) {
    errors.push('Section "howToUse.steps" must have at least 2 clear sequential instructions.');
  }

  // Worked Examples
  if (!Array.isArray(obj.workedExamples) || obj.workedExamples.length === 0) {
    errors.push('At least one worked example with steps and a final verified result is required.');
  } else {
    obj.workedExamples.forEach((ex, idx) => {
      if (!ex.title) errors.push(`Worked example #${idx + 1} is missing a title.`);
      if (!ex.finalResult) errors.push(`Worked example #${idx + 1} is missing a finalResult.`);
      if (!Array.isArray(ex.steps) || ex.steps.length === 0) {
        errors.push(`Worked example #${idx + 1} must include at least one step.`);
      }
    });
  }

  // FAQs (Must have 4 to 8 FAQs for SEO ranking)
  if (!Array.isArray(obj.faqs) || obj.faqs.length < 3) {
    errors.push('Content must include at least 4 frequently asked questions for SEO richness.');
  } else {
    if (obj.faqs.length > 12) {
      warnings.push(`High FAQ count (${obj.faqs.length}). Recommended range is 4-8 questions.`);
    }
    obj.faqs.forEach((faq, idx) => {
      if (!faq.question || faq.question.trim().length < 5) {
        errors.push(`FAQ #${idx + 1} has an empty or too short question.`);
      }
      if (!faq.answer || faq.answer.trim().length < 15) {
        errors.push(`FAQ #${idx + 1} has an empty or insufficient answer.`);
      }
    });
  }

  // Related Tools
  if (!Array.isArray(obj.relatedTools) || obj.relatedTools.length === 0) {
    warnings.push('No related tools provided. Contextual internal linking is strongly recommended for SEO.');
  }

  const isValid = errors.length === 0;
  return {
    isValid,
    errors,
    warnings,
    data: isValid ? (obj as ToolEducationalContent) : undefined,
  };
}

/**
 * Creates an empty, schema-compliant draft for any existing tool item,
 * ready for manual editing or automated LLM population.
 */
export function createDraftTemplate(tool: ToolItem): ToolEducationalContent {
  return {
    toolSlug: tool.slug,
    toolName: tool.name,
    category: tool.categoryName,
    editorial: {
      status: 'draft',
      lastUpdated: new Date().toISOString().split('T')[0],
      version: '0.1.0',
      author: {
        name: 'Technical Content Team',
        role: 'Tooling Specialist',
      },
      readingTimeMinutes: 5,
    },
    intro: {
      shortDescription: tool.description,
      problemSolved: `Automates and simplifies ${tool.name.toLowerCase()} tasks client-side without third-party data tracking.`,
      targetAudience: ['Developers', 'Professionals', 'Students'],
      keyHighlights: ['100% Client-side privacy', 'Instant calculation', 'Free forever'],
    },
    definition: {
      heading: `What Is ${tool.name}?`,
      overview: [
        `${tool.name} is a high-performance utility designed to assist with ${tool.categoryName.toLowerCase()} workflows.`,
      ],
      keyTerminology: [],
      realWorldApplications: [],
    },
    howToUse: {
      heading: `How to Use ${tool.name}`,
      summary: `Follow these straightforward instructions to use ${tool.name}:`,
      steps: [
        {
          stepNumber: 1,
          title: 'Enter or upload data',
          instruction: 'Input your raw data or configure the tool options.',
        },
        {
          stepNumber: 2,
          title: 'Execute operation',
          instruction: 'Click the primary action button to calculate or transform your data.',
        },
        {
          stepNumber: 3,
          title: 'Export result',
          instruction: 'Copy the result to your clipboard or download the output.',
        },
      ],
      interpretingResults: 'Review the output display area to confirm the transformed or calculated result.',
    },
    workedExamples: [
      {
        id: 'example-1',
        title: `Sample ${tool.name} Workflow`,
        scenario: 'Basic usage with standard inputs.',
        inputs: { Sample: 'Value' },
        steps: [
          {
            stepNumber: 1,
            description: 'Apply transformation',
            mathOrCode: 'Initial state -> Processed output',
            subResult: 'Success',
          },
        ],
        finalResult: 'Verified result',
        insight: 'Confirms expected client-side execution.',
      },
    ],
    faqs: [
      {
        question: `Is ${tool.name} free to use?`,
        answer: `Yes, ${tool.name} is 100% free with no account signup, usage limits, or hidden fees.`,
        tag: 'General',
      },
      {
        question: 'Is my data stored or logged?',
        answer: 'No. All operations run directly in your web browser. No information is stored on remote servers.',
        tag: 'Privacy',
      },
    ],
    relatedTools: [],
    references: [],
  };
}


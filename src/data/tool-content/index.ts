import { ToolEducationalContent } from '@/types/tool-content';
import { LCM_CALCULATOR_CONTENT } from './lcm-calculator';
import { JSON_FORMATTER_CONTENT } from './json-formatter';

/**
 * Central registry mapping tool slugs to their comprehensive educational content.
 */
export const TOOL_EDUCATIONAL_CONTENT_REGISTRY: Record<string, ToolEducationalContent> = {
  'lcm-calculator': LCM_CALCULATOR_CONTENT,
  'json-formatter': JSON_FORMATTER_CONTENT,
};

/**
 * Retrieve educational content for a specific tool by its slug.
 */
export function getEducationalContent(slug: string): ToolEducationalContent | undefined {
  return TOOL_EDUCATIONAL_CONTENT_REGISTRY[slug];
}

/**
 * Retrieve all registered educational content documents.
 */
export function getAllEducationalContent(): ToolEducationalContent[] {
  return Object.values(TOOL_EDUCATIONAL_CONTENT_REGISTRY);
}

/**
 * Retrieve only published educational content.
 */
export function getPublishedEducationalContent(): ToolEducationalContent[] {
  return getAllEducationalContent().filter(
    (item) => item.editorial.status === 'published'
  );
}

export { LCM_CALCULATOR_CONTENT, JSON_FORMATTER_CONTENT };


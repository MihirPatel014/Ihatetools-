'use client';

import { sendGAEvent } from '@next/third-parties/google';

export function trackToolUse(toolName: string, category: string) {
  sendGAEvent('event', 'tool_use', {
    tool_name: toolName,
    tool_category: category,
  });
}

export function trackCopyResult(toolName: string) {
  sendGAEvent('event', 'copy_result', {
    tool_name: toolName,
  });
}

export function trackDownload(toolName: string) {
  sendGAEvent('event', 'download_result', {
    tool_name: toolName,
  });
}

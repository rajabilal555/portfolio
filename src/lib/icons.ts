// Maps a project's technologies to one lucide icon, so every row has the same kind of mark.
const byTag: [RegExp, string][] = [
  [/flutter|android|ios|mobile/i, 'smartphone'],
  [/docker|container|frankenphp/i, 'container'],
  [/nginx|proxy|network/i, 'network'],
  [/ssh|cli|linux|shell|bash/i, 'terminal'],
  [/chatbot|ai|llm|gpt/i, 'bot'],
  [/game|dota/i, 'gamepad-2'],
  [/expense|finance/i, 'piggy-bank'],
  [/next|react|web|laravel|php/i, 'globe'],
];

export function projectIcon(tags: string[]): string {
  for (const [pattern, icon] of byTag) if (tags.some((tag) => pattern.test(tag))) return icon;
  return 'code-xml';
}

export const achievementIcons = ['boxes', 'git-branch', 'package', 'graduation-cap'];

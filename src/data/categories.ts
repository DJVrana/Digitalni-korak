export const categoryIcon = {
  'ai-basics': 'chat',
  business: 'briefcase',
  web: 'browser',
  design: 'palette',
} as const;

export const categoryOrder = ['ai-basics', 'business', 'web', 'design'] as const;

/** Boje naslovnih ilustracija bloga po kategoriji. */
export const blogTheme = {
  'chatgpt-savjeti': { bg: '#dcebfd', fg: '#1546a0', icon: 'chat' },
  'ai-alati': { bg: '#e4f0ff', fg: '#163469', icon: 'palette' },
  'ai-za-poduzetnike': { bg: '#dff0e7', fg: '#1b5e3f', icon: 'briefcase' },
  'digitalne-vjestine': { bg: '#fbefd6', fg: '#7a5300', icon: 'mail' },
  novosti: { bg: '#ece8fb', fg: '#3d2f8a', icon: 'bolt' },
  vodici: { bg: '#e8f1fd', fg: '#0c2550', icon: 'list' },
} as const;

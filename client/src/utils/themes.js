export const themes = {
  purple: {
    name: 'Purple Dream',
    primary: '#667eea',
    secondary: '#764ba2',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    accent: '#5a67d8',
    success: '#48bb78',
    error: '#f56565',
    warning: '#ed8936',
  },
  ocean: {
    name: 'Ocean Blue',
    primary: '#0ea5e9',
    secondary: '#0284c7',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
    accent: '#0369a1',
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
  },
  sunset: {
    name: 'Sunset Orange',
    primary: '#f97316',
    secondary: '#ea580c',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
    accent: '#c2410c',
    success: '#22c55e',
    error: '#dc2626',
    warning: '#eab308',
  },
  forest: {
    name: 'Forest Green',
    primary: '#10b981',
    secondary: '#059669',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    accent: '#047857',
    success: '#22c55e',
    error: '#ef4444',
    warning: '#f59e0b',
  },
  rose: {
    name: 'Rose Pink',
    primary: '#ec4899',
    secondary: '#db2777',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
    accent: '#be185d',
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
  },
  midnight: {
    name: 'Midnight Blue',
    primary: '#1e40af',
    secondary: '#1e3a8a',
    gradient: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)',
    accent: '#1e293b',
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
  },
  crimson: {
    name: 'Crimson Red',
    primary: '#dc2626',
    secondary: '#b91c1c',
    gradient: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
    accent: '#991b1b',
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
  },
  gold: {
    name: 'Golden Hour',
    primary: '#f59e0b',
    secondary: '#d97706',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    accent: '#b45309',
    success: '#10b981',
    error: '#ef4444',
    warning: '#eab308',
  },
};

export const getTheme = (themeName) => {
  return themes[themeName] || themes.purple;
};

export const applyTheme = (themeName) => {
  const theme = getTheme(themeName);
  const root = document.documentElement;
  
  root.style.setProperty('--primary-color', theme.primary);
  root.style.setProperty('--secondary-color', theme.secondary);
  root.style.setProperty('--gradient', theme.gradient);
  root.style.setProperty('--accent-color', theme.accent);
  root.style.setProperty('--success-color', theme.success);
  root.style.setProperty('--error-color', theme.error);
  root.style.setProperty('--warning-color', theme.warning);
  
  localStorage.setItem('theme', themeName);
};

export const getCurrentTheme = () => {
  return localStorage.getItem('theme') || 'purple';
};

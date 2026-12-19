'use strict';

// WCAG 2.1 Advanced Compliance Scoring
const WCAG_RULES = {
  contrast: {
    min_ratio: 4.5,
    large_text_ratio: 3.0,
    normal_text_ratio: 4.5,
    levels: ['A', 'AA', 'AAA']
  },
  aria: {
    required_attributes: ['aria-label', 'aria-labelledby', 'aria-describedby'],
    prohibited: ['role=alert without aria-live'],
    valid_roles: ['button', 'textbox', 'checkbox', 'radiogroup', 'listbox']
  },
  focus: {
    order: 'sequential',
    visible: true,
    trap_prevention: true
  },
  keyboard: {
    navigation: 'focusable',
    trap: false,
    escape_handling: true
  }
};

// Contrast ratio calculation
function calculateContrastRatio(hex1, hex2) {
  const lum = hex => {
    const rgb = hex.replace('#', '').match(/.{2}/g).map(x => parseInt(x, 16) / 255);
    return rgb.map(x => x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
  };
  const L1 = 0.2126 * lum(hex1)[0] + 0.7152 * lum(hex1)[1] + 0.0722 * lum(hex1)[2];
  const L2 = 0.2126 * lum(hex2)[0] + 0.7152 * lum(hex2)[1] + 0.0722 * lum(hex2)[2];
  return (L1 + 0.05) / (L2 + 0.05);
}

// ARIA attribute validation
function validateAriaAttributes(element) {
  const issues = [];
  const required = ['aria-label', 'aria-labelledby', 'aria-describedby'];
  
  required.forEach attr => {
    if (!element.getAttribute(attr)) {
      issues.push(`Missing ${attr}`);
    }
  });
  
  const role = element.getAttribute('role');
  if (role === 'alert' && !element.getAttribute('aria-live')) {
    issues.push('aria-live missing for alert role');
  }
  
  return issues;
}

// Focus order validation
function validateFocusOrder(elements) {
  const issues = [];
  let lastIndex = -1;
  
  elements.forEach((el, index) => {
    const tabIndex = el.tabIndex;
    if (tabIndex > 0) {
      issues.push(`Element at index ${index} has positive tabIndex, may break focus order`);
    }
    if (el.tabIndex === 0 && lastIndex >= index) {
      issues.push(`Focus order broken: element at ${index} should come after ${lastIndex}`);
    }
    lastIndex = index;
  });
  
  return issues;
}

// Main compliance scorer
function scoreWCAGCompliance(elements, colorPairs) {
  let score = 100;
  const issues = [];
  
  // Check contrast
  colorPairs.forEach((pair, i) => {
    const ratio = calculateContrastRatio(pair.fg, pair.bg);
    if (ratio < WCAG_RULES.contrast.normal_text_ratio) {
      score -= 15;
      issues.push(`Color pair ${i}: contrast ratio ${ratio.toFixed(2)} < 4.5`);
    }
  });
  
  // Check ARIA
  elements.forEach(el => {
    const ariaIssues = validateAriaAttributes(el);
    if (ariaIssues.length > 0) {
      score -= 10;
      issues.push(...ariaIssues.map(i => `ARIA: ${i}`));
    }
  });
  
  // Check focus order
  const focusIssues = validateFocusOrder(elements);
  if (focusIssues.length > 0) {
    score -= 10;
    issues.push(...focusIssues);
  }
  
  return {
    score: Math.max(0, score),
    issues,
    level: score >= 80 ? 'AA' : score >= 50 ? 'A' : 'Below A'
  };
}

export { calculateContrastRatio, validateAriaAttributes, validateFocusOrder, scoreWCAGCompliance };
'use strict';

const WCAG_RULES = [
  { id: 'A11Y001', name: 'Missing alt text', wcag: '1.1.1', severity: 'critical', check: (html) => {
    const imgs = html.match(/<img[^>]*>/gi) || [];
    return imgs.filter(img => !/alt\s*=/i.test(img)).map(img => ({ element: img.substring(0, 60), message: 'Image missing alt attribute' }));
  }},
  { id: 'A11Y002', name: 'Empty alt on meaningful image', wcag: '1.1.1', severity: 'high', check: (html) => {
    const imgs = html.match(/<img[^>]*alt\s*=\s*["']\s*["'][^>]*>/gi) || [];
    return imgs.filter(img => !/role\s*=\s*["']presentation["']/i.test(img) && !/aria-hidden\s*=\s*["']true["']/i.test(img))
      .map(img => ({ element: img.substring(0, 60), message: 'Image has empty alt but is not decorative' }));
  }},
  { id: 'A11Y003', name: 'Missing form label', wcag: '1.3.1', severity: 'critical', check: (html) => {
    const inputs = html.match(/<input[^>]*>/gi) || [];
    const labels = html.match(/<label[^>]*>/gi) || [];
    const labelFor = labels.map(l => (l.match(/for\s*=\s*["']([^"']+)["']/i) || [])[1]).filter(Boolean);
    return inputs.filter(inp => {
      const id = (inp.match(/id\s*=\s*["']([^"']+)["']/i) || [])[1];
      const type = (inp.match(/type\s*=\s*["']([^"']+)["']/i) || [])[1];
      if (type === 'hidden' || type === 'submit' || type === 'button') return false;
      if (id && labelFor.includes(id)) return false;
      if (/aria-label/i.test(inp) || /aria-labelledby/i.test(inp)) return false;
      return true;
    }).map(inp => ({ element: inp.substring(0, 60), message: 'Form input missing associated label' }));
  }},
  { id: 'A11Y004', name: 'Missing document language', wcag: '3.1.1', severity: 'high', check: (html) => {
    if (/<html[^>]*lang\s*=/i.test(html)) return [];
    return [{ element: '<html>', message: 'Document missing lang attribute on <html>' }];
  }},
  { id: 'A11Y005', name: 'Missing page title', wcag: '2.4.2', severity: 'high', check: (html) => {
    if (/<title[^>]*>.+<\/title>/i.test(html)) return [];
    return [{ element: '<head>', message: 'Page missing <title> element' }];
  }},
  { id: 'A11Y006', name: 'Low contrast text', wcag: '1.4.3', severity: 'medium', check: (html) => {
    // Check for inline styles with low contrast (simplified)
    const elements = html.match(/style\s*=\s*["'][^"']*color\s*:[^"']*["']/gi) || [];
    return elements.filter(el => /color\s*:\s*#(ccc|ddd|eee|fff|999|aaa|bbb)/i.test(el))
      .map(el => ({ element: el.substring(0, 60), message: 'Possible low contrast text color' }));
  }},
  { id: 'A11Y007', name: 'Missing skip link', wcag: '2.4.1', severity: 'medium', check: (html) => {
    if (/skip\s*(to|to main|navigation|content)/i.test(html)) return [];
    if (/<a[^>]*href\s*=\s*["']#main["']/i.test(html) || /<a[^>]*href\s*=\s*["']#content["']/i.test(html)) return [];
    return [{ element: '<body>', message: 'No skip navigation link found' }];
  }},
  { id: 'A11Y008', name: 'Empty link text', wcag: '2.4.4', severity: 'high', check: (html) => {
    const links = html.match(/<a[^>]*>[\s\S]*?<\/a>/gi) || [];
    return links.filter(link => {
      const text = link.replace(/<[^>]*>/g, '').trim();
      const hasAriaLabel = /aria-label\s*=\s*["'][^"']+["']/i.test(link);
      const hasTitle = /title\s*=\s*["'][^"']+["']/i.test(link);
      return text.length === 0 && !hasAriaLabel && !hasTitle;
    }).map(link => ({ element: link.substring(0, 60), message: 'Link has no accessible text' }));
  }},
  { id: 'A11Y009', name: 'Missing ARIA landmark', wcag: '1.3.1', severity: 'medium', check: (html) => {
    const hasMain = /<main/i.test(html) || /role\s*=\s*["']main["']/i.test(html);
    const hasNav = /<nav/i.test(html) || /role\s*=\s*["']navigation["']/i.test(html);
    const issues = [];
    if (!hasMain) issues.push({ element: '<body>', message: 'Missing <main> landmark' });
    if (!hasNav) issues.push({ element: '<body>', message: 'Missing <nav> landmark' });
    return issues;
  }},
  { id: 'A11Y010', name: 'Autoplay media', wcag: '1.4.2', severity: 'high', check: (html) => {
    const media = html.match(/<(video|audio)[^>]*autoplay[^>]*>/gi) || [];
    return media.map(m => ({ element: m.substring(0, 60), message: 'Media autoplays - may be disruptive' }));
  }},
  { id: 'A11Y011', name: 'Missing focus indicator', wcag: '2.4.7', severity: 'medium', check: (html) => {
    if (/outline\s*:\s*none/i.test(html) || /outline\s*:\s*0/i.test(html)) {
      return [{ element: 'CSS', message: 'Outline removed - focus indicator may be missing' }];
    }
    return [];
  }},
  { id: 'A11Y012', name: 'Tabindex misuse', wcag: '2.1.1', severity: 'medium', check: (html) => {
    const badTabindex = html.match(/tabindex\s*=\s*["'][2-9]\d*["']/gi) || [];
    return badTabindex.map(t => ({ element: t, message: 'tabindex > 1 disrupts tab order' }));
  }},
];

class A11yAuditor {
  constructor(opts = {}) {
    this.rules = WCAG_RULES;
  }

  audit(html) {
    const issues = [];
    let score = 100;

    for (const rule of this.rules) {
      const findings = rule.check(html);
      findings.forEach(f => {
        issues.push({ rule: rule.id, name: rule.name, wcag: rule.wcag, severity: rule.severity, ...f });
      });
    }

    const critical = issues.filter(i => i.severity === 'critical').length;
    const high = issues.filter(i => i.severity === 'high').length;
    const medium = issues.filter(i => i.severity === 'medium').length;
    const low = issues.filter(i => i.severity === 'low').length;

    score -= critical * 20;
    score -= high * 10;
    score -= medium * 5;
    score -= low * 2;
    score = Math.max(0, Math.min(100, score));

    return {
      issues,
      score,
      stats: { total: issues.length, critical, high, medium, low, rules: this.rules.length },
      wcagLevel: score >= 90 ? 'AAA' : score >= 70 ? 'AA' : score >= 50 ? 'A' : 'Fail'
    };
  }

  getRules() {
    return this.rules.map(r => ({ id: r.id, name: r.name, wcag: r.wcag, severity: r.severity }));
  }
}

const advanced = require('./advanced.js');

// Add advanced methods to A11yAuditor
A11yAuditor.prototype.wcagComplianceScore = function(results) { return advanced.wcagComplianceScore(results); };
A11yAuditor.prototype.analyzeAccessibilityTree = function(html) { return advanced.analyzeAccessibilityTree(html); };
A11yAuditor.prototype.analyzeFocusOrder = function(html) { return advanced.analyzeFocusOrder(html); };
A11yAuditor.prototype.analyzeAriaUsage = function(html) { return advanced.analyzeAriaUsage(html); };
A11yAuditor.prototype.semanticAnalysis = function(html) { return advanced.semanticAnalysis(html); };
A11yAuditor.prototype.contrastRatio = function(fg, bg) { return advanced.contrastRatio(fg, bg); };
A11yAuditor.prototype.generateAdvancedReport = function(html) {
  const auditResult = this.audit(html);
  return {
    audit: auditResult,
    wcag: this.wcagComplianceScore(auditResult),
    tree: this.analyzeAccessibilityTree(html),
    focus: this.analyzeFocusOrder(html),
    aria: this.analyzeAriaUsage(html),
    semantic: this.semanticAnalysis(html)
  };
};

A11yAuditor.advanced = advanced;

module.exports = { A11yAuditor, WCAG_RULES };
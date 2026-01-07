/**
 * Utility to view contact form submissions saved in localStorage
 * 
 * Usage in browser console:
 * import { viewSubmissions, clearSubmissions, exportSubmissions } from './utils/viewSubmissions';
 * 
 * Or run directly in browser console:
 */

export const viewSubmissions = () => {
  const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
  
  if (submissions.length === 0) {
    console.log('No submissions found in localStorage.');
    return [];
  }
  
  console.log(`Found ${submissions.length} submission(s):`);
  console.table(submissions);
  return submissions;
};

export const clearSubmissions = () => {
  localStorage.removeItem('contactSubmissions');
  console.log('All submissions cleared from localStorage.');
};

export const exportSubmissions = () => {
  const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
  
  if (submissions.length === 0) {
    console.log('No submissions to export.');
    return;
  }
  
  const dataStr = JSON.stringify(submissions, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `contact-submissions-${new Date().toISOString()}.json`;
  link.click();
  URL.revokeObjectURL(url);
  
  console.log('Submissions exported successfully!');
};

// For direct use in browser console
if (typeof window !== 'undefined') {
  window.viewSubmissions = viewSubmissions;
  window.clearSubmissions = clearSubmissions;
  window.exportSubmissions = exportSubmissions;
  
  console.log('Contact form utilities loaded!');
  console.log('Use: viewSubmissions(), clearSubmissions(), or exportSubmissions()');
}


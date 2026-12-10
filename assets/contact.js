const brief = document.querySelector('#brief');
const status = document.querySelector('#brief-status');

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    brief.elements.service.value = link.dataset.service;
    status.hidden = true;
  });
}

function projectBrief() {
  const details = brief.elements.details;
  details.setCustomValidity(details.value.trim() || !details.value ? '' : 'Describe what you want the project to do.');
  if (!brief.reportValidity()) return '';
  const business = brief.elements.business.value.trim();
  return [
    'Project brief for Maplefield Software',
    'Project type: ' + brief.elements.service.value,
    ...(business ? ['Business: ' + business] : []),
    '',
    details.value.trim(),
    '',
  ].join('\n');
}

function showStatus(message) {
  status.textContent = message;
  status.hidden = false;
}

brief.elements.details.addEventListener('input', () => brief.elements.details.setCustomValidity(''));

brief.addEventListener('submit', event => {
  event.preventDefault();
  const content = projectBrief();
  if (!content) return;
  const addressees = [...document.querySelectorAll('.contact-addresses a')]
    .map(link => link.getAttribute('href').slice('mailto:'.length)).join(',');
  const subject = 'Project inquiry — ' + brief.elements.service.value;
  const message = content.replaceAll('\n', '\r\n');
  const draftLink = 'mailto:' + addressees + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
  window.location.href = draftLink;
  showStatus('Review the draft in your email app before sending. You can also copy or download the brief.');
});

document.querySelector('#download-brief').addEventListener('click', () => {
  const content = projectBrief();
  if (!content) return;
  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'maplefield-project-brief.txt';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showStatus('Your project brief is ready to share.');
});

document.querySelector('#copy-brief').addEventListener('click', async () => {
  const content = projectBrief();
  if (!content) return;
  try {
    await navigator.clipboard.writeText(content);
    showStatus('Project brief copied.');
  } catch {
    showStatus('Clipboard access is unavailable. Use Download brief to save a copy.');
  }
});

'use strict';

function compareVersions(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] ?? 0;
    const y = b[i] ?? 0;
    if (x !== y) return x < y ? -1 : 1;
  }
  return 0;
}

// * "2.5.X" is the 2.5 patch line, so X sorts after any real patch number
function parseVersion(title) {
  const match = /^v?(\d+(?:\.(?:\d+|x))*)$/i.exec(title.trim());
  if (!match) return null;
  return match[1]
    .split('.')
    .map(part => (/x/i.test(part) ? Infinity : Number(part)));
}

module.exports = { compareVersions, parseVersion };

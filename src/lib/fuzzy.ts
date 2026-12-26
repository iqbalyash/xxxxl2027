function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9+&]+/g, " ")
    .trim();
}

function isSubsequence(needle: string, haystack: string): boolean {
  let index = 0;
  for (const char of haystack) {
    if (char === needle[index]) {
      index += 1;
      if (index === needle.length) {
        return true;
      }
    }
  }
  return needle.length === 0;
}

function tokenMatches(token: string, haystack: string): boolean {
  if (haystack.includes(token)) {
    return true;
  }
  if (token.length >= 3 && isSubsequence(token, haystack.replace(/ /g, ""))) {
    return true;
  }
  return haystack.split(" ").some((word) => {
    if (word.startsWith(token) || token.startsWith(word)) {
      return true;
    }
    return token.length >= 4 && isSubsequence(token, word);
  });
}

export function fuzzyMatch(query: string, fields: string[]): boolean {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) {
    return true;
  }

  const haystack = normalize(fields.join(" "));
  return normalizedQuery
    .split(" ")
    .filter(Boolean)
    .every((token) => tokenMatches(token, haystack));
}

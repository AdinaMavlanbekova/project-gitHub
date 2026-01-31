export function splitBySentencesHalf(text: string): [string, string] {
  if (!text) return ['', ''];

  const parts = text.match(/[^.!?…]+(?:\.\.\.|[.!?…])[\])"'»”]*\s*/g);

  if (!parts) return [text, ''];

  const lens = parts.map(p => p.trim().length);
  const total = lens.reduce((a, b) => a + b, 0);
  const target = total / 2;

  let acc = 0;
  let splitIdx = parts.length; 
  for (let i = 0; i < parts.length; i++) {
    acc += lens[i];
    if (acc >= target) {
      splitIdx = i + 1; 
      break;
    }
  }

  const left = parts.slice(0, splitIdx).join('').trim();
  const right = parts.slice(splitIdx).join('').trim();
  return [left, right];
}

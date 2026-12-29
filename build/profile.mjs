import { parse } from 'yaml';

// Reads profile.yaml and fills in {name} wherever the wording uses a value from `facts`.
export function parseProfile(source) {
  const data = parse(source);
  const fill = (value) => {
    if (typeof value === 'string') {
      return value.trim().replace(/\{(\w+)\}/g, (_, name) => {
        if (!Object.hasOwn(data.facts, name)) throw new Error(`profile.yaml uses {${name}}, which is not in facts`);
        return data.facts[name];
      });
    }
    if (Array.isArray(value)) return value.map(fill);
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, fill(item)]));
    }
    return value;
  };
  return fill(data);
}

export const escape = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const year = (date) => String(date).slice(0, 4);

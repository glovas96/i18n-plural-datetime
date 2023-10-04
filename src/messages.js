const ITEM_WORD = {
  en: { one: 'item', other: 'items' },
  ru: { one: 'предмет', few: 'предмета', many: 'предметов', other: 'предметов' },
  ar: { zero: 'عناصر', one: 'عنصر', two: 'عنصران', few: 'عناصر', many: 'عنصر', other: 'عنصر' },
};

export function itemsPhrase(locale, count) {
  const rules = new Intl.PluralRules(locale);
  const form = rules.select(count);
  const table = ITEM_WORD[locale] ?? ITEM_WORD.en;
  const word = table[form] ?? table.other;
  return `${count} ${word} (${form})`;
}

export function namesList(locale, names) {
  return new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' }).format(names);
}

export function formatNow(locale) {
  const when = new Date('2022-06-15T14:30:00');
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(when);
}
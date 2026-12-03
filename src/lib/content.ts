import { getCollection, type CollectionKey } from 'astro:content';

const dateFormat = new Intl.DateTimeFormat('zh-CN', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export async function getPublishedEntries<Collection extends CollectionKey>(collection: Collection) {
  const entries = await getCollection(collection, (entry) => !entry.data.draft);
  return entries.sort((first, second) => second.data.date.localeCompare(first.data.date));
}

export function formatDate(date: string) {
  return dateFormat.format(new Date(date));
}

export function entryHref(collection: Exclude<CollectionKey, 'timeline'>, id: string) {
  const slug = id.split('/').map(encodeURIComponent).join('/');
  return `/${collection}/${slug}/`;
}


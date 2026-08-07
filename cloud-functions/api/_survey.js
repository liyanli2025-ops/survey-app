import { getStore } from '@edgeone/pages-blob';

export const SURVEY = {
  surveyId: 'community-space-2026',
  title: '如果社区新增一处公共空间，你最希望它是什么？',
  options: [
    { id: 'A', label: '绿荫休憩花园' },
    { id: 'B', label: '运动健身场地' },
    { id: 'C', label: '共享阅读空间' },
  ],
};

export function getVoteStore() {
  return getStore({ name: 'survey-votes', consistency: 'strong' });
}

export function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

export async function collectStats(store) {
  const { blobs } = await store.list({ prefix: 'votes/', consistency: 'strong' });
  const records = await Promise.all(
    blobs.map(blob => store.get(blob.key, { type: 'json', consistency: 'strong' }))
  );
  const counts = { A: 0, B: 0, C: 0 };
  records.forEach(record => {
    if (record && counts[record.choice] !== undefined) counts[record.choice] += 1;
  });
  const options = SURVEY.options.map(option => ({ ...option, votes: counts[option.id] }));

  return {
    ...SURVEY,
    options,
    total: records.length,
    source: {
      name: 'EdgeOne Blob 实时调查数据',
      syncedAt: new Date().toISOString(),
    },
  };
}

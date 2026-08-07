import { collectStats, getVoteStore, json } from './_survey.js';

export async function onRequestPost({ request }) {
  try {
    const body = await request.json();
    const choice = String(body.choice || '').toUpperCase();
    const voterId = String(body.voterId || '').trim();

    if (!['A', 'B', 'C'].includes(choice)) return json({ error: '请选择有效选项' }, 400);
    if (!/^[a-zA-Z0-9-]{16,80}$/.test(voterId)) return json({ error: '匿名用户标识无效' }, 400);

    const store = getVoteStore();
    const key = `votes/${voterId}.json`;
    const existing = await store.get(key, { type: 'json', consistency: 'strong' });
    if (existing) {
      return json({
        success: true,
        duplicate: true,
        choice: existing.choice,
        stats: await collectStats(store),
      });
    }

    await store.setJSON(key, { choice, createdAt: new Date().toISOString() }, { onlyIfNew: true });
    return json({
      success: true,
      duplicate: false,
      choice,
      stats: await collectStats(store),
    });
  } catch (error) {
    return json({ error: '投票提交失败', detail: error.message }, 500);
  }
}

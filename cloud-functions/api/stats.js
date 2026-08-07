import { collectStats, getVoteStore, json } from './_survey.js';

export async function onRequestGet() {
  try {
    return json(await collectStats(getVoteStore()));
  } catch (error) {
    return json({ error: '调查结果读取失败', detail: error.message }, 500);
  }
}

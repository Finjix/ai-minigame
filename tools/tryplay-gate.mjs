// 微信「线上版本」含全部历史。只放行明确为空或全部已下线的列表。
const PUBLISHING = 1, ONLINE = 2, OFFLINE = 3;

export async function assertAllOffline(appid, readPage) {
  const seen = new Set();
  const blockers = [];
  let total;
  for (let page = 0; ; page++) {
    const { total_count: count, version_list: list } = await readPage(page);
    if (!Number.isSafeInteger(count) || count < 0 || !Array.isArray(list)
        || (page > 0 && count !== total) || seen.size + list.length > count
        || (!list.length && seen.size < count)) {
      throw new Error(`${appid} 线上版本列表不完整或已变化，禁止上线，请重新查询`);
    }
    total = count;
    for (const item of list) {
      const id = item?.version_id;
      if (item?.appid !== appid || !Number.isSafeInteger(id) || id <= 0 || seen.has(id)) {
        throw new Error(`${appid} 线上版本的 AppID 或版本 ID 异常，禁止上线`);
      }
      seen.add(id);
      if (item.state === OFFLINE) continue;
      const state = item.state === ONLINE ? '已发布，须先下线' : item.state === PUBLISHING ? '发布中' : '状态未知';
      blockers.push(`ID ${id} ${item.custom_version || ''}（${state}）`);
    }
    if (seen.size === total) break;
  }
  if (blockers.length) throw new Error(`${appid} 禁止上线，${blockers.join('、')}`);
  return seen.size;
}

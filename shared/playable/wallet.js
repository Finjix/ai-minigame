// stack 只负责背上的模型。收款跟随移动中的主角，落到背上才可花，超出显示高度仍全额入账。
export function createWallet(stack, limit, makeItem, onPick) {
  let extra = 0, pending = 0;
  const slots = Array.from({ length: limit }, (_, i) => stack.slot(i));
  const target = () => slots[Math.min(stack.n, limit - 1)]();
  function arrive(item) {
    pending--;
    if (stack.n < limit) stack.put(item);
    else {
      extra++;
      item.kill();
    }
    onPick();
  }
  return {
    get n() { return stack.n + extra; },
    get pending() { return pending; },
    receive(from, count) {
      for (let i = 0; i < count; i++) {
        pending++;
        makeItem(from, { pop: true }).goto(target, 0.24 + i * 0.05, 0.85, arrive);
      }
    },
    pop() {
      if (!extra) return stack.pop();
      extra--;
      const top = stack.items[stack.n - 1];
      return makeItem(top.p, { ry: top.ry });
    },
  };
}

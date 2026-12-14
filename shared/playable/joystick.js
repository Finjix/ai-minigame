// 单位为宽 1080 的界面逻辑像素。超出行程后底座跟随手指，缩短反向所需的回划距离。
const RADIUS = 36;

export function createJoystick() {
  return {
    id: null, x: 0, y: 0, dx: 0, dy: 0, vx: 0, vz: 0,
    start(id, x, y) {
      this.id = id;
      this.x = x;
      this.y = y;
    },
    move(x, y, { R, U }) {
      const dx = x - this.x, dy = y - this.y;
      const distance = Math.hypot(dx, dy);
      const scale = distance > RADIUS ? RADIUS / distance : 1;
      this.dx = dx * scale;
      this.dy = dy * scale;
      if (distance > RADIUS) {
        this.x = x - this.dx;
        this.y = y - this.dy;
      }
      if (distance === 0) {
        this.vx = this.vz = 0;
        return;
      }
      // 反解地面位移在相机右、上轴的投影，抵消俯视造成的纵向缩短。
      const det = R[0] * U[2] - R[2] * U[0];
      const vx = (dx * U[2] + dy * R[2]) / det;
      const vz = (-dy * R[0] - dx * U[0]) / det;
      const speed = Math.sqrt(Math.min(1, distance / RADIUS));
      const k = speed / Math.hypot(vx, vz);
      this.vx = vx * k;
      this.vz = vz * k;
    },
    reset() {
      this.id = null;
      this.dx = this.dy = this.vx = this.vz = 0;
    },
  };
}

// 手动输入已经归一化并带有力度，转身不再经过自动寻路用的插值。
export function moveManual(hero, input, speed, dt, moveChar) {
  if (!input.vx && !input.vz) return;
  hero.heading = Math.atan2(input.vx, input.vz);
  moveChar(hero, input.vx * speed, input.vz * speed, dt);
}

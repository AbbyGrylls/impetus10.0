// All timing (seconds) and pile angles in one place.
// Speed of editions 1-9: 1 = normal, 0.5 = half speed, 2 = twice as fast
export const PAPER_SPEED = 1.2;

const START = 0.95; // when the first paper starts
const GAPS = [0, 1.4, 2.55, 3.5, 4.3, 5.02, 5.68, 6.28, 6.84]; // each paper's delay after the first
const HOLD = [0.7, 0.6, 0.52, 0.46, 0.42, 0.4, 0.38, 0.36, 0.34]; // how long each press takes

export const LAND = GAPS.map((t) => START + t / PAPER_SPEED);
export const PRESS = HOLD.map((t) => t / PAPER_SPEED);
export const TENTH = LAND[8] + PRESS[8] + 0.17; // follows the ninth automatically
export const ZOOM = 2.2; // camera push into the tenth paper
export const ZOOM_STEPS = [0.25, 0.5, 0.75, 1]; // how far in each click goes
// Hand-picked so that neither direction nor angle follows a pattern. Last = 10th paper.
export const TILT = [-4, -11, 6.5, 2, -7.5, 12.5, 9, -1.5, -13, 5.5];
export const OFFSET = [[-2, 1], [3, -2], [-3.5, -1], [1.5, 2.5], [3, 1], [-1, -3], [-3, 2], [2.5, -1.5], [0, 1]]; // [vw, vh]
export const SEEN = "impetus-intro";
export const LOGO = "/impetus-logo.png";

// The whole intro in one place. Times are in seconds.
export const SPEED = 1; // 1 = normal, 0.5 = half speed, 2 = twice as fast

// Editions 1-9 are thrown onto the desk, each sooner and quicker than the last
export const THROW = [0, 0.85, 1.45, 1.93, 2.33, 2.66, 2.94, 3.18, 3.39]; // when each leaves the hand
export const FLIGHT = [0.7, 0.66, 0.6, 0.55, 0.5, 0.46, 0.42, 0.4, 0.4]; // how long each is in the air
// Hand-picked so neither side nor angle follows a pattern
export const FROM = [[-1, 0.35], [1, -0.3], [0.25, 1], [-1, -0.5], [1, 0.45], [-0.3, -1], [1, 0.1], [-1, 0.6], [0.4, -1]]; // direction: [x, y]
export const TILT = [-3.5, 4.5, -6, 2, -4, 6.5, -1.5, 3.5, -5]; // degrees
export const OFFSET = [[-1, 1], [1.5, -1], [-2, -1], [1, 1.5], [2, 0.5], [-1, -2], [-2, 1], [1.5, -1], [0, 0.5]]; // [vw, vh]

// The tenth is thrown last, held for a beat, then the camera pushes into it
export const TENTH = 3.8;
export const TENTH_TILT = 5.5;
export const PUSH = TENTH + 1.0;
export const PUSH_TIME = 1;
export const STRIKE = PUSH + 0.68; // two slashes cross out 10.0 and leave the X
export const DETAILS = STRIKE + 0.42; // sponsor, countdown, dates

export const SEEN = "impetus-intro";
export const LOGO = "/impetusLogo.png";

/** Taunt ids – the text is translated on each client (see `taunt*` keys in i18n). */
export const TAUNTS = ["taunt1", "taunt2", "taunt3", "taunt4", "taunt5", "taunt6"] as const;
export type TauntId = (typeof TAUNTS)[number];

/** Special round events – the text is translated on each client (see `ev_*` keys in i18n). */
export const EVENTS = ["double", "blitz", "nohint"] as const;
export type EventId = (typeof EVENTS)[number];

export const REACTIONS = ["😂", "🔥", "😱", "👏", "🤡", "💀", "🫶", "🌶️"];

export const AVATARS = ["🦙", "🐸", "🦊", "🐙", "🦖", "🐼", "🦄", "🐧", "🌵", "🌮", "👽", "🤠"];

export const ROUND_MS = 20_000;
/** Answer time in a blitz round. */
export const BLITZ_MS = 10_000;
/** Extra time for a player with a comeback joker. */
export const COMEBACK_EXTRA_MS = 10_000;
/** A correct answer within this time earns the speed bonus. */
export const SPEED_MS = 5_000;

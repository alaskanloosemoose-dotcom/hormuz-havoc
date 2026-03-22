// ============================================================
// HORMUZ HAVOC 2026 — Game Data
// Trump tweets, Iranian escalations, sarcastic facts
// Based on original HTML prototype + 2026 real-world events
// Sources: NYT 2026-03-17, Guardian 2026-03-22, Al Jazeera 2026-03-17
// ============================================================

import { TrumpTweet, LogEntry, LogLevel } from "./types";

// ============================================================
// TRUMP TWEETS — 12 total (6 original + 6 new 2026-style)
// ============================================================
export const TRUMP_TWEETS: TrumpTweet[] = [
  // Original 6 — classic Trump military bravado
  {
    id: 1,
    text: "The Strait of Hormuz is a TOTAL DISASTER! Iran is being very rude. We are going to open it so fast your head will spin! Nobody has ever seen anything like it. MAGA! 🇺🇸",
    handle: "@realDonaldTrump",
    likes: "847K",
    retweets: "312K",
  },
  {
    id: 2,
    text: "Just spoke with the King of Oman. GREAT guy. Very smart. He says the tankers are beautiful. Iran is a mess! Their boats are tiny and SAD. We have the BIGGEST boats! 🚢",
    handle: "@realDonaldTrump",
    likes: "623K",
    retweets: "198K",
  },
  {
    id: 3,
    text: "My generals tell me we have the BEST minesweepers in the world. They are like vacuum cleaners for the ocean. Very clean! Iran's mines are cheap and poorly made. Loser mines! 💣",
    handle: "@realDonaldTrump",
    likes: "512K",
    retweets: "167K",
  },
  {
    id: 4,
    text: "Oil prices are too high because of Sleepy Iran. We are doing a GREAT job. The best job ever done in the history of straits. Maybe the best job in the history of water! 🛢️",
    handle: "@realDonaldTrump",
    likes: "934K",
    retweets: "445K",
  },
  {
    id: 5,
    text: "The FAKE NEWS media says the Strait is closed. WRONG! It's open for business if you have the guts. I have the guts. Tremendous guts. The biggest guts. Ask anyone! 💪",
    handle: "@realDonaldTrump",
    likes: "1.2M",
    retweets: "567K",
  },
  {
    id: 6,
    text: "Iran is playing games. BIG mistake! We have the biggest boats. The most powerful boats. Beautiful boats. You'll see what happens. It won't be pretty for them! ⚓",
    handle: "@realDonaldTrump",
    likes: "789K",
    retweets: "334K",
  },
  // New 6 — 2026-style based on real ultimatums and events
  {
    id: 7,
    text: "I gave Iran 48 HOURS. The clock is ticking! Tick-tock, Tehran! Open the Strait or NO MORE POWER PLANTS! I don't make empty threats. Ask North Korea. Ask everyone! ⏰🔥",
    handle: "@realDonaldTrump",
    likes: "2.1M",
    retweets: "891K",
  },
  {
    id: 8,
    text: "The Strait will 'open itself' once they see our BEAUTIFUL fleet. It's called leverage. I wrote the book on it. Literally. 'The Art of the Deal.' Read it, Iran! 📚",
    handle: "@realDonaldTrump",
    likes: "1.5M",
    retweets: "623K",
  },
  {
    id: 9,
    text: "Iran is clogging up the Strait with tiny loser boats. So pathetic. We have the BEST plumbers in the Navy! They will drain the strait of Iranian nonsense. #DrainTheStrait 🚽",
    handle: "@realDonaldTrump",
    likes: "1.8M",
    retweets: "712K",
  },
  {
    id: 10,
    text: "Just heard the tankers are moving. I made it happen. Nobody else could. Not Obama. Not Sleepy Joe. Only ME. I am the greatest Admiral in the history of Admirals! ⭐⭐⭐⭐⭐",
    handle: "@realDonaldTrump",
    likes: "3.2M",
    retweets: "1.1M",
  },
  {
    id: 11,
    text: "NATO wants to help? NO THANKS! We don't need allies. We have the BEST missiles. They go 'whoosh' and then BOOM! Very impressive. Iran is shaking. Literally shaking! 🚀💥",
    handle: "@realDonaldTrump",
    likes: "987K",
    retweets: "445K",
  },
  {
    id: 12,
    text: "The Hormuz Peace Board is a total HOAX invented by the Deep State! Only I can bring peace through STRENGTH. Iran is begging. They're calling. I'm not answering. SAD! 📵",
    handle: "@realDonaldTrump",
    likes: "1.4M",
    retweets: "567K",
  },
];

// ============================================================
// IRANIAN ESCALATION EVENTS
// Random events that fire each phase
// ============================================================
export interface EscalationEvent {
  text: string;
  level: LogLevel;
  oilFlowDelta: number;
  economyDelta: number;
  fleetDelta: number;
  explosionType?: "explosion" | "missile" | "mine" | "swarm";
}

export const IRANIAN_ESCALATIONS: EscalationEvent[] = [
  {
    text: "🚤 Iranian swarm boats detected! 12 speedboats approaching convoy at high speed!",
    level: "danger",
    oilFlowDelta: -8,
    economyDelta: -5,
    fleetDelta: -10,
    explosionType: "swarm",
  },
  {
    text: "💣 Mine detected! USS Minesweeper reports contact. Detonation imminent!",
    level: "danger",
    oilFlowDelta: -5,
    economyDelta: -3,
    fleetDelta: -8,
    explosionType: "mine",
  },
  {
    text: "🚀 Iranian missile launch detected from Qeshm Island! Evasive maneuvers!",
    level: "danger",
    oilFlowDelta: -10,
    economyDelta: -8,
    fleetDelta: -12,
    explosionType: "missile",
  },
  {
    text: "📡 Iranian electronic warfare jamming coalition communications. Chaos ensues!",
    level: "warning",
    oilFlowDelta: -3,
    economyDelta: -6,
    fleetDelta: -2,
  },
  {
    text: "🛸 Iranian drone swarm detected! 47 drones inbound. This is fine. Everything is fine.",
    level: "danger",
    oilFlowDelta: -7,
    economyDelta: -4,
    fleetDelta: -9,
    explosionType: "explosion",
  },
  {
    text: "⚓ Iranian Revolutionary Guard seizes a Panamanian tanker. Crew demands tea.",
    level: "warning",
    oilFlowDelta: -12,
    economyDelta: -10,
    fleetDelta: -3,
  },
  {
    text: "🌊 Iranian submarines spotted! They're playing 'Yellow Submarine' on sonar. Unnerving.",
    level: "warning",
    oilFlowDelta: -4,
    economyDelta: -2,
    fleetDelta: -6,
  },
  {
    text: "📺 Iranian state TV announces 'total victory' despite losing 3 speedboats. Bold strategy.",
    level: "info",
    oilFlowDelta: -2,
    economyDelta: -1,
    fleetDelta: 0,
  },
  {
    text: "🏴‍☠️ Houthi allies launch solidarity attack from Yemen. They missed. By a lot.",
    level: "warning",
    oilFlowDelta: -5,
    economyDelta: -7,
    fleetDelta: -4,
    explosionType: "missile",
  },
  {
    text: "💰 Oil futures spike 15% on news of escalation. Wall Street is thrilled. You are not.",
    level: "warning",
    oilFlowDelta: -3,
    economyDelta: -12,
    fleetDelta: 0,
  },
];

// ============================================================
// ACTION OUTCOMES — what happens when player takes action
// ============================================================
export interface ActionOutcome {
  successText: string;
  failText: string;
  successChance: number; // 0-1
  successDeltas: { oilFlow: number; economy: number; fleet: number };
  failDeltas: { oilFlow: number; economy: number; fleet: number };
  explosionType?: "explosion" | "missile" | "mine" | "swarm";
}

export const ACTION_OUTCOMES: Record<string, ActionOutcome> = {
  minesweep: {
    successText: "⚓ Minesweep successful! 3 Iranian mines neutralized. The sea is slightly less explodey.",
    failText: "💥 Minesweeper hit a mine! Ironic. Very ironic. The crew is fine but embarrassed.",
    successChance: 0.75,
    successDeltas: { oilFlow: 12, economy: 5, fleet: 3 },
    failDeltas: { oilFlow: -5, economy: -3, fleet: -15 },
    explosionType: "mine",
  },
  escort: {
    successText: "🚢 Convoy escort successful! 2 tankers safely through. Oil flowing like Trump's hair in the wind.",
    failText: "🚤 Escort ambushed by swarm boats! Tanker damaged. Insurance rates just went up 400%.",
    successChance: 0.7,
    successDeltas: { oilFlow: 18, economy: 12, fleet: 5 },
    failDeltas: { oilFlow: -8, economy: -10, fleet: -12 },
    explosionType: "swarm",
  },
  airstrike: {
    successText: "✈️ Air strike on Iranian missile battery! Direct hit! The explosion was BEAUTIFUL. Very beautiful.",
    failText: "✈️ Air strike missed! Pilot blamed GPS. Iran is laughing. Trump is tweeting.",
    successChance: 0.65,
    successDeltas: { oilFlow: 8, economy: 3, fleet: 15 },
    failDeltas: { oilFlow: -3, economy: -8, fleet: -5 },
    explosionType: "explosion",
  },
  diplomacy: {
    successText: "📞 Diplomatic call successful! Iran agrees to 'temporary pause.' They're lying but it buys time.",
    failText: "📞 Iran hung up. Then called back to say 'Death to America.' Then hung up again.",
    successChance: 0.5,
    successDeltas: { oilFlow: 5, economy: 15, fleet: 8 },
    failDeltas: { oilFlow: -2, economy: -15, fleet: -2 },
  },
};

// ============================================================
// SARCASTIC LOADING FACTS
// ============================================================
export const LOADING_FACTS: string[] = [
  "FACT: The Strait of Hormuz is 21 miles wide at its narrowest point. Trump says it's 'too narrow, very poorly designed by Obama.'",
  "FACT: 20% of the world's oil passes through the Strait of Hormuz. Trump calls it 'The Big Oil Pipe in the Ocean.'",
  "FACT: Iran has used speedboat swarms as a military tactic since the 1980s. Trump calls them 'Loser Jet Skis.'",
  "FACT: Minesweeping is a slow, dangerous process. Trump wants it done 'at the speed of light, maybe faster.'",
  "FACT: The Strait of Hormuz is named after the ancient city of Hormuz. Trump wants to rename it 'Trump Strait.'",
  "FACT: In March 2026, Trump gave Iran a 48-hour ultimatum to open the Strait. Iran said 'lol no.' This game is based on that.",
  "FACT: The US Navy has operated in the Persian Gulf since 1949. Trump says he invented the Navy.",
  "FACT: Iran's Revolutionary Guard Corps has 125,000 personnel. Trump says 'we have more. Much more. The best personnel.'",
  "FACT: A single supertanker carries 2 million barrels of oil. Trump says he once carried 3 million barrels. In his hands.",
  "FACT: The Strait of Hormuz has never been fully closed in modern history. Until now. Thanks, everyone.",
];

// ============================================================
// SNARKY LOG MESSAGES — flavor text for phase advances
// ============================================================
export const PHASE_MESSAGES: string[] = [
  "📡 CENTCOM updates threat assessment. Threat level: 'Extremely Tweety'",
  "🛢️ Oil markets react to latest developments. Analysts confused. Traders panicking.",
  "📰 CNN: 'Is This The End Of Oil?' Fox News: 'Trump Saves Oil.' Both wrong.",
  "🌍 UN Security Council holds emergency meeting. Nothing happens. As usual.",
  "💹 Stock market drops 3%. Trump blames Biden. Biden blames Iran. Iran blames Israel.",
  "🛸 Satellite imagery shows Iranian activity. Or maybe it's a BBQ. Hard to tell.",
  "📻 Radio intercept: Iranian commander says 'we are winning.' His troops disagree.",
  "⚓ Fifth Fleet repositions assets. Very impressive assets. The best assets.",
  "🤝 Saudi Arabia offers to mediate. Everyone ignores them. They go back to golf.",
  "🌊 Weather report: Rough seas in the Strait. Iranian speedboats struggling. Karma.",
];

// ============================================================
// WIN/LOSE MESSAGES
// ============================================================
export const WIN_MESSAGES = [
  "🎉 VICTORY! The Strait of Hormuz is OPEN! Oil flows freely! Trump takes full credit despite doing nothing!",
  "🏆 MISSION ACCOMPLISHED! (For real this time, not like that other time.) You are a HERO!",
  "⭐ TREMENDOUS SUCCESS! The greatest reopening of a strait in the history of straits! Maybe ever!",
];

export const LOSE_MESSAGES = {
  economy: [
    "💸 ECONOMIC COLLAPSE! The global economy has imploded. Gas costs $47/gallon. Thanks, Admiral.",
    "📉 BANKRUPTCY! The coalition is broke. Trump says 'I know a great bankruptcy lawyer.' It's him.",
  ],
  fleet: [
    "⚓ FLEET DESTROYED! Iran sank everything. The ocean is now 40% American warship.",
    "🚢 NAVAL DISASTER! The Fifth Fleet is at the bottom of the Persian Gulf. Very sad.",
  ],
};

// ============================================================
// ADMIRAL NAMES for high score table
// ============================================================
export const ADMIRAL_TITLES = [
  "Admiral",
  "Vice Admiral",
  "Rear Admiral",
  "Fleet Admiral",
  "Grand Admiral",
  "Supreme Admiral",
  "Tremendous Admiral",
  "The Best Admiral",
];

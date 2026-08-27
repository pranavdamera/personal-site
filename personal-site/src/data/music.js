/**
 * Music.
 *
 * Add a piece by dropping an object into `pieces`. Any field left out is
 * simply not rendered — an entry with no media shows as a listed piece
 * without a player, and the page never claims a recording that isn't there.
 *
 *   {
 *     id: "raga-yaman",                 // unique, used as a react key
 *     title: "Raga Yaman — alaap",
 *     kind: "solo",                     // "solo" | "ensemble" | "study"
 *     instrument: "Bansuri",            // shown under the title
 *     with: "with Arjun on tabla",      // optional collaborators line
 *     year: "2026",
 *     note: "One take, no click...",     // a sentence of context
 *     youtube: "XXXXXXXXXXX",           // 11-char video ID, not the full URL
 *     audio: "/music/raga-yaman.mp3",   // file in /public/music
 *     duration: "4:12",                 // optional, display only
 *   }
 */

export const pieces = [];

export const kinds = ["solo", "ensemble", "study"];

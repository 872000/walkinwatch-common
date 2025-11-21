// export const WEBSOCKET_EVENT = {
//   AUTH: 'auth',
//   ERROR: 'error',
//   CLINICS_GET: 'clinics_get',
//   CLINICS_UPDATE: 'clinics_update',

//   // clinic events
//   CLINICS_GET: "clinics_get",
//   CLINICS_UPDATE: "clinics_update",

//   // ⭐ ADD THIS NEW ONE
//   TOKEN_FLOW: 'token_flow',
// } as const;


// export const WEBSOCKET_EVENT = {
//   AUTH: "auth",
//   ERROR: "error",

//   // Clinic events
//   CLINICS_GET: "clinics_get",
//   CLINICS_UPDATE: "clinics_update",

//   // Token event
//   TOKEN_FLOW: "token_flow",
// } as const;


// export const WEBSOCKET_EVENT = {
//   AUTH: "auth",
//   ERROR: "error",
//   CLINICS_GET: "clinics_get",
//   CLINICS_UPDATE: "clinics_update",

//   TOKEN_FLOW: "token_flow",

//   // 🔥 ADD THESE
//   TOKEN_UPDATE: "token_update",
//   TOKEN_REMOVAL: "token_removal",
// } as const;


// // src/constants/websockets.ts
// export const WEBSOCKET_EVENT = {
//   TOKEN_FLOW: "token_flow",

//   // ✅ add these if they aren't there already
//   CLINICS_GET: "clinics_get",
//   CLINICS_UPDATE: "clinics_update",
//   ERROR: "error",
// } as const;

// export type WebsocketEventKey = keyof typeof WEBSOCKET_EVENT;
// export type WebsocketEventValue = (typeof WEBSOCKET_EVENT)[WebsocketEventKey];



// walkinwatch-common/src/constants/websockets.ts

// export const WEBSOCKET_EVENT = {
//   // Realtime token flow for walk-in queue
//   TOKEN_FLOW: "token_flow",

//   // Clinic realtime listing
//   CLINICS_GET: "clinics_get",
//   CLINICS_UPDATE: "clinics_update",

//   // Generic error
//   ERROR: "error",

//   /**
//    * Legacy events kept ONLY so old backend/frontend
//    * code can still compile while you migrate.
//    * You do NOT have to use them in new code.
//    */
//   AUTH: "auth",
//   TOKEN_UPDATE: "token_update",
//   TOKEN_REMOVAL: "token_removal",
// } as const;

// export type WebsocketEventKey = keyof typeof WEBSOCKET_EVENT;
// export type WebsocketEventValue = (typeof WEBSOCKET_EVENT)[WebsocketEventKey];


// src/constants/websockets.ts (in @walkinwatch/common)

export const WEBSOCKET_EVENT = {
  TOKEN_FLOW: "token_flow",

  // Clinics / availability
  CLINICS_GET: "clinics_get",
  CLINICS_UPDATE: "clinics_update",

  // Generic error channel
  ERROR: "error",
} as const;

export type WebsocketEventKey = keyof typeof WEBSOCKET_EVENT;
export type WebsocketEventValue = (typeof WEBSOCKET_EVENT)[WebsocketEventKey];

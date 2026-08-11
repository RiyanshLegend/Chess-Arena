# ♟️ Chess Arena

> **MASTER THE BOARD.**

Chess Arena is a modern, interactive chess platform designed to provide a clean, competitive and enjoyable chess experience directly in the browser.

Play against different levels of chess bots, customize your board, track your games and improve your skills.

---

## 🚀 Features

### ♟️ Play Against Bots

Choose your opponent based on your skill level:

| Bot | Difficulty | Approx. Rating |
|---|---|---:|
| 🟢 Noob Bot | Beginner | ~400 |
| 🟡 Medium Bot | Intermediate | ~1200 |
| 🔴 Magnus Bot | Grandmaster | 2800+ |

Each bot is designed to provide a different level of challenge.

---

### 🎮 Chess Gameplay

Chess Arena supports standard chess rules including:

- ✅ Legal move detection
- ✅ Check detection
- ✅ Checkmate detection
- ✅ Stalemate detection
- ✅ Castling
- ✅ En passant
- ✅ Pawn promotion
- ✅ Move history
- ✅ Captured pieces
- ✅ Last-move highlighting
- ✅ Legal-move indicators
- ✅ Game restart
- ✅ Resignation

---

## 🎨 Customization

Customize your chess experience with:

### Board Themes

- Classic
- Dark
- Wooden
- Neon

### Piece Styles

- Modern
- Classic
- Minimal

Additional settings include:

- 🔊 Sound
- 🎬 Move animations
- 🔢 Board coordinates
- 💡 Legal move indicators

---

## 💎 Chess Arena Premium

Chess Arena can include optional premium memberships for users who want additional features.

### FREE

**₹0/month**

- Play against Noob Bot
- Play against Medium Bot
- Basic themes
- Basic statistics
- Limited game history

### PRO

**₹99/month**

- Everything in Free
- Unlimited games
- Advanced statistics
- More themes
- More piece styles
- Game analysis
- Full game history
- Premium animations
- Ad-free experience

### ELITE

**₹249/month**

- Everything in Pro
- Advanced chess analysis
- Opening explorer
- Detailed performance dashboard
- Advanced game review
- Exclusive themes
- Elite profile badge

> Payment functionality should use a legitimate payment provider and secure server-side verification. Never store secret payment credentials in frontend code.

---

## 🧠 Chess Engine

The strongest bot can be powered by **Stockfish**, a powerful open-source chess engine.

Chess Arena can communicate with the engine through WebAssembly/Web Workers to calculate moves without freezing the user interface.

### Engine Architecture

```text
User
 │
 ▼
Chess Board
 │
 ▼
Chess Rules
 │
 ▼
Bot Controller
 │
 ▼
Stockfish Engine
 │
 ▼
Best Move
 │
 ▼
Chess Board

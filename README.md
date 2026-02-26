# BiteSpeed Chatbot Flow Builder

A production-grade visual chatbot flow builder built with **React**, **TypeScript**, and **React Flow**. Drag message nodes onto a canvas, connect them with edges, edit content in a sidebar, and save flows with validation.

> Built as a frontend assignment for [BiteSpeed](https://www.bitespeed.io/).

## 🚀 Live Demo

🔗 **[Deployed URL]** — *(replace with your Vercel/Netlify link after deploy)*

## ✨ Features

- **Drag & drop** — Drag node cards from the sidebar onto the canvas
- **Visual connections** — Connect nodes via source/target handles (smooth-step edges with arrowheads)
- **Connection guards** — Max 1 outgoing edge per source handle; self-loops blocked
- **Real-time editing** — Click a node to edit its message text in the sidebar
- **Save validation** — Error banner if >1 node has no incoming edge; green success otherwise
- **Auto-dismiss banners** — Success/error notifications clear after 3 seconds
- **Selected edge highlight** — Clicked edges turn red for clear delete feedback
- **Keyboard delete** — Press `Delete` to remove selected nodes or edges
- **Local storage persistence** — Flow survives page refreshes
- **Config-driven extensibility** — Add new node types by editing a single config file

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Canvas | React Flow (v11) |
| Icons | react-icons |
| Styling | Custom CSS (no UI libraries) |
| Fonts | Inter (Google Fonts) |

## 📦 Local Setup

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd BiteSpeed

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── nodes/
│   │   ├── TextNode.tsx           ← Custom node with teal header + handles
│   │   └── index.ts               ← Module-level nodeTypes registry
│   ├── panels/
│   │   ├── NodesPanel.tsx         ← Config-driven draggable card palette
│   │   └── SettingsPanel.tsx      ← Real-time textarea editor for nodes
│   ├── FlowCanvas.tsx             ← React Flow canvas wrapper
│   ├── TopBar.tsx                 ← Save button + animated banners
│   └── Sidebar.tsx                ← Orchestrates panel transitions
├── config/
│   └── nodeConfig.ts              ← Single source of truth for node types
├── hooks/
│   ├── useFlowState.ts            ← All nodes/edges state + callbacks
│   └── useFlowValidation.ts       ← Save-time graph validation
├── types/
│   └── index.ts                   ← TypeScript interfaces
├── styles/
│   └── globals.css                ← Design system with CSS variables
├── App.tsx
└── main.tsx
```

## 🧩 Adding New Node Types

The architecture is designed for extensibility. To add a new node type:

1. Create a new component in `src/components/nodes/` (e.g., `ImageNode.tsx`)
2. Register it in `src/components/nodes/index.ts`
3. Add an entry to the config array in `src/config/nodeConfig.ts`

That's it — the sidebar, drag-and-drop, and settings panel pick it up automatically.

## 📜 License

MIT

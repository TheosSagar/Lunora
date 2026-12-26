# 🌙 Lunora

**A lightweight, customizable desktop companion for Windows.**

Lunora is a desktop widget application built with **Tauri 2, Rust, TypeScript and CSS**. Its goal is to bring useful information and small productivity tools directly to your desktop through a clean, customizable interface.

The project is being developed with a focus on performance, modular architecture and a minimal user experience.

> 🚧 **Status: Early Development**
>
> Lunora is currently under active development. The initial focus is building a polished, draggable desktop clock with time and date functionality.

---

## ✨ Features

### Currently implemented

- **Digital Clock** – Displays the current local system time.
- **Date Display** – Shows the current weekday and date.
- **Draggable Window** – Move the clock widget anywhere on the desktop.
- **Transparent Interface** – Frameless window that blends with your desktop wallpaper.
- **Lightweight Updates** – Updates the clock once per minute rather than continuously.

### Planned Features

- [ ] Customizable clock themes and appearances.
- [ ] Persistent widget positioning.
- [ ] System Monitor – CPU, RAM and GPU usage.
- [ ] Battery information and monitoring.
- [ ] Desktop Pet – An interactive desktop companion.
- [ ] Task Manager – Manage daily tasks directly from the desktop.
- [ ] Pomodoro Timer – Focus and productivity sessions.
- [ ] Customizable widgets and layouts.
- [ ] Application settings and preferences.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Tauri 2 | Desktop application framework |
| Rust | Native Windows functionality |
| TypeScript | Application logic and interactions |
| HTML5 | Interface structure |
| CSS3 | Styling and visual design |
| Vite | Frontend development and build tooling |

### Why Tauri?

Lunora uses Tauri because it provides access to native desktop functionality while allowing the interface to be built with standard web technologies.

Rust will handle operating-system-level functionality, while TypeScript will handle the interface and lightweight interactions.

---

## 📁 Project Structure

```text
Lunora/
│
├── src/
│   ├── app/
│   │   └── app.ts
│   │
│   ├── features/
│   │   └── clock/
│   │       ├── clock.ts
│   │       ├── clock.view.ts
│   │       └── clock.css
│   │
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   │
│   └── main.ts
│
├── src-tauri/
│   ├── src/
│   │   ├── lib.rs
│   │   └── main.rs
│   │
│   ├── capabilities/
│   ├── icons/
│   ├── Cargo.toml
│   └── tauri.conf.json
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

The project follows a **feature-based architecture**, keeping individual features independent and making future development easier to maintain.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [Rust](https://www.rust-lang.org/tools/install)
- [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
- [Git](https://git-scm.com/)

For Windows development, configure the Microsoft C++ build tools and Rust prerequisites required by Tauri.

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/TheosSagar/Lunora.git
```

**2. Navigate into the project**

```bash
cd Lunora
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development application**

```bash
npm run tauri dev
```

---

## 🏗️ Building for Production

To build the desktop application:

```bash
npm run tauri build
```

The generated application bundles will be available inside the Tauri build output directory under:

```text
src-tauri/target/release/bundle/
```

---

## 🎯 Project Goals

Lunora aims to become more than just a desktop clock.

The long-term vision is to develop a collection of useful, customizable desktop widgets that provide everyday functionality without requiring users to open multiple applications.

The main development principles are:

- **Performance:** Keep resource consumption low.
- **Modularity:** Develop features independently.
- **Maintainability:** Keep the codebase organized and clean.
- **Customization:** Allow users to personalize their desktop experience.
- **Native Integration:** Use Rust and Tauri for operating-system functionality.

---

## 🗺️ Development Roadmap

| Stage | Goal | Status |
|---|---|---|
| 1 | Project setup and architecture | ✅ |
| 2 | Digital clock and date | ✅ |
| 3 | Transparent and draggable window | ✅ |
| 4 | Persistent widget positioning | 🔜 |
| 5 | Theme customization | Planned |
| 6 | System monitoring | Planned |
| 7 | Desktop pet | Planned |
| 8 | Productivity widgets | Planned |

*Roadmap status reflects the current development plan and may change.*

---

## 👨‍💻 Developer

**Sagar Chaurasiya**

GitHub: [@TheosSagar](https://github.com/TheosSagar)

---

⭐ **Lunora is a personal open-source development project. Contributions, suggestions and ideas are welcome.**

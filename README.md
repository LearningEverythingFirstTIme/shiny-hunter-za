# ✨ Shiny Hunter Z-A

A Sylveon-themed shiny hunting tracker for Pokémon Legends: Z-A, built with SvelteKit, TypeScript, Tailwind CSS, DaisyUI, and Firebase.

![Sylveon Theme](https://img.shields.io/badge/theme-sylveon-FFB7C5?style=flat-square)
![SvelteKit](https://img.shields.io/badge/SvelteKit-4A4A55?style=flat-square&logo=svelte&logoColor=FF3E00)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)

## 🎀 Features

- **📖 Pokédex** - Browse all 230 Z-A Pokémon with search and type filtering
- **✨ Hunts** - Track active hunts with encounter counters (+1, +5, +10, -1 for misclicks)
- **💎 Shinies** - Gallery of caught shinies with detailed stats
- **📊 Stats** - Comprehensive hunting statistics and analytics
- **💡 Tips** - Shiny hunting guide and method explanations
- **🎉 Celebration** - Confetti animation, screen flash, and floating text when catching a shiny
- **🔐 Google Auth** - Secure sign-in with Firebase Authentication
- **⚡ Real-time Sync** - Cloud synchronization via Firestore

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Pink | `#FFB7C5` | Primary accent, buttons |
| Light Blue | `#87CEEB` | Secondary accent |
| Cream White | `#FFF8F0` | Background |
| Dark Text | `#2D1B2E` | Text color |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shiny-hunter-za
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   
   Copy `.env.example` to `.env` and fill in your Firebase credentials:
   ```bash
   cp .env.example .env
   ```
   
   Get your Firebase config from: https://console.firebase.google.com/

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173`

### Firebase Setup

1. Create a new Firebase project at https://console.firebase.google.com/
2. Enable **Authentication** → Sign-in method → Google
3. Enable **Firestore Database** in test mode
4. Copy your Firebase config to the `.env` file

## 📱 Usage

1. **Sign in** with your Google account
2. **Browse the Pokédex** to find Pokémon to hunt
3. **Start a hunt** - click "Start Hunt" on any Pokémon
4. **Track encounters** on the Hunts page
5. **Catch a shiny** - click "Got Shiny!" when you find one!
6. **View your collection** on the Shinies page
7. **Check your stats** on the Stats page

## 🛠️ Tech Stack

- **Framework**: [SvelteKit](https://kit.svelte.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [DaisyUI](https://daisyui.com/)
- **Backend**: [Firebase](https://firebase.google.com/) (Auth + Firestore)
- **Animations**: [canvas-confetti](https://github.com/catdad/canvas-confetti)

## 📁 Project Structure

```
src/
├── lib/
│   ├── components/     # Reusable components
│   │   ├── Celebration.svelte
│   │   └── Navigation.svelte
│   ├── data/          # Data models and Pokedex
│   │   └── pokemon.ts
│   ├── firebase/      # Firebase configuration
│   │   └── config.ts
│   └── stores/        # Svelte stores
│       └── hunts.ts
├── routes/            # SvelteKit routes
│   ├── hunts/         # Active hunts page
│   ├── shinies/       # Shiny collection page
│   ├── stats/         # Statistics page
│   ├── tips/          # Hunting tips page
│   ├── +layout.svelte # Root layout
│   ├── +layout.ts     # Layout config
│   ├── +page.svelte   # Pokédex page
│   └── app.css        # Global styles
```

## 📝 License

MIT License - feel free to use this for your own shiny hunting adventures!

## 🙏 Acknowledgments

- Pokémon sprites from [Pokemon Showdown](https://play.pokemonshowdown.com/)
- Inspired by Sylveon, the Intertwining Pokémon
- Built for the Pokémon Legends: Z-A community

---

Happy hunting! ✨🎀

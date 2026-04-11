# Interactive Flip Cards

An interactive card collection application built with React, TypeScript, and Vite. Collect, manage, and interact with elemental-themed cards featuring flip animations, sound effects, and customizable themes.

![Screenshot](https://github.com/Andrii-Yanchuk/interactive-flip-cards/blob/feature/flip-cards/public/images/Screenshot%202026-04-11%20181041.png)

## Features

- **Interactive Card Flipping**: Smooth 3D flip animations for card fronts and backs
- **Elemental Categories**: Four elemental themes - Fire, Water, Earth, and Air
- **Card Statistics**: Power, Defense, Speed, and Rarity levels (Common, Rare, Epic, Legendary)
- **Favorites System**: Mark and filter favorite cards
- **Drag & Drop Reordering**: Reorganize your card collection with intuitive drag-and-drop
- **Sound Effects**: Toggle sound effects for card interactions
- **Dark/Light Theme**: Switch between themes for different viewing experiences
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Add New Cards**: Custom form to add cards with images and stats

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Sound**: use-sound library
- **Linting**: ESLint with Prettier

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/interactive-flip-cards.git
cd interactive-flip-cards
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Card.tsx        # Main card component with flip logic
│   ├── CardFront.tsx   # Card front face
│   ├── CardBack.tsx    # Card back face with stats
│   ├── CardGrid.tsx    # Grid layout for cards
│   ├── AddCardForm.tsx # Form for adding new cards
│   ├── Header.tsx      # App header with controls
│   ├── StatBar.tsx     # Statistics display bar
│   └── ThemeToggle.tsx # Theme switcher
├── hooks/              # Custom React hooks
│   ├── useCardFlip.ts  # Card flipping logic
│   ├── useCardSound.ts # Sound effect management
│   ├── useTheme.ts     # Theme management
│   └── ...             # Other hooks
├── data/               # Static data
│   ├── cards.ts        # Initial card data
│   └── categories.ts   # Card categories
├── types/              # TypeScript type definitions
│   └── CardType.ts     # Card interface
└── assets/             # Static assets
    └── sound/          # Audio files
```

## Usage

- **Flip Cards**: Click on any card to flip it and reveal the back with stats
- **Add Cards**: Click the "+" button to open the add card form
- **Toggle Favorites**: Click the heart icon on cards to mark as favorite
- **Reorder Cards**: Drag and drop cards to rearrange your collection
- **Filter Favorites**: Use the favorites toggle in the header
- **Change Theme**: Use the theme toggle button
- **Sound Control**: Toggle sound effects on/off

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide React](https://lucide.dev/)
  import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```

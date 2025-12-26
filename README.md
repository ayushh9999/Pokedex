# 🔴 Pokédex App

> A beautiful, modern Pokémon encyclopedia built with React Native, Expo, and TypeScript. Search, explore, and discover details about 150+ Pokémon with an intuitive mobile-first interface.

![Pokédex](https://img.shields.io/badge/React%20Native-000000?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000000?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PokeAPI](https://img.shields.io/badge/PokéAPI-FFD700?style=for-the-badge&logo=pokemon&logoColor=000)

---

## ✨ Features

✅ **Browse 150+ Pokémon** - Explore all Pokémon from multiple generations  
✅ **Real-time Search** - Instantly filter Pokémon by name  
✅ **Detailed Information** - View stats, types, abilities, height, weight, and more  
✅ **Type-based Color Theming** - Each Pokémon card is color-coded by primary type  
✅ **Visual Stat Bars** - See base stats with beautiful progress indicators  
✅ **Pokédex Descriptions** - Read flavor text and game descriptions  
✅ **Responsive Design** - Optimized for all mobile devices  
✅ **Loading & Error States** - Smooth UX with proper feedback  
✅ **Modal Navigation** - Elegant detail view with smooth transitions  

---

## 🎯 Quick Start

### Prerequisites
- Node.js (v14+)
- Expo CLI: `npm install -g expo-cli`

### Installation
```bash
# Clone the repository
git clone https://github.com/ayushh9999/Pokedex.git
cd Pokedex

# Install dependencies
npm install

# Start the app
npm run start

# Scan QR code with Expo Go app (iOS/Android)
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React Native** | Cross-platform mobile development |
| **Expo** | React Native framework & tooling |
| **TypeScript** | Type-safe JavaScript |
| **Expo Router** | File-based navigation |
| **PokeAPI** | Pokémon data source |
| **React Hooks** | State management |

---

## 📁 Project Structure

```
pokedex/
├── app/
│   ├── _layout.tsx          # Root navigation
│   ├── index.tsx            # Home screen (list)
│   └── details.tsx          # Detail screen (info)
├── assets/                  # Images & static files
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── app.json                 # Expo config
└── README.md                # Documentation
```

---

## 📱 App Features

### 🏠 Home Screen
- 2-column responsive grid layout
- Real-time search filtering
- Type-based color-coded cards
- Smooth navigation to details

### 📊 Detail Screen
- Large hero card with Pokémon image
- Type badges with color coding
- Detailed base stats with progress bars
- Height & weight information
- Ability badges
- Pokédex flavor text
- Form variants

---

## 🔌 API Integration

Uses **[PokéAPI](https://pokeapi.co/)** - Free, public Pokémon data API

```
Endpoints:
├── /pokemon?limit=150       # Pokémon list
├── /pokemon/{name}          # Detailed info
└── /pokemon-species/{id}    # Descriptions
```

No authentication required!

---

## 🚀 Available Scripts

```bash
npm run start           # Start development server
npm run android         # Run on Android emulator
npm run ios           # Run on iOS simulator
npm run web           # Run on web browser
npm run lint          # Lint code
npm run reset-project # Reset to blank project
```

---

## 💡 Code Highlights

### Type-Safe Interfaces
```typescript
interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: PokemonType[];
}
```

### Efficient Fetching
```typescript
// Parallel requests for better performance
const detailedPokemons = await Promise.all(
  data.results.map(async (pokemon) => {
    const res = await fetch(pokemon.url);
    return await res.json();
  })
);
```

### Memoized Filtering
```typescript
// Prevents unnecessary re-renders
const filtered = useMemo(() => {
  if (!search.trim()) return pokemons;
  return pokemons.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase())
  );
}, [pokemons, search]);
```

---

## 🐛 Current Limitations

- 🔴 Limited to 150 Pokémon (can increase up to 1000+)
- 🔴 Search by name only (not ID or type)
- 🔴 Tab navigation is visual only
- 🔴 Requires internet connection

---

## 🚀 Future Enhancements

- [ ] 🔢 Search by Pokédex number
- [ ] 🏷️ Filter by type
- [ ] ⭐ Favorites/bookmarks
- [ ] 🌙 Dark mode
- [ ] 💾 Offline caching
- [ ] 🎮 Evolution chains
- [ ] 📊 Pokémon comparison
- [ ] 🔊 Audio cries
- [ ] 🌍 Multi-language
- [ ] 🎯 User profiles

---

## 🤝 Contributing

Want to improve this app? 

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit changes (`git commit -m 'Add YourFeature'`)
4. Push to branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

---

## 📄 License

MIT License - See LICENSE file for details

---

## 🙏 Acknowledgments

- 🎮 **Pokémon** - Game Freak & Nintendo
- 📡 **PokéAPI** - Free public API
- ⚛️ **React Native & Expo** - Amazing framework
- 🎨 **Design Inspiration** - Modern mobile UX

---

## 📞 Support

- 📧 Issues: GitHub Issues
- 💬 Discussions: GitHub Discussions
- ⭐ Like it? Leave a star!

---

<div align="center">

### Made with ❤️ by Ayush Mondal

⭐ **Star this repository if you find it helpful!**

</div>

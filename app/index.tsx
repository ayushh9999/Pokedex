/**
 * HOME SCREEN - Pokédex List View
 * 
 * This is the main/home screen that displays a searchable grid of Pokémon.
 * Features:
 * - Fetches 150 Pokémon from the PokeAPI on app load
 * - Displays them in a 2-column pastel card grid
 * - Real-time search filtering by Pokémon name
 * - Navigation to detail screen on card tap
 */

import { Link } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ScrollView, Text, View, Image, StyleSheet, TextInput } from "react-native";

// TypeScript interface for Pokemon data structure
interface Pokemon {
  id: number;                    // Unique Pokémon ID
  name: string;                  // Pokémon name
  image: string;                 // Front sprite image URL
  types: PokemonType[];          // Array of type information
}

// Interface for Pokémon type data
interface PokemonType {
  type: {
    name: string;                // Type name (e.g., "fire", "water")
    url: string;                 // API URL for type details
  };
}

/**
 * Color mapping for different Pokémon types
 * Used to color-code cards based on the Pokémon's primary type
 */
const colorsByType: { [key: string]: string } = {
  fire: '#F08030',
  water: '#6890F0',
  grass: '#78C850',
  electric: '#F8D030',
  psychic: '#F85888',
  ice: '#98D8D8',
  dragon: '#7038F8',
  dark: '#705848',
  fairy: '#EE99AC',
  normal: '#A8A878',
  fighting: '#C03028',
  flying: '#A890F0',
  poison: '#A040A0',
  ground: '#E0C068',
  rock: '#B8A038',
  bug: '#A8B820',
  ghost: '#705898',
  steel: '#B8B8D0',
};

// Main Home Screen Component
export default function Index() {
  // State to store all fetched Pokémon
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  // State to store search query
  const [search, setSearch] = useState<string>("");

  // Fetch Pokémon data when component mounts
  useEffect(() => {
    fetchPokemons();
  }, []);

  /**
   * Fetches Pokémon data from PokeAPI
   * - Gets initial list of 150 Pokémon
   * - For each Pokémon, fetches detailed info (sprites, types, etc.)
   * - Stores all data in state
   */
  async function fetchPokemons() {
    try {
      // Step 1: Fetch list of Pokémon names and URLs
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=150");
      const data = await response.json();

      // Step 2: Fetch detailed info for each Pokémon in parallel
      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          // Fetch detailed info for this specific Pokémon
          const res = await fetch(pokemon.url);
          const details = await res.json();
          
          // Return formatted Pokémon object
          return {
            id: details.id,
            name: pokemon.name,
            image: details.sprites.front_default,
            types: details.types,
          };
        })
      );

      // Step 3: Update state with all Pokémon data
      setPokemons(detailedPokemons);
    } catch (error) {
      // Log any errors during fetch
      console.log(error);
    }
  }

  /**
   * Filter Pokémon based on search input
   * Uses useMemo to avoid recalculating on every render
   * - If search is empty, show all Pokémon
   * - Otherwise, filter by name (case-insensitive)
   */
  const filtered = useMemo(() => {
    if (!search.trim()) return pokemons;
    return pokemons.filter((p) =>
      p.name.toLowerCase().includes(search.trim().toLowerCase())
    );
  }, [pokemons, search]);

  // Render UI
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Pokédex</Text>
        <Text style={styles.subtitle}>Search for a Pokémon by name or number.</Text>
        
        {/* Search Input */}
        <View style={styles.searchBar}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Name or number"
            placeholderTextColor="#9AA6B2"
            style={styles.searchInput}
          />
        </View>
      </View>

      {/* Grid of Pokémon Cards */}
      <View style={styles.grid}>
        {filtered.map((pokemon) => {
          // Get primary type for color coding
          const type = pokemon.types[0]?.type?.name;
          // Generate background color with opacity based on type
          const bg = `${colorsByType[type] ?? '#d1d5db'}40`;
          
          return (
            <Link
              key={pokemon.name}
              href={{ pathname: "/details", params: { name: pokemon.name } }}
              style={[styles.card, { backgroundColor: bg }]}
            >
              {/* Pokémon Image */}
              <Image source={{ uri: pokemon.image }} style={styles.thumb} />
              {/* Pokémon Name */}
              <Text style={styles.cardName}>{pokemon.name}</Text>
            </Link>
          );
        })}
      </View>
    </ScrollView>
  );
}

// StyleSheet - All styling for the Home Screen
const styles = StyleSheet.create({
  // Main container for the entire screen
  container: {
    padding: 20,
    gap: 20,
    backgroundColor: '#d9e7ee', // Light blue background
  },
  
  // Header section container
  header: {
    gap: 8,
  },
  
  // Main title
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#243b53',
  },
  
  // Subtitle text
  subtitle: {
    color: '#52606d',
    fontSize: 14,
  },
  
  // Search bar container
  searchBar: {
    marginTop: 8,
    backgroundColor: '#eaf1f5',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  
  // Search input field
  searchInput: {
    fontSize: 16,
    color: '#1f2933',
  },
  
  // Grid layout for cards (2 columns)
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    justifyContent: 'space-between',
  },
  
  // Individual Pokémon card
  card: {
    width: '48%',               // 2 column layout
    borderRadius: 18,
    padding: 14,
    gap: 8,
    alignItems: 'center',       // Center content horizontally
  },
  
  // Pokémon image thumbnail
  thumb: {
    width: 110,
    height: 110,
    resizeMode: 'contain',
  },
  
  // Pokémon name text
  cardName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2933',
    textTransform: 'capitalize',
  },
});


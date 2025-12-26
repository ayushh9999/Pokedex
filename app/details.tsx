/**
 * DETAIL SCREEN - Pokémon Information View
 * 
 * This screen displays comprehensive information about a selected Pokémon.
 * Features:
 * - Shows Pokémon ID, name, and images
 * - Displays type badges with color-coding
 * - Shows detailed stats with visual progress bars
 * - Displays height, weight, and abilities
 * - Fetches flavor text from Pokémon species endpoint
 * - Loading and error states
 */

import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  Text,
  View,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

// TypeScript interface for detailed Pokémon data from API
interface PokemonDetails {
  id: number;                                        // Pokémon ID
  name: string;                                      // Pokémon name
  height: number;                                    // Height in decimeters
  weight: number;                                    // Weight in hectograms
  types: { type: { name: string } }[];              // Array of types
  abilities: { ability: { name: string } }[];       // Array of abilities
  stats: { base_stat: number; stat: { name: string } }[]; // Base stats
  sprites: {
    front_default: string | null;                   // Front sprite image
    back_default: string | null;                    // Back sprite image
  };
}

/**
 * Color mapping for different Pokémon types
 * Used to theme the detail screen based on the Pokémon's primary type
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

// Main Details Screen Component
export default function Details() {
  // Get route parameters (Pokémon name passed from home screen)
  const params = useLocalSearchParams();
  const name = (params.name as string | undefined)?.toLowerCase();

  // State management
  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null); // Pokémon data
  const [loading, setLoading] = useState<boolean>(true);                // Loading state
  const [error, setError] = useState<string | null>(null);              // Error message
  const [flavorText, setFlavorText] = useState<string>("");             // Pokédex description

  /**
   * Memoized primary type - avoid recalculating unless pokemon changes
   * Defaults to "normal" type if no types found
   */
  const primaryType = useMemo(
    () => pokemon?.types?.[0]?.type?.name ?? "normal",
    [pokemon]
  );

  /**
   * Memoized accent color - theme color based on primary type
   * Used to color badges, bars, and headers
   */
  const accentColor = useMemo(
    () => colorsByType[primaryType] ?? "#A8A878",
    [primaryType]
  );

  // Fetch Pokémon data when name parameter changes
  useEffect(() => {
    if (!name) return;
    fetchPokemonByName(name);
  }, [name]);

  /**
   * Fetches detailed Pokémon data from PokeAPI
   * - Gets all Pokémon stats, abilities, sprites, etc.
   * - Also triggers flavor text fetch
   */
  async function fetchPokemonByName(pokemonName: string) {
    try {
      setLoading(true);
      setError(null);

      // Fetch Pokémon data
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch ${pokemonName}`);
      }

      const data: PokemonDetails = await response.json();
      setPokemon(data);

      // Also fetch flavor text (Pokédex description)
      fetchFlavorText(data.id);
    } catch (err: any) {
      // Handle errors
      setError(err.message || "Something went wrong");
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  /**
   * Fetches flavor text (Pokédex description) from species endpoint
   * - Finds English description
   * - Cleans up formatting (removes special characters)
   */
  async function fetchFlavorText(id: number) {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon-species/${id}`
      );
      if (!response.ok) return;

      const data = await response.json();
      // Find English flavor text entry
      const entry = data.flavor_text_entries.find(
        (f: any) => f.language.name === "en"
      );
      if (entry) {
        // Clean up formatting
        setFlavorText(entry.flavor_text.replace(/\f|\n|\r/g, " "));
      }
    } catch (err) {
      console.log(err);
    }
  }

  // Render UI
  return (
    <>
      {/* Header - Dynamic title based on Pokémon name */}
      <Stack.Screen options={{ title: pokemon?.name ?? "Details" }} />

      <ScrollView contentContainerStyle={styles.container}>
        {/* Loading State */}
        {loading && <ActivityIndicator size="large" color={accentColor} />}

        {/* Error State */}
        {error && <Text style={styles.error}>Error: {error}</Text>}

        {/* Main Content - Renders when Pokémon data is loaded */}
        {pokemon && (
          <View style={styles.page}>
            {/* Hero Card - Top section with name, ID, image, and types */}
            <View
              style={[styles.heroCard, { backgroundColor: `${accentColor}33` }]}
            >
              {/* Pokémon ID and Name */}
              <Text style={[styles.name, { color: accentColor }]}>
                #{String(pokemon.id).padStart(3, "0")} {pokemon.name}
              </Text>

              {/* Pokémon Image */}
              <View style={styles.imagesRow}>
                {pokemon.sprites.front_default && (
                  <Image
                    source={{ uri: pokemon.sprites.front_default }}
                    style={styles.image}
                  />
                )}
              </View>

              {/* Type Badges */}
              <View style={styles.badgesRow}>
                {pokemon.types.map(({ type }) => (
                  <View
                    key={type.name}
                    style={[
                      styles.badge,
                      {
                        backgroundColor:
                          colorsByType[type.name] ?? "#ddd",
                      },
                    ]}
                  >
                    <Text style={styles.badgeText}>{type.name}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Tab Navigation (Forms, Detail, Types, Stats, Weight) */}
            <View style={styles.sectionRow}>
              <Text style={styles.sectionLinkActive}>Forms</Text>
              <Text style={styles.sectionLink}>Detail</Text>
              <Text style={styles.sectionLink}>Types</Text>
              <Text style={styles.sectionLink}>Stats</Text>
              <Text style={styles.sectionLink}>Weight</Text>
            </View>

            {/* Forms Section - Alternative sprites/forms */}
            <View style={styles.formsRow}>
              {pokemon.sprites.front_default && (
                <Image
                  source={{ uri: pokemon.sprites.front_default }}
                  style={styles.formThumb}
                />
              )}
              {pokemon.sprites.front_default && (
                <Image
                  source={{ uri: pokemon.sprites.front_default }}
                  style={styles.formThumb}
                />
              )}
              {pokemon.sprites.back_default && (
                <Image
                  source={{ uri: pokemon.sprites.back_default }}
                  style={styles.formThumb}
                />
              )}
            </View>

            {/* Flavor Text Section - Pokédex description */}
            {flavorText ? (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Mega Evolution</Text>
                <Text style={styles.meta}>{flavorText}</Text>
              </View>
            ) : null}

            {/* Stats Section - Base stats with visual bars */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Stats</Text>
              {pokemon.stats.map((stat) => (
                <View key={stat.stat.name} style={styles.statRow}>
                  {/* Stat Name */}
                  <Text style={styles.statName}>{stat.stat.name}</Text>

                  {/* Stat Bar (visual representation) */}
                  <View style={styles.statBarTrack}>
                    <View
                      style={[
                        styles.statBarFill,
                        {
                          width: `${
                            Math.min(stat.base_stat, 150) / 1.5
                          }%`,
                          backgroundColor: accentColor,
                        },
                      ]}
                    />
                  </View>

                  {/* Stat Value (numerical) */}
                  <Text style={styles.statValue}>{stat.base_stat}</Text>
                </View>
              ))}
            </View>

            {/* Height and Weight Cards - Side by side */}
            <View style={styles.sectionHalfRow}>
              {/* Height Card */}
              <View style={styles.halfCard}>
                <Text style={styles.sectionTitle}>Height</Text>
                <Text style={styles.meta}>{pokemon.height / 10} m</Text>
              </View>

              {/* Weight Card */}
              <View style={styles.halfCard}>
                <Text style={styles.sectionTitle}>Weight</Text>
                <Text style={styles.meta}>{pokemon.weight / 10} kg</Text>
              </View>
            </View>

            {/* Abilities Section - Special abilities */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Abilities</Text>
              <View style={styles.badgesRow}>
                {pokemon.abilities.map(({ ability }) => (
                  <View
                    key={ability.name}
                    style={[styles.badge, styles.abilityBadge]}
                  >
                    <Text style={styles.badgeText}>{ability.name}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </>
  );
}

// StyleSheet - All styling for the Details Screen
const styles = StyleSheet.create({
  // Main container
  container: {
    gap: 16,
    padding: 20,
    backgroundColor: "#d9e7ee", // Light blue background
  },

  // Page wrapper
  page: {
    gap: 18,
  },

  // Top hero card section
  heroCard: {
    borderRadius: 32,
    padding: 24,
    gap: 16,
  },

  // Pokémon name and ID
  name: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "capitalize",
  },

  // Image container
  imagesRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },

  // Individual image
  image: {
    width: 140,
    height: 140,
  },

  // Tab navigation section
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 8,
  },

  // Inactive tab link
  sectionLink: {
    color: "#8aa0ae",
    fontWeight: "600",
    fontSize: 14,
  },

  // Active tab link
  sectionLinkActive: {
    color: "#1f2933",
    fontWeight: "800",
    fontSize: 14,
  },

  // Forms thumbnails row
  formsRow: {
    flexDirection: "row",
    gap: 10,
  },

  // Individual form thumbnail
  formThumb: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: "#f1f5f8",
  },

  // Generic section container
  section: {
    gap: 8,
  },

  // Section title
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
  },

  // Badge row (for types, abilities)
  badgesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  // Individual badge
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },

  // Ability badge styling (gray background)
  abilityBadge: {
    backgroundColor: "#E8E8E8",
  },

  // Badge text
  badgeText: {
    color: "#1d1d1d",
    fontWeight: "600",
    textTransform: "capitalize",
  },

  // Stat row (name, bar, value)
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 6,
  },

  // Stat name (HP, Attack, etc.)
  statName: {
    textTransform: "capitalize",
    width: 90,
  },

  // Background track for stat bar
  statBarTrack: {
    flex: 1,
    height: 8,
    borderRadius: 10,
    backgroundColor: "#e4ecf2",
    overflow: "hidden",
  },

  // Filled portion of stat bar
  statBarFill: {
    height: "100%",
    borderRadius: 10,
  },

  // Stat numerical value
  statValue: {
    fontWeight: "700",
  },

  // Metadata text (height, weight descriptions)
  meta: {
    fontSize: 16,
  },

  // Two-column layout for height/weight
  sectionHalfRow: {
    flexDirection: "row",
    gap: 12,
  },

  // Individual half card (height or weight)
  halfCard: {
    flex: 1,
    backgroundColor: "#f1f5f8",
    borderRadius: 16,
    padding: 14,
    gap: 6,
  },

  // Error message styling
  error: {
    color: "red",
    textAlign: "center",
    fontSize: 16,
  },
});


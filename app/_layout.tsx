/**
 * ROOT LAYOUT - Navigation Structure
 * 
 * This file sets up the app's navigation structure using Expo Router.
 * It defines the navigation stack with two screens:
 * - index: Home screen (Pokémon list)
 * - details: Detail screen (Pokémon information)
 */

import { Stack } from "expo-router";
import React from "react";

/**
 * Root Layout Component
 * Configures the navigation stack for the entire app
 */
export default function RootLayout(): React.ReactNode {
  return (
    <Stack>
      {/* Home Screen - Pokémon List */}
      <Stack.Screen name="index" options={{ title: "Home" }} />

      {/* Detail Screen - Pokémon Information */}
      <Stack.Screen
        name="details"
        options={{
          title: "Details",
          headerBackButtonDisplayMode: "minimal", // Minimal back button styling
          presentation: "modal",                   // Display as modal (slides up from bottom)
        }}
      />
    </Stack>
  );
}


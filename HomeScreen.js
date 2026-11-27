// Import React library to create the component
import React from 'react';
// Import essential core UI components from React Native
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// Define and export the main functional component, passing the navigation prop for routing
export default function HomeScreen({ navigation }) {
  // Return the JSX elements to be rendered on the screen
  return (
    // Outer container wrapper for structuring screen layout
    <View style={styles.container}>
      {/* Title heading displaying the name of the application */}
      <Text style={styles.title}>CALBAYOG EVENTS HUB</Text>
      
      {/* Subtitle text providing a quick description of the app functions */}
      <Text style={styles.subtitle}>
        Browse upcoming local events, view ticket details, and buy tickets to attend.
      </Text>

      {/* Pressable button component that handles user tap events */}
      <TouchableOpacity 
        style={styles.button} 
        // Action triggered when pressed: navigates to the 'Events' screen
        onPress={() => navigation.navigate('Events')}
      >
        {/* Text displayed inside the button */}
        <Text style={styles.buttonText}>Browse Events</Text>
      </TouchableOpacity>
    </View>
  );
}

// Create and define the stylesheet object for UI component formatting
const styles = StyleSheet.create({
  // Styling properties for the main background container
  container: {
    flex: 1, // Fills the entire available screen height and width
    backgroundColor: '#FFFFFF', // Sets background color to white
    alignItems: 'center', // Horizontally centers all child elements
    paddingHorizontal: 24, // Adds horizontal spacing on left and right edges
    paddingTop: 60, // Adds top padding to clear status bar/header area
  },
  // Styling properties for the title text header
  title: {
    fontSize: 28, // Increased font size for a prominent, bolder title
    fontWeight: '800', // Sets extra bold text weight
    color: '#000000', // Sets text color to black
    textAlign: 'center', // Centers text alignment horizontally
    marginBottom: 20, // Increased bottom margin so it doesn't overlap the subtitle
    letterSpacing: 0.5, // Adds subtle spacing between text characters
  },
  // Styling properties for the descriptive subtitle text
  subtitle: {
    fontSize: 16, // Sets font size to 16 pixels
    color: '#333333', // Sets text color to dark gray
    textAlign: 'center', // Centers text alignment horizontally
    lineHeight: 24, // Increases vertical height between lines of text
    marginBottom: 32, // Adds vertical space below the subtitle
  },
  // Styling properties for the pressable button container
  button: {
    backgroundColor: '#0000FF', // Sets button background color to blue
    width: '100%', // Expands button width to match full container width
    paddingVertical: 14, // Adds vertical padding inside the button
    borderRadius: 6, // Rounds the corners of the button frame
    alignItems: 'center', // Horizontally centers the button text label
  },
  // Styling properties for the text inside the button
  buttonText: {
    color: '#FFFFFF', // Sets text color to white
    fontSize: 16, // Sets font size to 16 pixels
    fontWeight: '600', // Sets semi-bold text weight
  },
});
// Color Configuration - Cute Blue Palette
// Modify these hex codes to customize the entire application's color scheme

export const colors = {
  // Background
  background: '#E8F4F8', // Light pastel blue
  
  // Gift Box
  giftBoxPrimary: '#4A90E2', // Vibrant blue
  giftBoxSecondary: '#357ABD', // Darker blue
  ribbonColor: '#FFB6D9', // Soft pink ribbon
  
  // Button
  buttonDefault: '#5BA3F5', // Bright blue
  buttonHover: '#3B82F6', // Slightly darker blue
  buttonActive: '#2E5CB8', // Deep blue when pressed
  buttonText: '#FFFFFF', // White text
  
  // Progress Bar / Wave
  progressBarBackground: '#95cefaff', // Light blue background
  progressBarFill: '#FF6B9D', // Pink wave color
  progressBarGradientStart: '#FF6B9D', // Pink
  progressBarGradientEnd: '#FFA6D2', // Light pink
  
  // Confetti
  confettiColors: [
    '#FF6B9D', // Pink
    '#FFB6D9', // Light pink
    '#4A90E2', // Blue
    '#5BA3F5', // Light blue
    '#FF8FB3', // Medium pink
    '#FFE4F0', // Very light pink
  ],
  
  // Text & Effects
  textPrimary: '#2C3E50', // Dark blue-gray
  textSecondary: '#5A6C7D', // Medium gray-blue
  glowColor: '#f190b1ff', // Pink glow for "Eid Mubarak"
  glowBlur: '#ffbfdeff', // Light pink secondary glow
};

export type ColorKey = keyof typeof colors;

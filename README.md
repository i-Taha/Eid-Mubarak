# Eid Mubarak Gift - Interactive 3D Gift Box

A beautiful, interactive web application featuring a 3D rotatable gift box with a 3-second hold-to-open mechanism, confetti animations, and a stylish "Eid Mubarak" message.

## Features

✨ **3D Interactive Gift Box**
- Fully rotatable in all directions using mouse/touch input
- Smooth animations with realistic lighting
- Built with Three.js for optimal performance

🎨 **Beautiful Blue Color Palette**
- Light pastel blue background
- Cute, cohesive color scheme
- All colors customizable via `src/config/colors.ts`

⏱️ **3-Second Hold Mechanism**
- Press and hold the button for 3 seconds to open
- Visual progress bar shows hold progress
- Smooth reset animation if released early
- Mobile and desktop friendly

🎉 **Confetti Celebration**
- Colorful confetti sprays when box opens
- Stylish glowing "Eid Mubarak" text appears after confetti
- Fully responsive animations

📱 **Fully Responsive**
- Works on mobile phones, tablets, and desktops
- Optimized for landscape and portrait orientations
- Smooth performance on Chrome, Firefox, and Safari

## Color Configuration

All colors are centralized in `src/config/colors.ts`. Simply edit the hex codes to customize:

```typescript
export const colors = {
  background: '#E8F4F8',        // Light pastel blue background
  giftBoxPrimary: '#4A90E2',    // Main gift box color
  ribbonColor: '#FFB6D9',        // Pink ribbon
  buttonDefault: '#5BA3F5',      // Button color
  progressBarFill: '#FF6B9D',    // Progress bar wave color
  glowColor: '#FF6B9D',          // Glow effect color
  // ... more colors
};
```

## Project Structure

```
eid-mubarak-gift/
├── src/
│   ├── config/
│   │   └── colors.ts           # Color configuration
│   ├── components/
│   │   ├── GiftBox.tsx         # 3D gift box component
│   │   ├── GiftBox.css
│   │   ├── EidButton.tsx       # Hold button component
│   │   ├── EidButton.css
│   │   ├── Confetti.tsx        # Confetti animation
│   │   └── Confetti.css
│   ├── App.tsx                 # Main app component
│   ├── App.css
│   ├── main.tsx                # React entry point
│   └── index.css               # Global styles
├── public/                      # Static assets
├── index.html                  # HTML entry point
├── package.json
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
└── README.md
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm, yarn, or pnpm

### Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 in your browser

3. **Build for production**
   ```bash
   npm run build
   ```

## Deployment on IIS

### Steps to Deploy on IIS:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Copy the `dist` folder** to your IIS server (e.g., `C:\inetpub\wwwroot\eid-gift`)

3. **Configure IIS**
   - Create a new website or application in IIS Manager
   - Point the physical path to the `dist` folder
   - Set the default document to `index.html`
   - Ensure URL Rewrite module is installed (required for client-side routing)

4. **Add URL Rewrite Rule** (in `web.config`)
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <configuration>
     <system.webServer>
       <rewrite>
         <rules>
           <rule name="SPA" stopProcessing="true">
             <match url=".*" />
             <conditions logicalGrouping="MatchAll">
               <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
               <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
             </conditions>
             <action type="Rewrite" url="/index.html" />
           </rule>
         </rules>
       </rewrite>
     </system.webServer>
   </configuration>
   ```

5. **Access your site** via public internet (e.g., `http://yourdomain.com/eid-gift`)

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Three.js** - 3D graphics
- **Vite** - Lightning-fast build tool
- **CSS3** - Animations and styling

## Performance

- Optimized 3D rendering with proper LOD techniques
- Efficient animation frame management
- Lightweight confetti implementation
- Minified production builds
- Works smoothly on all major browsers

## Customization

### Change Colors
Edit `src/config/colors.ts` and update hex values

### Modify Animation Timings
- Button hold duration: `EidButton.tsx` - Change `HOLD_DURATION` constant
- Reset animation speed: `EidButton.tsx` - Change `RESET_DURATION` constant
- Confetti duration: `Confetti.tsx` - Modify animation values

### Adjust 3D Scene
- Gift box size: `GiftBox.tsx` - Modify geometry values
- Camera position: `GiftBox.tsx` - Adjust `camera.position`
- Lighting: `GiftBox.tsx` - Modify light properties

## License

Feel free to use this project for personal or commercial purposes.

## Support

For any issues or questions, please open an issue in the repository.

---

**Created with ❤️ for Eid celebrations!**

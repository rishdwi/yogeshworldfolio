# 3D Portfolio

A professional portfolio website built with Three.js featuring interactive 3D animations and custom visualizations.

## Features

- **3D Scene Management**: Interactive Three.js scene with custom lighting and camera controls
- **Animated Hero Object**: Dynamic 3D character/object animations
- **Particle System**: Custom particle effects for visual enhancement
- **Responsive Design**: Mobile-friendly interface with GSAP animations
- **Modern UI**: Gradient backgrounds, smooth scrolling, and professional styling
- **Multi-section Layout**: Hero, Expertise, Projects, GitHub, Education, and Contact sections

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **3D Graphics**: Three.js
- **Animation**: GSAP (GreenSock Animation Platform), ScrollTrigger
- **Icons**: Lucide Icons
- **Deployment**: Vercel, Netlify

## Project Structure

```
├── index.html           # Main portfolio page
├── inbox.html          # Contact/messaging page
├── style.css           # Global styles
├── main.js             # Application entry point
├── server.py           # Development server
├── deploy.py           # Deployment script
├── vercel.json         # Vercel configuration
│
├── js/
│   ├── scene.js        # Three.js scene setup
│   ├── heroObject.js   # Hero 3D object/character
│   ├── particles.js    # Particle system
│   └── animations.js   # Animation manager
│
└── data/
    └── messages.json   # Contact messages storage
```

## Getting Started

### Prerequisites
- Node.js (for serving files)
- Python 3.x (for development server)
- Modern web browser with WebGL support

### Development

Run the development server:
```bash
python server.py
```

Then open `http://localhost:8000` in your browser.

### Deployment

Deploy to Netlify using the included script:
```bash
python deploy.py
```

## Usage

- Click navigation links to scroll to sections
- Interact with the 3D scene (hover effects, animations)
- View projects and case studies
- Access the GitHub section for repositories

## Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## License

© 2024 Yogesh Dwivedi. All rights reserved.

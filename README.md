# AI Web Maker - Portfolio Website Generator

An AI-powered portfolio website generator that creates beautiful, responsive portfolio websites using the Anthropic Claude API.

## Features

### Core Features
- **Comprehensive Form Interface**: Collect detailed information through an intuitive, multi-section form with 22 different sections
- **AI-Powered Generation**: Uses Claude 4.5 Sonnet to generate professional, responsive portfolio websites
- **Live Preview**: Real-time preview panel showing your portfolio as you build it
- **Template Selection**: Choose from 5 professional templates (Modern, Classic, Minimal, Creative, Corporate)
- **Theme Customization**: Custom colors, fonts, and layouts with visual presets
- **Rich Text Editor**: Built-in TipTap editor with full formatting toolbar
- **Image Upload**: Multi-image support for galleries, profile, cover, and favicon
- **Modern UI**: Dark-themed interface with smooth animations and intuitive navigation
- **Download as ZIP**: Get your complete, production-ready portfolio as a downloadable ZIP file

### Advanced Features
- **Galleries**: Create multiple image galleries with drag-and-drop uploads
- **iFrame Embeds**: Add videos, maps, and external content with live previews
- **Banner Notifications**: Customizable top banner with color picker
- **Advanced Settings**: Custom CSS/JS, Google Analytics, Facebook Pixel integration
- **Typography Control**: Choose from popular Google Fonts with size presets
- **Legal Pages**: Auto-generated templates for Privacy Policy and Terms & Conditions
- **Section Management**: Enable/disable specific sections with visual toggles
- **Business Hours**: Set working hours for each day
- **Testimonials**: Client testimonials with star ratings
- **Blog System**: Create and manage blog posts
- **SEO Optimization**: Meta tags, descriptions, and keywords
- **Social Media**: Link all major social platforms
- **Custom Links**: Add unlimited custom links
- **Appointments**: Enable booking functionality
- **QR Code**: Customizable QR codes for your portfolio

## Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Rich Text**: TipTap Editor
- **AI**: Anthropic Claude API
- **File Handling**: JSZip

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation

1. Clone the repository:
   \`\`\`bash
   git clone <repository-url>
   cd AI-Web-maker
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Create a \`.env\` file in the root directory:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

4. Add your Anthropic API key to the \`.env\` file:
   \`\`\`
   ANTHROPIC_API_KEY=your_api_key_here
   \`\`\`

### Running the Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Usage Guide

### Quick Start
1. **Choose a Template**: Select from 5 professional templates in the "vCard Templates" section
2. **Customize Theme**: Pick colors and fonts in "Dynamic vCard" (Theme Customization)
3. **Fill in Basic Details**: Enter your name, occupation, URL alias, and description
4. **Add Personal Information**: Email, phone, location, website
5. **Upload Images**: Add profile picture, cover image, and favicon
6. **Configure Sections**: Add services, products, galleries, blog posts, testimonials
7. **Preview**: Click "Show Preview" to see your portfolio in real-time
8. **Generate**: Click "Generate & Download Portfolio"
9. **Deploy**: Extract the ZIP and upload to any web hosting service

### Advanced Configuration
- **Galleries**: Upload multiple images to create stunning photo galleries
- **iFrames**: Embed YouTube videos, Google Maps, or any external content
- **Banner**: Add a notification bar for important announcements
- **Advanced Settings**: Add custom CSS/JS and integrate analytics
- **Fonts**: Choose from 15+ Google Fonts with 4 size options
- **Legal Pages**: Generate Privacy Policy and Terms & Conditions with templates
- **Section Management**: Enable only the sections you need
- **SEO**: Optimize for search engines with custom meta tags

## All 22 Form Sections

### Identity & Branding
1. **Basic Details**: Name, occupation, description, URL alias
2. **Personal Details**: Email, phone, location, website, date of birth
3. **vCard Templates**: Choose from 5 professional templates (Modern, Classic, Minimal, Creative, Corporate)
4. **Dynamic vCard**: Theme customization with color presets and custom colors
5. **QR Code**: Customize QR code style (Square, Rounded, Dots)

### Content Sections
6. **Services**: Add unlimited services with descriptions
7. **Products**: Showcase products with pricing
8. **Galleries**: Multi-image galleries with upload management
9. **Blogs**: Blog posts with rich text content and dates
10. **Testimonials**: Client testimonials with star ratings (1-5)
11. **iFrames**: Embed external content (videos, maps, widgets)

### Business Features
12. **Business Hours**: Set working hours for each day of the week
13. **Appointments**: Enable appointment booking functionality

### Links & Integration
14. **Social Links**: Connect LinkedIn, GitHub, Twitter, Facebook, Instagram, YouTube
15. **Custom Links**: Add unlimited custom links with icons

### Customization
16. **Banner**: Top notification bar with custom colors and message
17. **Advanced**: Custom CSS, JavaScript, Google Analytics, Facebook Pixel
18. **Fonts**: Choose heading and body fonts from 15+ Google Fonts options

### SEO & Legal
19. **SEO**: Meta title, description, keywords, Open Graph image
20. **Privacy Policy**: Legal compliance with template generator
21. **Terms & Conditions**: User agreements with template generator

### Management
22. **Manage Sections**: Enable/disable specific sections with visual toggles

## Generated Portfolio Features

The AI generates production-ready portfolio websites with:

### Design & UX
- Modern, professional design based on selected template
- Fully responsive layout (mobile, tablet, desktop)
- Smooth scroll animations and transitions
- Interactive hover effects and micro-interactions
- Custom color schemes from theme customization
- Professional typography with Google Fonts
- Gradient backgrounds and glassmorphism effects

### Sections & Content
- Hero section with cover image and profile picture
- About section with rich formatted text
- Services/Products showcase with cards
- Image galleries with lightbox
- Blog posts with dates and content
- Testimonials carousel with star ratings
- Embedded content (videos, maps, widgets)
- Business hours display
- Contact form with validation
- Social media integration
- Custom links section
- Privacy Policy and Terms pages

### Technical Features
- SEO-optimized meta tags
- Open Graph tags for social sharing
- Custom CSS and JavaScript support
- Google Analytics integration
- Facebook Pixel tracking
- Accessibility features (ARIA labels, semantic HTML5)
- Mobile-first responsive design
- Fast loading times
- Clean, readable code
- Single-file deployment option

## Environment Variables

- `ANTHROPIC_API_KEY`: Your Anthropic API key (required)

## Troubleshooting

### API Key Error

If you see "ANTHROPIC_API_KEY is not configured":
1. Make sure you created a \`.env\` file
2. Check that your API key is correctly set
3. Restart the development server

### Generation Fails

- Check your internet connection
- Verify your API key is valid
- Make sure you filled in required fields (vCard Name, URL Alias)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License

## Credits

Developed by Chanaka

Powered by:
- [Next.js](https://nextjs.org/)
- [Anthropic Claude](https://www.anthropic.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TipTap](https://tiptap.dev/)

## Support

For issues and questions, please open an issue on GitHub.

# AI Web Maker - Portfolio Website Generator

An AI-powered portfolio website generator that creates beautiful, responsive portfolio websites using the Anthropic Claude API.

## Features

- **Comprehensive Form Interface**: Collect detailed information through an intuitive, multi-section form
- **Multiple Sections**: Basic Details, Personal Details, Services, Products, Galleries, Blogs, Testimonials, Business Hours, SEO, and more
- **Rich Text Editor**: Built-in TipTap editor for formatting descriptions
- **Image Upload**: Support for profile images, cover images, and favicons
- **AI-Powered Generation**: Uses Claude 4.5 Sonnet to generate professional, responsive portfolio websites
- **Responsive Design**: Generated portfolios work perfectly on mobile, tablet, and desktop
- **Modern UI**: Dark-themed interface with smooth animations
- **Download as ZIP**: Get your complete portfolio website as a downloadable ZIP file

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

## Usage

1. **Fill in Basic Details**: Enter your name, occupation, URL alias, and description
2. **Add Personal Information**: Email, phone, location, website
3. **Configure Sections**: Add services, products, blog posts, testimonials, etc.
4. **Upload Images**: Add profile picture, cover image, and favicon
5. **Set SEO Settings**: Configure meta title, description, and keywords
6. **Generate Portfolio**: Click "Generate & Download Portfolio"
7. **Download**: Your complete portfolio website will be downloaded as a ZIP file
8. **Deploy**: Extract the ZIP and upload to any web hosting service

## Form Sections

- **Basic Details**: Name, occupation, description, images
- **Personal Details**: Email, phone, location, website
- **vCard Templates**: Pre-designed templates (coming soon)
- **Dynamic vCard**: Real-time updates (coming soon)
- **Business Hours**: Set your working hours
- **QR Code**: Customize QR code appearance
- **Services**: Showcase your services
- **Products**: Display your products
- **Galleries**: Image galleries
- **Blogs**: Blog posts with dates
- **Testimonials**: Client testimonials with ratings
- **Appointments**: Enable appointment booking
- **Social Links**: Connect social media profiles
- **Custom Links**: Add custom links
- **SEO**: Meta tags and SEO settings
- **Advanced**: Custom CSS, JavaScript, analytics
- **Fonts**: Custom font settings
- **Privacy Policy & Terms**: Legal pages

## Generated Portfolio Features

The AI generates portfolio websites with:

- Modern, professional design
- Fully responsive layout (mobile, tablet, desktop)
- Smooth animations and transitions
- Interactive elements and hover effects
- Professional color schemes
- Hero section with profile image
- About section
- Services/Products showcase
- Blog posts
- Testimonials carousel
- Contact form with validation
- Social media integration
- Business hours display
- SEO-optimized meta tags
- Accessibility features (ARIA labels, semantic HTML)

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

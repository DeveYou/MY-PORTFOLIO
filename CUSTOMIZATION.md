# Portfolio Customization Guide

This guide will help you personalize your portfolio with your own information, projects, and styling.

## Quick Start Checklist

### 1. Personal Information

**Hero Section** (`src/components/Hero.tsx`):
- Line 54: Replace profile image URL with your photo
- Line 70: Replace "Your Name" with your actual name
- Update social links (lines 17-21):
  - GitHub: `https://github.com/yourusername`
  - LinkedIn: `https://linkedin.com/in/yourusername`
  - Email: `mailto:your.email@example.com`

**Navigation** (`src/components/Navigation.tsx`):
- Line 49: Update "Portfolio" with your preferred site name/logo

**Footer** (`src/components/Footer.tsx`):
- Line 27: Replace "Your Name" with your actual name

### 2. Content Translation

**Translation Files** (`src/i18n/locales/`):

Edit `en.json`, `fr.json`, and `ar.json` to customize:
- Hero greeting and description
- Navigation labels
- Section titles and subtitles
- Contact form labels
- Footer text

### 3. Projects

**Project Cards** (`src/components/Projects.tsx`):

Update the `projects` array (lines 8-49) with your actual projects:

```typescript
{
  id: 'unique-id',
  title: 'Your Project Title',
  description: 'Short project description',
  image: 'project-screenshot-url',
  tech: ['Technology', 'Stack', 'Used'],
  demoUrl: 'https://live-demo-url.com',
  githubUrl: 'https://github.com/yourusername/project',
}
```

**Project Details** (`src/pages/ProjectDetail.tsx`):

Update the `projectData` object (lines 9-145) with detailed information for each project:
- Full description
- Technologies used
- Challenges and solutions
- Outcomes and metrics

### 4. Skills

**Skills Section** (`src/components/Skills.tsx`):

Customize the `skills` array (lines 13-22) to reflect your expertise:

```typescript
{
  name: 'Your Skill Name',
  icon: IconComponent,  // from lucide-react
  color: 'from-blue-500 to-cyan-500'  // Tailwind gradient colors
}
```

### 5. Design Customization

**Colors** (`src/index.css`):

The design system uses CSS variables for easy theming:

```css
--primary: 221 83% 53%;        /* Main brand color */
--accent: 189 94% 43%;          /* Accent color */
--primary-glow: 221 83% 65%;    /* Lighter version for effects */
```

All colors must be in HSL format (Hue Saturation Lightness).

**Common Color Schemes:**
- Tech Blue/Cyan: `--primary: 221 83% 53%; --accent: 189 94% 43%;` (current)
- Purple/Pink: `--primary: 280 70% 60%; --accent: 340 75% 55%;`
- Green/Teal: `--primary: 160 80% 45%; --accent: 180 85% 50%;`
- Orange/Red: `--primary: 25 95% 53%; --accent: 350 85% 55%;`

### 6. SEO & Meta Tags

**index.html**:
- Line 6: Update page title
- Line 7: Update meta description
- Line 8: Replace "Your Name"
- Line 9: Add relevant keywords
- Line 21: Update canonical URL

### 7. Images

You can:
1. Use image URLs from Unsplash or other sources
2. Generate custom images using AI tools
3. Upload your own images to the `public` folder

For images in `public/images/`, reference them as:
```typescript
src="/images/your-image.jpg"
```

For images in `src/assets/`, import and use:
```typescript
import myImage from '@/assets/my-image.jpg';
<img src={myImage} alt="Description" />
```

## Advanced Customization

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add it to `src/pages/Index.tsx`
3. Add navigation link in `src/components/Navigation.tsx`

### Changing Animations

Animations use Framer Motion. Common properties:
- `initial`: Starting state
- `animate`: End state
- `whileHover`: Hover state
- `transition`: Animation timing

### Modifying Layouts

The site uses:
- `container-wide`: Max width 1280px, centered
- `section-padding`: Responsive padding
- Grid system: Tailwind's grid utilities

### Adding More Languages

1. Create new locale file in `src/i18n/locales/`
2. Add language to `src/i18n/config.ts`
3. Add language option to `src/components/Navigation.tsx`

## Tips for Best Results

1. **Images**: Use high-quality images (at least 1200px wide for hero images)
2. **Project Descriptions**: Be specific about your role and impact
3. **Tech Stack**: List the most relevant technologies for each project
4. **Consistency**: Keep formatting consistent across all translations
5. **Testing**: Test on mobile devices and different screen sizes
6. **Performance**: Optimize large images before uploading

## Need Help?

- Check component files for detailed inline comments
- All styling follows the design system in `index.css`
- RTL support is automatic when Arabic is selected
- Theme switching (light/dark) is automatic

## Deployment

1. Update all placeholder content
2. Test all links and forms
3. Verify mobile responsiveness
4. Check SEO meta tags
5. Deploy using your preferred platform (Vercel, Netlify, etc.)

---

**Remember**: This is your portfolio - make it uniquely yours! Don't hesitate to modify colors, layouts, and content to match your personal brand.

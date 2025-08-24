# Modern Website Template

A beautiful, responsive website template built with HTML, CSS, and JavaScript. This template features modern design principles, smooth animations, and mobile-first responsive design.

## 🚀 Features

- **Responsive Design**: Works perfectly on all devices (desktop, tablet, mobile)
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Elegant navigation between sections
- **Interactive Elements**: Hover effects, animations, and form validation
- **SEO Friendly**: Semantic HTML structure
- **Fast Loading**: Optimized CSS and JavaScript

## 📁 File Structure

```
jaisriram/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎨 Customization Guide

### 1. Content Customization

#### Update Text Content
- Open `index.html` and replace the placeholder text with your own content
- Update the title tag in the `<head>` section
- Change "Your Brand" to your actual brand name
- Update the hero section title and description

#### Update Contact Information
In the contact section, update:
- Address
- Email address
- Phone number

#### Update Services
Modify the services section to reflect your actual services:
- Change service names
- Update descriptions
- Replace emoji icons with custom images if desired

### 2. Styling Customization

#### Colors
The main color scheme is defined in `styles.css`:
- Primary Blue: `#2563eb`
- Accent Yellow: `#fbbf24`
- Text Colors: Various shades of gray
- Background: `#f8fafc`

To change colors, search for these hex values and replace them with your brand colors.

#### Fonts
The website uses Google Fonts (Inter). To change fonts:
1. Visit [Google Fonts](https://fonts.google.com/)
2. Select your preferred font
3. Update the font import link in `index.html`
4. Update the `font-family` property in `styles.css`

### 3. Adding Images

#### Replace Placeholder Images
1. Add your images to the project folder
2. Replace the placeholder div in the hero section:
```html
<div class="hero-image">
    <img src="your-image.jpg" alt="Description" class="hero-img">
</div>
```
3. Add corresponding CSS for `.hero-img` in `styles.css`

#### Add Images to Services
Replace the emoji icons with images:
```html
<div class="service-icon">
    <img src="service-icon.png" alt="Service Icon">
</div>
```

### 4. Adding More Sections

To add new sections:
1. Add the HTML structure in `index.html`
2. Add corresponding CSS in `styles.css`
3. Update the navigation menu
4. Add any JavaScript functionality in `script.js`

## 🚀 Deployment

### Local Development
1. Open `index.html` in your web browser
2. Make changes to the files
3. Refresh the browser to see updates

### Web Hosting
1. Upload all files to your web hosting provider
2. Ensure the file structure is maintained
3. Your website will be accessible at your domain

### GitHub Pages (Free)
1. Create a GitHub repository
2. Upload your files
3. Enable GitHub Pages in repository settings
4. Your site will be available at `username.github.io/repository-name`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🛠️ Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Internet Explorer 11+

## 📝 Form Handling

The contact form currently shows a success message. To make it functional:

1. **Email Service**: Use services like Formspree, Netlify Forms, or EmailJS
2. **Backend Integration**: Connect to your server-side code
3. **Database**: Store submissions in a database

Example with Formspree:
```html
<form class="contact-form" action="https://formspree.io/your-email@domain.com" method="POST">
    <!-- form fields -->
</form>
```

## 🔧 Advanced Customization

### Adding Animations
The website includes CSS animations and JavaScript-powered effects. To add more:
1. Create CSS keyframes in `styles.css`
2. Add JavaScript intersection observers in `script.js`

### Performance Optimization
- Compress images before adding them
- Minify CSS and JavaScript for production
- Use a CDN for external resources

## 📞 Support

If you need help customizing your website:
1. Check the code comments for guidance
2. Modify one section at a time
3. Test changes in your browser
4. Use browser developer tools to debug

## 🎯 Next Steps

1. **Customize Content**: Replace placeholder text with your information
2. **Add Images**: Replace placeholder images with your own
3. **Update Colors**: Match your brand colors
4. **Test Responsiveness**: Check on different devices
5. **Deploy**: Upload to your web hosting provider

## 📄 License

This template is free to use for personal and commercial projects. Feel free to modify and distribute as needed.

---

**Happy coding! 🎉** 
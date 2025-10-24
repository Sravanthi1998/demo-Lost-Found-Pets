# Find & Lost Pets Website

A modern, responsive website for reporting and finding lost pets. Built with HTML, CSS, and JavaScript, featuring localStorage for data persistence.

## Features

### 🏠 Landing Page
- **Modern Design**: Clean, attractive interface with pet-themed visuals
- **Hero Section**: Prominent call-to-action buttons for reporting lost/found pets
- **Pet Listings**: Dynamic display of recently reported lost and found pets
- **Testimonials**: Success stories from pet owners
- **About Section**: Mission statement and statistics
- **Responsive Design**: Works perfectly on desktop and mobile devices

### 📝 Add Lost Pet Page
- **Comprehensive Form**: All required fields for detailed pet information
- **Conditional Fields**: Dynamic form behavior based on selections
  - Pet Type → Breed dropdown (Dog breeds, Cat breeds, Bird breeds)
  - Color → Custom color input when "Other" is selected
  - Size → Custom size description when "Other" is selected
- **Validation**: Real-time form validation with error messages
- **Contact Validation**: 10-digit phone number validation
- **Image Upload**: File upload with drag & drop interface

### 🔍 Add Found Pet Page
- **Streamlined Form**: Essential fields for found pet reports
- **Same Conditional Logic**: Consistent behavior with lost pet form
- **Contact Information**: Required contact details for pet reunification

### 💾 Data Management
- **localStorage**: All data persists in browser's local storage
- **Sample Data**: Pre-loaded with example pets for demonstration
- **Data Validation**: Comprehensive validation before saving
- **Success Feedback**: User-friendly success messages and redirects

## File Structure

```
Find and lost/
├── index.html              # Landing page
├── add-lost-pet.html       # Lost pet reporting form
├── add-found-pet.html      # Found pet reporting form
├── styles.css              # All styling and responsive design
├── script.js               # JavaScript functionality
└── README.md               # This file
```

## How to Use

### 1. **View the Website**
- Open `index.html` in your web browser
- The landing page displays recently reported pets
- Navigate using the header menu or hero buttons

### 2. **Report a Lost Pet**
- Click "Report Lost Pet" button or navigate to "Add Lost Pet"
- Fill out the comprehensive form:
  - **Required Fields**: Pet name, type, breed, color, size, gender, date lost, location, contact, description, image
  - **Conditional Fields**: Breed appears when pet type is selected, custom color/size when "Other" is chosen
  - **Validation**: Form validates all fields before submission
- Submit to save data and redirect to homepage

### 3. **Report a Found Pet**
- Click "Report Found Pet" button or navigate to "Add Found Pet"
- Fill out the streamlined form with essential information
- Same validation and conditional field behavior as lost pet form

### 4. **View Pet Listings**
- Lost pets appear in the "Recently Reported Lost Pets" section
- Found pets appear in the "Recently Found Pets" section
- Each pet card shows image, name, breed, color, size, location, date, and description
- Descriptions are truncated to 2 lines with ellipsis for longer text

## Technical Features

### 🎨 **Design & UX**
- **Modern UI**: Clean, professional design with pet-themed colors
- **Responsive**: Mobile-first design that works on all devices
- **Accessibility**: Proper form labels, semantic HTML, keyboard navigation
- **Visual Feedback**: Hover effects, loading states, success messages

### ⚡ **JavaScript Functionality**
- **Form Validation**: Real-time validation with error messages
- **Conditional Logic**: Dynamic form fields based on user selections
- **Data Persistence**: localStorage for saving and retrieving pet data
- **Mobile Menu**: Responsive hamburger menu for mobile devices
- **Smooth Scrolling**: Enhanced navigation experience

### 📱 **Responsive Design**
- **Mobile-First**: Optimized for mobile devices
- **Flexible Grid**: CSS Grid and Flexbox for responsive layouts
- **Touch-Friendly**: Large buttons and touch targets for mobile
- **Adaptive Typography**: Scalable text and spacing

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Data Storage

All pet data is stored in the browser's localStorage, which means:
- ✅ Data persists between browser sessions
- ✅ No server required for basic functionality
- ✅ Fast loading and offline capability
- ⚠️ Data is browser-specific (won't sync across devices)

## Customization

### Adding New Pet Types
Edit the `updateBreedOptions()` function in `script.js` to add new pet types and their breeds.

### Styling Changes
Modify `styles.css` to customize colors, fonts, spacing, and layout.

### Form Fields
Add new form fields by updating the HTML forms and corresponding JavaScript validation.

## Future Enhancements

- 🔄 Server-side data storage
- 🔍 Advanced search and filtering
- 📧 Email notifications
- 🗺️ Interactive maps for locations
- 📱 Mobile app version
- 🔐 User accounts and authentication

## Support

For questions or issues:
1. Check the browser console for JavaScript errors
2. Ensure all files are in the same directory
3. Try refreshing the page to reload localStorage data
4. Clear browser cache if experiencing issues

---

**Built with ❤️ for pet lovers everywhere**

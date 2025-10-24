// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize mobile menu
    initMobileMenu();

    // Initialize forms
    initLostPetForm();
    initFoundPetForm();

    // Load and display pets on homepage
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        loadAndDisplayPets();
    }

    // Initialize conditional fields
    initConditionalFields();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Initialize Lost Pet Form
function initLostPetForm() {
    const form = document.getElementById('lost-pet-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        if (validateLostPetForm()) {
            const formData = new FormData(form);
            const petData = {
                id: generateId(),
                type: 'lost',
                petName: formData.get('petName'),
                petType: formData.get('petType'),
                breed: formData.get('breed'),
                color: formData.get('color'),
                customColor: formData.get('customColor'),
                size: formData.get('size'),
                customSize: formData.get('customSize'),
                gender: formData.get('gender'),
                dateLost: formData.get('dateLost'),
                lostLocation: formData.get('lostLocation'),
                petId: formData.get('petId'),
                contactNumber: formData.get('contactNumber'),
                description: formData.get('description'),
                image: formData.get('petImage'),
                dateCreated: new Date().toISOString()
            };

            savePetData(petData);
            showSuccessMessage();
        }
    });
}

// Initialize Found Pet Form
function initFoundPetForm() {
    const form = document.getElementById('found-pet-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        if (validateFoundPetForm()) {
            const formData = new FormData(form);
            const petData = {
                id: generateId(),
                type: 'found',
                petType: formData.get('petType'),
                breed: formData.get('breed'),
                color: formData.get('color'),
                customColor: formData.get('customColor'),
                dateFound: formData.get('dateFound'),
                foundLocation: formData.get('foundLocation'),
                contactNumber: formData.get('contactNumber'),
                description: formData.get('description'),
                image: formData.get('petImage'),
                dateCreated: new Date().toISOString()
            };

            savePetData(petData);
            showSuccessMessage();
        }
    });
}

// Initialize Conditional Fields
function initConditionalFields() {
    // Pet Type change handler
    const petTypeSelect = document.getElementById('pet-type');
    if (petTypeSelect) {
        petTypeSelect.addEventListener('change', function () {
            updateBreedOptions(this.value);
            toggleBreedField(this.value);
        });
    }

    // Color change handler
    const colorSelect = document.getElementById('color');
    if (colorSelect) {
        colorSelect.addEventListener('change', function () {
            toggleCustomColorField(this.value);
        });
    }

    // Size change handler
    const sizeSelect = document.getElementById('size');
    if (sizeSelect) {
        sizeSelect.addEventListener('change', function () {
            toggleCustomSizeField(this.value);
        });
    }

    // File upload handler
    const fileInput = document.getElementById('pet-image');
    if (fileInput) {
        fileInput.addEventListener('change', function () {
            updateFileLabel(this);
        });
    }

    // Contact number validation
    const contactInput = document.getElementById('contact-number');
    if (contactInput) {
        contactInput.addEventListener('input', function () {
            validateContactNumber(this);
        });
    }
}

// Update Breed Options based on Pet Type
function updateBreedOptions(petType) {
    const breedSelect = document.getElementById('breed');
    if (!breedSelect) return;

    breedSelect.innerHTML = '<option value="">Select Breed</option>';

    const breedOptions = {
        'Dog': ['Labrador', 'Beagle', 'German Shepherd', 'Golden Retriever', 'Bulldog', 'Poodle', 'Rottweiler', 'Siberian Husky', 'Other'],
        'Cat': ['Persian', 'Siamese', 'Maine Coon', 'British Shorthair', 'Ragdoll', 'American Shorthair', 'Scottish Fold', 'Bengal', 'Other'],
        'Bird': ['Parakeet', 'Cockatiel', 'Canary', 'Finch', 'Lovebird', 'Cockatoo', 'Macaw', 'Other'],
        'Other': ['Other']
    };

    if (breedOptions[petType]) {
        breedOptions[petType].forEach(breed => {
            const option = document.createElement('option');
            option.value = breed;
            option.textContent = breed;
            breedSelect.appendChild(option);
        });
    }
}

// Toggle Breed Field
function toggleBreedField(petType) {
    const breedGroup = document.getElementById('breed-group');
    if (!breedGroup) return;

    if (petType && petType !== '') {
        breedGroup.classList.add('show');
        breedGroup.querySelector('select').required = true;
    } else {
        breedGroup.classList.remove('show');
        breedGroup.querySelector('select').required = false;
    }
}

// Toggle Custom Color Field
function toggleCustomColorField(color) {
    const customColorGroup = document.getElementById('custom-color-group');
    if (!customColorGroup) return;

    if (color === 'Other') {
        customColorGroup.classList.add('show');
        customColorGroup.querySelector('input').required = true;
    } else {
        customColorGroup.classList.remove('show');
        customColorGroup.querySelector('input').required = false;
    }
}

// Toggle Custom Size Field
function toggleCustomSizeField(size) {
    const customSizeGroup = document.getElementById('custom-size-group');
    if (!customSizeGroup) return;

    if (size === 'Other') {
        customSizeGroup.classList.add('show');
        customSizeGroup.querySelector('input').required = true;
    } else {
        customSizeGroup.classList.remove('show');
        customSizeGroup.querySelector('input').required = false;
    }
}

// Update File Label
function updateFileLabel(input) {
    const fileLabel = document.getElementById('file-label');
    if (!fileLabel) return;

    if (input.files && input.files[0]) {
        fileLabel.textContent = input.files[0].name;
    } else {
        fileLabel.textContent = 'Choose Image or Drag & Drop';
    }
}

// Validate Contact Number
function validateContactNumber(input) {
    const errorElement = document.getElementById('contact-error');
    if (!errorElement) return;

    const phoneRegex = /^\d{10}$/;
    const phoneNumber = input.value.replace(/\D/g, '');

    if (phoneNumber && !phoneRegex.test(phoneNumber)) {
        errorElement.classList.add('show');
        input.style.borderColor = '#e74c3c';
    } else {
        errorElement.classList.remove('show');
        input.style.borderColor = '#e1e8ed';
    }
}

// Validate Lost Pet Form
function validateLostPetForm() {
    const form = document.getElementById('lost-pet-form');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    // Clear previous errors
    clearErrors();

    // Check required fields
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });

    // Validate contact number
    const contactInput = document.getElementById('contact-number');
    if (contactInput && contactInput.value) {
        const phoneRegex = /^\d{10}$/;
        const phoneNumber = contactInput.value.replace(/\D/g, '');
        if (!phoneRegex.test(phoneNumber)) {
            showFieldError(contactInput, 'Please enter a valid 10-digit phone number');
            isValid = false;
        }
    }

    // Validate image
    const imageInput = document.getElementById('pet-image');
    if (imageInput && !imageInput.files[0]) {
        showFieldError(imageInput, 'Please select an image');
        isValid = false;
    }

    // Validate conditional fields
    const petType = document.getElementById('pet-type').value;
    if (petType && petType !== '') {
        const breedSelect = document.getElementById('breed');
        if (breedSelect && breedSelect.classList.contains('show') && !breedSelect.value) {
            showFieldError(breedSelect, 'Please select a breed');
            isValid = false;
        }
    }

    const color = document.getElementById('color').value;
    if (color === 'Other') {
        const customColor = document.getElementById('custom-color');
        if (customColor && !customColor.value.trim()) {
            showFieldError(customColor, 'Please enter a custom color');
            isValid = false;
        }
    }

    const size = document.getElementById('size').value;
    if (size === 'Other') {
        const customSize = document.getElementById('custom-size');
        if (customSize && !customSize.value.trim()) {
            showFieldError(customSize, 'Please enter a custom size description');
            isValid = false;
        }
    }

    return isValid;
}

// Validate Found Pet Form
function validateFoundPetForm() {
    const form = document.getElementById('found-pet-form');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    // Clear previous errors
    clearErrors();

    // Check required fields
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });

    // Validate contact number
    const contactInput = document.getElementById('contact-number');
    if (contactInput && contactInput.value) {
        const phoneRegex = /^\d{10}$/;
        const phoneNumber = contactInput.value.replace(/\D/g, '');
        if (!phoneRegex.test(phoneNumber)) {
            showFieldError(contactInput, 'Please enter a valid 10-digit phone number');
            isValid = false;
        }
    }

    // Validate image
    const imageInput = document.getElementById('pet-image');
    if (imageInput && !imageInput.files[0]) {
        showFieldError(imageInput, 'Please select an image');
        isValid = false;
    }

    // Validate conditional fields
    const petType = document.getElementById('pet-type').value;
    if (petType && petType !== '') {
        const breedSelect = document.getElementById('breed');
        if (breedSelect && breedSelect.classList.contains('show') && !breedSelect.value) {
            showFieldError(breedSelect, 'Please select a breed');
            isValid = false;
        }
    }

    const color = document.getElementById('color').value;
    if (color === 'Other') {
        const customColor = document.getElementById('custom-color');
        if (customColor && !customColor.value.trim()) {
            showFieldError(customColor, 'Please enter a custom color');
            isValid = false;
        }
    }

    return isValid;
}

// Show Field Error
function showFieldError(field, message) {
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    field.style.borderColor = '#e74c3c';
}

// Clear Errors
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(error => {
        error.classList.remove('show');
    });

    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.style.borderColor = '#e1e8ed';
    });
}

// Generate Unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Save Pet Data to localStorage
function savePetData(petData) {
    let pets = JSON.parse(localStorage.getItem('pets') || '[]');
    pets.push(petData);
    localStorage.setItem('pets', JSON.stringify(pets));
}

// Show Success Message
function showSuccessMessage() {
    const successMessage = document.getElementById('success-message');
    if (successMessage) {
        successMessage.classList.add('show');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

// Load and Display Pets
function loadAndDisplayPets() {
    const pets = JSON.parse(localStorage.getItem('pets') || '[]');

    // Separate lost and found pets
    const lostPets = pets.filter(pet => pet.type === 'lost').slice(-6).reverse();
    const foundPets = pets.filter(pet => pet.type === 'found').slice(-6).reverse();

    // Display lost pets
    displayPets(lostPets, 'lost-pets-grid');

    // Display found pets
    displayPets(foundPets, 'found-pets-grid');
}

// Display Pets in Grid
function displayPets(pets, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (pets.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-paw"></i>
                <h3>No pets reported yet</h3>
                <p>Be the first to report a ${containerId.includes('lost') ? 'lost' : 'found'} pet!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = pets.map(pet => createPetCard(pet)).join('');
}

// Create Pet Card
function createPetCard(pet) {
    const isLost = pet.type === 'lost';
    const dateField = isLost ? 'dateLost' : 'dateFound';
    const locationField = isLost ? 'lostLocation' : 'foundLocation';
    const dateLabel = isLost ? 'Lost' : 'Found';

    const displayColor = pet.customColor && pet.color === 'Other' ? pet.customColor : pet.color;
    const displaySize = pet.customSize && pet.size === 'Other' ? pet.customSize : pet.size;

    return `
        <div class="pet-card">
            <img src="${getImageUrl(pet.image)}" alt="${pet.petName || 'Pet'}" class="pet-image" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="pet-image-fallback" style="display: none; width: 100%; height: 200px; background: #f8f9fa; align-items: center; justify-content: center; flex-direction: column; color: #6c757d;">
                <i class="fas fa-paw" style="font-size: 2rem; margin-bottom: 0.5rem;"></i>
                <span>Pet Image</span>
            </div>
            <div class="pet-info">
                <h3 class="pet-name">${pet.petName || 'Unknown Name'}</h3>
                <div class="pet-details">
                    <div class="pet-detail">
                        <i class="fas fa-paw"></i>
                        <span>${pet.petType} ${pet.breed ? `- ${pet.breed}` : ''}</span>
                    </div>
                    <div class="pet-detail">
                        <i class="fas fa-palette"></i>
                        <span>${displayColor}</span>
                    </div>
                    ${displaySize ? `
                    <div class="pet-detail">
                        <i class="fas fa-ruler"></i>
                        <span>${displaySize}</span>
                    </div>
                    ` : ''}
                    <div class="pet-detail">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${pet[locationField]}</span>
                    </div>
                    <div class="pet-detail">
                        <i class="fas fa-calendar"></i>
                        <span>${dateLabel}: ${formatDate(pet[dateField])}</span>
                    </div>
                </div>
                <p class="pet-description">${pet.description}</p>
            </div>
        </div>
    `;
}

// Get Image URL (using real dog images for demo)
function getImageUrl(imageFile) {
    if (imageFile && imageFile.name) {
        // In a real application, you would upload the image to a server
        // For demo purposes, we'll use real dog images
        return getRandomDogImage();
    }
    return getRandomDogImage();
}

// Get random dog image from Unsplash
function getRandomDogImage() {
    const dogImages = [
        'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1547407139-3c921a71905c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1551717743-49959800b1f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1551717743-49959800b1f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    ];

    // Use pet ID or random selection to get consistent image for same pet
    return dogImages[Math.floor(Math.random() * dogImages.length)];
}

// Format Date
function formatDate(dateString) {
    if (!dateString) return 'Unknown';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add some sample data for demonstration
function addSampleData() {
    const samplePets = [
        {
            id: 'sample1',
            type: 'lost',
            petName: 'Max',
            petType: 'Dog',
            breed: 'Golden Retriever',
            color: 'Golden',
            size: 'Large',
            gender: 'Male',
            dateLost: '2024-01-15',
            lostLocation: 'Central Park, New York',
            contactNumber: '5551234567',
            description: 'Friendly golden retriever, last seen near the playground. Wearing a blue collar with name tag.',
            image: { name: 'max.jpg' },
            dateCreated: new Date().toISOString()
        },
        {
            id: 'sample2',
            type: 'found',
            petType: 'Dog',
            breed: 'Labrador',
            color: 'Black',
            size: 'Large',
            gender: 'Female',
            dateFound: '2024-01-14',
            foundLocation: 'Downtown Area',
            contactNumber: '5559876543',
            description: 'Friendly black Labrador found near the shopping center. Very well-behaved and appears to be house-trained.',
            image: { name: 'labrador.jpg' },
            dateCreated: new Date().toISOString()
        },
        {
            id: 'sample3',
            type: 'lost',
            petName: 'Bella',
            petType: 'Dog',
            breed: 'Beagle',
            color: 'Brown',
            size: 'Medium',
            gender: 'Female',
            dateLost: '2024-01-12',
            lostLocation: 'Riverside Park',
            contactNumber: '5554567890',
            description: 'Sweet beagle mix, very energetic. Last seen playing near the river. Responds to name "Bella".',
            image: { name: 'bella.jpg' },
            dateCreated: new Date().toISOString()
        },
        {
            id: 'sample4',
            type: 'found',
            petType: 'Dog',
            breed: 'German Shepherd',
            color: 'Brown',
            size: 'Large',
            gender: 'Male',
            dateFound: '2024-01-10',
            foundLocation: 'City Center',
            contactNumber: '5557890123',
            description: 'Large German Shepherd found wandering downtown. Very calm and friendly, appears to be well-trained.',
            image: { name: 'german-shepherd.jpg' },
            dateCreated: new Date().toISOString()
        },
        {
            id: 'sample5',
            type: 'lost',
            petName: 'Charlie',
            petType: 'Dog',
            breed: 'Poodle',
            color: 'White',
            size: 'Medium',
            gender: 'Male',
            dateLost: '2024-01-08',
            lostLocation: 'Suburban Area',
            contactNumber: '5552345678',
            description: 'White poodle, very fluffy and well-groomed. Last seen in the neighborhood park. Very friendly with children.',
            image: { name: 'charlie.jpg' },
            dateCreated: new Date().toISOString()
        },
        {
            id: 'sample6',
            type: 'found',
            petType: 'Dog',
            breed: 'Bulldog',
            color: 'Brown',
            size: 'Medium',
            gender: 'Male',
            dateFound: '2024-01-06',
            foundLocation: 'Local Park',
            contactNumber: '5553456789',
            description: 'Friendly bulldog found in the park. Very calm and gentle, appears to be an older dog.',
            image: { name: 'bulldog.jpg' },
            dateCreated: new Date().toISOString()
        }
    ];

    // Only add sample data if no pets exist
    const existingPets = JSON.parse(localStorage.getItem('pets') || '[]');
    if (existingPets.length === 0) {
        localStorage.setItem('pets', JSON.stringify(samplePets));
    }
}

// Initialize sample data on first load
if (localStorage.getItem('pets') === null) {
    addSampleData();
}

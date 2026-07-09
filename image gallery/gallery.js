// Gallery filtering functionality
const items = document.querySelectorAll('.item');
const images = document.querySelectorAll('.images');

items.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all items
        items.forEach(i => i.classList.remove('active'));
        // Add active class to clicked item
        item.classList.add('active');
        
        // Get the selected category
        const selectedName = item.getAttribute('data-name');
        
        // Filter images
        images.forEach(image => {
            if (selectedName === 'all') {
                image.style.display = 'block';
            } else if (image.getAttribute('data-name') === selectedName) {
                image.style.display = 'block';
            } else {
                image.style.display = 'none';
            }
        });
    });
});

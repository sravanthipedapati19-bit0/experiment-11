const chocolates = {
  dark: {
    title: "Dark Chocolate",
    description: "Rich, bold and slightly bitter, our dark chocolate is crafted from the finest cocoa beans to satisfy true chocolate lovers.",
    img: "https://images.unsplash.com/photo-1542831371-d531d36971e6?auto=format&fit=crop&w=600&q=80"
  },
  milk: {
    title: "Milk Chocolate",
    description: "Smooth and creamy, our milk chocolate blends fresh milk with cocoa to create a sweet, velvety delight.",
    img: "https://images.unsplash.com/photo-1566843972817-7e1b40d67562?auto=format&fit=crop&w=600&q=80"
  },
  white: {
    title: "White Chocolate",
    description: "Sweet and buttery, our white chocolate is made with the finest cocoa butter for a luxurious taste experience.",
    img: "https://images.unsplash.com/photo-1612832020954-7cae14741b7d?auto=format&fit=crop&w=600&q=80"
  }
};

function showChocolateDetails(type) {
  const modal = document.getElementById('modal');
  const title = document.getElementById('modalTitle');
  const description = document.getElementById('modalDescription');
  const image = document.getElementById('modalImage');

  title.textContent = chocolates[type].title;
  description.textContent = chocolates[type].description;
  image.src = chocolates[type].img;
  image.alt = chocolates[type].title;

  modal.style.display = 'flex';
}

function closeModal() {
  const modal = document.getElementById('modal');
  modal.style.display = 'none';
}

// Close modal when clicking outside modal-content
window.onclick = function(event) {
  const modal = document.getElementById('modal');
  if (event.target === modal) {
    closeModal();
  }
};

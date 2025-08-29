 
    // Filtering function
    function filterVideos(category) {
      const cards = document.querySelectorAll('.video-card');
      const buttons = document.querySelectorAll('.filter-buttons button');
      buttons.forEach(btn => btn.classList.remove('active'));
      event.target.classList.add('active');

      cards.forEach(card => {
        if (category === 'all' || card.classList.contains(category)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    }

    // Lightbox function
    function openLightbox(url) {
      document.getElementById('lightbox-video').src = url + "?autoplay=1";
      document.getElementById('lightbox').style.display = 'flex';
    }
    function closeLightbox() {
      document.getElementById('lightbox').style.display = 'none';
      document.getElementById('lightbox-video').src = "";
    }
 
     // FAQ Accordion
  const faqBtns = document.querySelectorAll(".faq-question");
  faqBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      btn.classList.toggle("active");
      if (answer.style.maxHeight) {
        answer.style.maxHeight = null;
        btn.querySelector("span").textContent = "+";
      } else {
        answer.style.maxHeight = answer.scrollHeight + "px";
        btn.querySelector("span").textContent = "-";
      }
    });
  });
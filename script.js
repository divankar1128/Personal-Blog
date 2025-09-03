// Blog post data
const posts = {
    1: {
      title: "How I Started My Blog",
      body: "Starting a blog was one of the best decisions I made. I began by writing about topics I loved, slowly built consistency, and learned about SEO, content writing, and engagement. Blogging helped me connect with amazing people and grow personally and professionally."
    },
    2: {
      title: "Top 5 Productivity Hacks",
      body: "1. Use the Pomodoro technique.\n2. Plan your day the night before.\n3. Eliminate distractions (phone on silent!).\n4. Prioritize tasks with Eisenhower Matrix.\n5. Take short breaks to recharge. Try implementing these hacks daily and see the difference!"
    }
  };
  
  // Modal elements
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeBtn = document.querySelector(".close");
  
  // Open modal when "Read More" clicked
  document.querySelectorAll(".read-more").forEach(button => {
    button.addEventListener("click", () => {
      const postId = button.dataset.post;
      modalTitle.textContent = posts[postId].title;
      modalBody.textContent = posts[postId].body;
      modal.style.display = "block";
    });
  });
  
  // Close modal
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });
  
  // Close modal on outside click
  window.addEventListener("click", e => {
    if (e.target == modal) {
      modal.style.display = "none";
    }
  });
  
  // Mobile menu toggle
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
  
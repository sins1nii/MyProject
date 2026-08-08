document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
});

// Navbar Scroll Effect
window.onscroll = function() {
    const nav = document.querySelector('#mainNav');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
};

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70, // Offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});

// Auto-close mobile navbar on click
const navLinks = document.querySelectorAll('.nav-link');
const menuToggle = document.getElementById('navbarNav');
const bsCollapse = new bootstrap.Collapse(menuToggle, {toggle:false});
navLinks.forEach((l) => {
    l.addEventListener('click', () => { 
        if (window.innerWidth < 992) {
            bsCollapse.toggle(); 
        }
    });
});
function openModal1() {
  const modal = document.getElementById("myModal1");

  modal.style.display = "flex";
  modal.classList.remove("hide");

  setTimeout(() => {
    modal.classList.add("show");
  }, 10);
}

function closeModal1() {
  const modal = document.getElementById("myModal1");

  modal.classList.remove("show");
  modal.classList.add("hide");

  setTimeout(() => {
    modal.style.display = "none";
    modal.classList.remove("hide");
  }, 400);
}

function openModal2() {
  const modal = document.getElementById("myModal2");

  modal.style.display = "flex";
  modal.classList.remove("hide");

  setTimeout(() => {
    modal.classList.add("show");
  }, 10);
}

function closeModal2() {
  const modal = document.getElementById("myModal2");

  modal.classList.remove("show");
  modal.classList.add("hide");

  setTimeout(() => {
    modal.style.display = "none";
    modal.classList.remove("hide");
  }, 400);
}
function openModal3() {
  const modal = document.getElementById("myModal3");

  modal.style.display = "flex";
  modal.classList.remove("hide");

  setTimeout(() => {
    modal.classList.add("show");
  }, 10);
}

function closeModal3() {
  const modal = document.getElementById("myModal3");

  modal.classList.remove("show");
  modal.classList.add("hide");

  setTimeout(() => {
    modal.style.display = "none";
    modal.classList.remove("hide");
  }, 400);
}

document.querySelectorAll(".myForm").forEach(form => {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = form.querySelector(".email").value;
    let phone = form.querySelector(".phone").value;

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let phonePattern = /^[0-9]{10}$/;

    if (!email.match(emailPattern)) {
      alert("❌ Email ไม่ถูกต้อง");
      return;
    }

    if (!phone.match(phonePattern)) {
      alert("❌ เบอร์โทรต้องเป็นตัวเลข 10 หลัก");
      return;
    }

    alert("✅ ส่งข้อมูลสำเร็จ!");

    form.reset();

    const modal = form.closest(".modal");

    if (modal) {
      modal.classList.remove("show");
      modal.classList.add("hide");

      setTimeout(() => {
        modal.style.display = "none";
        modal.classList.remove("hide");
      }, 400);
    }
  });
});
document.addEventListener("mousemove", (e) => {
  for (let i = 0; i < 3; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";

    particle.style.left = e.clientX + "px";
    particle.style.top = e.clientY + "px";

    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 30;

    particle.style.setProperty("--x", Math.cos(angle) * distance + "px");
    particle.style.setProperty("--y", Math.sin(angle) * distance + "px");

    document.body.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 600);
  }
});
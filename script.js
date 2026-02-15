gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero h1",{y:80,opacity:0,duration:1.2});
gsap.utils.toArray(".section").forEach(sec=>{
    gsap.from(sec,{
        scrollTrigger:sec,
        y:60,
        opacity:0,
        duration:1
    });
});

const hero = document.querySelector(".hero");

hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    hero.style.setProperty("--x", x + "%");
    hero.style.setProperty("--y", y + "%");
});




let testimonials = document.querySelectorAll(".testimonial");
let currentIndex = 0;

function showTestimonial(index){
    testimonials.forEach(t => t.classList.remove("active"));
    testimonials[index].classList.add("active");
}

function nextTestimonial(){
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
}

function prevTestimonial(){
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentIndex);
}


/* FAQ Toggle */
document.querySelectorAll(".faq-item").forEach(item=>{
    item.addEventListener("click",()=>{
        let ans=item.querySelector(".faq-answer");
        ans.style.display = ans.style.display==="block"?"none":"block";
    });
});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {

        // Close all
        faqItems.forEach(i => {
            if(i !== item){
                i.classList.remove("active");
            }
        });

        // Toggle current
        item.classList.toggle("active");
    });
});

document.getElementById("whatsappForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let company = document.getElementById("company").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let phoneNumber = "919537665252";

    let whatsappMessage = 
`New Export Inquiry - Sajivaa Website

Name: ${name}
Company: ${company}
Email: ${email}

Requirement:
${message}`;

    let url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank");
});


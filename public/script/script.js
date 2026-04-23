const portfolioCountainer=document.querySelector(".portfolio-cards");

const projects = [
    {
      id: 1,
      title: "Corporate Dashboard System",
      description: "Pellentesque habitant morbi tristique senectus et netus.",
      category: "Web design",
      isFeatured: false,
      date: "2024",
      tags: ["HTML", "CSS", "JavaScript"],
      image: "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-2.webp",
    },
    {
      id: 2,
      title: "Smart Finance Application",
      description: "Maecenas tempus tellus eget condimentum rhoncus.",
      category: "Mobile App",
      isFeatured: true,
      date: "2024",
      tags: ["Flutter", "Dart", "Firebase"],
      image: "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-4.webp",
    },
    {
      id: 3,
      title: "Fashion Label Identity",
      description: "Donec quam felis ultricies nec pellentesque pretium.",
      category: "branding",
      isFeatured: false,
      date: "2023",
      tags: ["Photoshop", "Illustrator", "InDesign"],
      image: "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-6.webp",
    },
  ];
    
function renderedtags(tags){
    return`<span class="text-[.8rem] font-medium border rounded-xl px-1 flex items-center justify-center border-[#0ea5e91f] bg-[#0ea5e91f] text-[#0ea5e9] ">${tags}</span>`
}
function renderedfeature(portfolio){
    return portfolio.isFeatured? `<div
              class="feature absolute top-[16px] right-[16px] flex items-center px-5 py-1.5 bg-[#5694c3] text-white font-bold rounded-full gap-2 shadow-[0_4px_16px_color-mix(in_srgb,#0ea5e9_50%,transparent)]"
            >
              <div class="icon flex items-center">
                <i class="fa-solid fa-star text-[10px]"></i>
              </div>

              <div class="text text-[14px]">Featured</div>
            </div>`:""
}
  projects.forEach((portfolio)=>{
    portfolioCountainer.innerHTML+=`<div class="portfolio-card  overflow-hidden flex flex-col gap-4 shadow-sm border  border-white   rounded-xl relative  hover:-translate-y-2 transition-transform duration-300 ease-in-out ">
                    <div class="feature absolute top-[16px] left-[16px] font-sans px-5 py-1.5 bg-[#ffffff] text-[#0ea5e9] text-[13px] font-bold border rounded-[50px] shadow-[0_4px_12px_rgba(0,0,0,0.1)]  ">
                        ${portfolio.category}
                    </div>
                    ${renderedfeature(portfolio)}
                    <div class="portfolio-card-image  ">
                        <img src="${portfolio.image}" loading="lazy">
                    </div>
                    <div class="portfolio-card-text border-b border-[#4755691a] px-6 py-2 ">
                        <h2 class="font-bold text-lg mb-2 font-sans">${portfolio.title}</h2>
                        <p class="text-[.875rem] text-zinc-400 font-sans pb-2 ">${portfolio.description}</p>
                    </div>
                    <div class="portfolio-card-details flex justify-between items-center px-6 mb-5 ">
                        <div class="portfolio-card-details-first flex gap-5">
                            
                            ${portfolio.tags.map(renderedtags).join("")}
                        </div>
                        <div class="portfolio-card-details-second">
                            <span class="text-[.8125rem] font-semibold text-[#47556980]">${portfolio.date}</span>
                        </div>
                    </div>
                </div>`
  })
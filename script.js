let obj = [
  {
    name: "Alex Rivera",
    image: "https://i.pinimg.com/1200x/bb/00/fb/bb00fbabd0a58d0bc918cb8bd5664837.jpg",
    jobRole: "Senior Full Stack Developer",
    jobDescription: "Responsible for architecting scalable web applications and mentoring junior developers in React and Node.js best practices."
  },
  {
    name: "Samantha Chen",
    image: "https://i.pinimg.com/736x/e4/f2/e1/e4f2e1b67add3cc42567030f45d84666.jpg",
    jobRole: "UI/UX Designer",
    jobDescription: "Specializes in creating intuitive user journeys and high-fidelity wireframes that bridge the gap between user needs and technical feasibility."
  },
  {
    name: "Jordan Smith",
    image: "https://i.pinimg.com/736x/3f/3f/ac/3f3face97035004591eb2659fe9c7b53.jpg",
    jobRole: "Product Manager",
    jobDescription: "Leads the product roadmap strategy, gathering stakeholder requirements and ensuring timely delivery of high-impact features."
  },
  {
    name: "Priya Sharma",
    image: "https://i.pinimg.com/736x/9a/a8/31/9aa83169058d979f43a1c64da0496840.jpg",
    jobRole: "Data Scientist",
    jobDescription: "Utilizes machine learning models and statistical analysis to extract actionable insights from large datasets to drive business decisions."
  },
  {
    name: "Marcus Thorne",
    image: "https://i.pinimg.com/1200x/4e/a2/29/4ea229649e46e744b89fcb625723fc73.jpg",
    jobRole: "DevOps Engineer",
    jobDescription: "Manages cloud infrastructure and CI/CD pipelines, focusing on automation, security, and maximizing system uptime."
  },
  {
    name: "Elena Rodriguez",
    image: "https://i.pinimg.com/736x/d8/c3/d0/d8c3d0de8f17e4c524a92a602587e1fe.jpg",
    jobRole: "Content Strategist",
    jobDescription: "Develops comprehensive brand messaging and manages the editorial calendar across all digital marketing channels."
  },
  {
    name: "David Kim",
    image: "https://i.pinimg.com/736x/70/35/d2/7035d283b69f50bb18cd93fa144b2e9e.jpg",
    jobRole: "QA Automation Lead",
    jobDescription: "Oversees the end-to-end testing lifecycle, developing automated test suites to ensure the highest level of software quality."
  },
  {
    name: "Sarah Jenkins",
    image: "https://i.pinimg.com/736x/40/ab/6c/40ab6c52018bb2289db992ca9a9214c7.jpg",
    jobRole: "Cybersecurity Analyst",
    jobDescription: "Protects company assets by monitoring for threats, performing vulnerability assessments, and implementing security protocols."
  }
];
let sum='';
obj.forEach(function(elem){
    sum=sum+ `<div class="card">
            <img src="${elem.image}" alt="">
            <h1>${elem.name}</h1>
            <h2>${elem.jobRole}</h2>
            <p>${elem.jobDescription}</p>
        </div>`
}); 
let main=document.querySelector('main');
main.innerHTML=sum;   
// import TitleHeader from "../components/TitleHeader.jsx";
// import GlowCard from "../components/GlowCard.jsx";
// import { projectsCards } from "../constants/index.js";

// const ProjectsSection = () => {
//   return (
//     <section
//       id="projects"
//       className="w-full md:mt-40 mt-20 section-padding xl:px-0"
//     >
//       <div className="w-full h-full md:px-20 px-5">
//         <TitleHeader
//           title="🛠️ Projects"
//           sub="A Showcase of My Work & Learning Journey"
//         />

//         {/* Timeline */}
//         <div className="relative mt-20">
//           {/* Center timeline line */}
//           <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-cyan-500 to-cyan-700 h-full"></div>

//           <div className="space-y-20 relative z-10">
//             {projectsCards.map((project, index) => (
//               <div
//                 key={project.title}
//                 className={`flex flex-col md:flex-row items-center gap-10 ${
//                   index % 2 === 0 ? "md:flex-row-reverse" : ""
//                 }`}
//               >
//                 {/* Card */}
//                 <div className="md:w-1/2">
//                   <GlowCard card={project} index={index}>
//                     <h3 className="text-white text-xl font-semibold">
//                       {project.title}
//                     </h3>
//                     <p className="text-white-50 mt-2">{project.description}</p>

//                     {/* Tech stack with same cyan color */}
//                     <div className="flex flex-wrap gap-2 mt-4">
//                       {project.techStack.map((tech, i) => (
//                         <span
//                           key={i}
//                           className="px-3 py-1 text-xs md:text-sm rounded-full border 
//                                      bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
//                         >
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </GlowCard>
//                 </div>

//                 {/* Features list */}
//                 <div className="md:w-1/2">
//                   <ul className="list-disc ms-5 mt-5 flex flex-col gap-2 text-white-50">
//                     {project.features.map((feature, idx) => (
//                       <li key={idx} className="text-sm md:text-base">
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ProjectsSection;
import { useRef } from "react";
import TitleHeader from "../components/TitleHeader.jsx";
import GlowCard from "../components/GlowCard.jsx";
import { projectsCards } from "../constants/index.js";

// Import GSAP and its hooks
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ProjectsSection = () => {
  // Create a ref for the main container to scope our GSAP selectors
  const main = useRef();

  // useGSAP hook for all our animation logic
  useGSAP(() => {
    // --- Animate the timeline itself ---
    // This will "draw" the line as you scroll down the container
    gsap.from(".timeline", {
      scaleY: 0, // Start with a height of 0
      transformOrigin: "top top", // Ensure it scales from the top
      scrollTrigger: {
        trigger: ".timeline-container", // The element that triggers the animation
        start: "top 20%",     // Start when the top of the container hits 20% down the viewport
        end: "bottom 90%",  // End when the bottom of the container hits 90% down the viewport
        scrub: 1,           // Smoothly link animation progress to scroll position
      },
    });

    // --- Animate each project item ---
    const projectItems = gsap.utils.toArray(".project-item");
    projectItems.forEach((item, index) => {
      // Check if the index is even. In your layout, even cards are on the right (due to flex-row-reverse).
      const isEven = index % 2 === 0;

      gsap.from(item, {
        opacity: 0,
        // If even (right side), come from the right. If odd (left side), come from the left.
        xPercent: isEven ? 100 : -100,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: item,
          start: "top 80%", // Trigger when the top of the item is 80% down the screen
          once: true,     // Only run the animation once
        },
      });
    });

  }, { scope: main }); // Use the ref as a scope for our selectors

  return (
    <section
      ref={main} // Attach the ref here
      id="projects"
      className="w-full md:mt-40 mt-20 section-padding xl:px-0"
    >
      <div className="w-full h-full md:px-20 px-5">
        <TitleHeader
          title="🛠️ Projects"
          sub="A Showcase of My Work & Learning Journey"
        />

        {/* Timeline Container */}
        <div className="relative mt-20 timeline-container"> {/* Added a class for the trigger */}
          {/* Center timeline line */}
          <div className="timeline absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-cyan-500 to-cyan-700 h-full"></div> {/* Added "timeline" class */}

          <div className="space-y-20 relative z-10">
            {projectsCards.map((project, index) => (
              <div
                key={project.title}
                // Added "project-item" class for GSAP to target
                className={`project-item flex flex-col md:flex-row items-center gap-10 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Card */}
                <div className="md:w-1/2">
                  <GlowCard card={project} index={index}>
                    <h3 className="text-white text-xl font-semibold">
                      {project.title}
                    </h3>
                    <p className="text-white-50 mt-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.techStack.map((tech, i) => (
                        <span key={i} className="px-3 py-1 text-xs md:text-sm rounded-full border bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </GlowCard>
                </div>

                {/* Features list */}
                <div className="md:w-1/2">
                  <ul className="list-disc ms-5 mt-5 flex flex-col gap-2 text-white-50">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="text-sm md:text-base">{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

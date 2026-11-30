import "./FeaturedProjects.css";

import Container from "../../common/Container/Container";
import SectionHeader from "../../common/SectionHeader/SectionHeader";

import projects from "./projectsData";
import ProjectCard from "./ProjectCard";

function FeaturedProjects(){

return(

<section className="featured-projects">

<Container>

<SectionHeader
tag="FEATURED PROJECTS"
title="Projects That Deliver Real Business Value"
description="Every project is designed to solve business challenges with modern technology, scalable architecture, and exceptional user experience."
/>

<div className="projects-grid">

{projects.map(project=>(

<ProjectCard
key={project.id}
{...project}
/>

))}

</div>

</Container>

</section>

);

}

export default FeaturedProjects;
function ProjectCard({

    icon:Icon,

    title,

    category,

    description,

    technologies

}){

return(

<div className="project-card">

<div className="project-icon">
<Icon/>
</div>

<span className="project-category">
{category}
</span>

<h3>
{title}
</h3>

<p>
{description}
</p>

<div className="project-tech">

{technologies.map((tech)=>(

<span key={tech}>
{tech}
</span>

))}

</div>

</div>

);

}

export default ProjectCard;
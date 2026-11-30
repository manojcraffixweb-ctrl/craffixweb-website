import {
    FaUsersCog,
    FaGlobe,
    FaLaptopCode
} from "react-icons/fa";

const projects = [

{
    id:1,

    icon:FaUsersCog,

    title:"CrewDesk",

    category:"Enterprise Software",

    description:
    "A modern workspace management platform with employee management, attendance, leave, tasks, meetings, reporting, RBAC, and project collaboration.",

    technologies:[
        "React",
        "Redux",
        "Node.js",
        "Express",
        "MongoDB"
    ]

},

{

    id:3,

    icon:FaGlobe,

    title:"Business Websites",

    category:"Corporate",

    description:
    "Responsive company websites designed to strengthen digital presence and generate business enquiries.",

    technologies:[
        "React",
        "HTML",
        "CSS",
        "SEO"
    ]

},

{

    id:4,

    icon:FaLaptopCode,

    title:"Custom Web Applications",

    category:"Business Solutions",

    description:
    "Custom portals, dashboards, CRM, ERP, HRMS and workflow automation solutions built specifically for client requirements.",

    technologies:[
        "React",
        "Express",
        "MongoDB",
        "REST API"
    ]

}

];

export default projects;
const navLinks = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "About",
    path: "/about",
  },
  {
    title: "Software",
    path: "/software",
    hasDropdown: true,
    dropdownType: "software",
    dropdownItems: [
      {
        title: "Services",
        description:
          "Explore our technology and creative services designed to transform your digital presence.",
        path: "/services",
      },
      {
        title: "Works",
        description:
          "Discover software products, platforms and digital experiences developed by CraffixWeb.",
        path: "/works",
      },
    ],
  },
  // {
  //   title: "Portfolio",
  //   path: "/portfolio",
  // },
  {
    title: "Resources",
    path: "/resources",
    hasDropdown: true,
    dropdownType: "resources",
    dropdownItems: [
      {
        title: "Blog",
        description:
          "Insights and technology trends from our research team.",
        path: "/blog",
      },
      {
        title: "Case Studies",
        description:
          "Real-world projects and solutions developed through our technology expertise.",
        path: "/case-studies",
      },
    ],
  },
  {
    title: "Careers",
    path: "/careers",
  },
  {
    title: "Academy",
    path: "/academy",
  },
  {
    title: "Events",
    path: "/events",
  },
  {
    title: "Contact",
    path: "/contact",
  },
];

export default navLinks;
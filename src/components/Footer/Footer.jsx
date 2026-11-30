import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaWhatsapp,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock
} from "react-icons/fa";

import { Link } from "react-router-dom";

import "./Footer.css";

import Container from "../common/Container/Container";

/*
    CHANGE THIS PATH ONLY if your logo is stored
    somewhere else in your project.
*/
import logo from "../../assets/logos/CraffixWeb-Logo.png";


function Footer() {

    const socialLinks = [
        {
            icon: FaLinkedinIn,
            url: "https://www.linkedin.com/in/craffixweb-technologies-790aa7439/",
            label: "LinkedIn"
        },
        {
            icon: FaInstagram,
            url: "https://www.instagram.com/craffixweb?igsh=MTAzMGk5bTQ1aDh6bg==",
            label: "Instagram"
        },
        {
            icon: FaFacebookF,
            url: "https://www.facebook.com/share/1Efn4zJn4y/",
            label: "Facebook"
        },
        {
            icon: FaWhatsapp,
            url: "https://wa.me/917200659588",
            label: "WhatsApp"
        }
    ];


    return (

        <footer className="footer">

            <Container>

                <div className="footer-grid">

                    {/* ==================================================
                        COMPANY
                    ================================================== */}

                    <div className="footer-column footer-company">

                        <Link
                            to="/"
                            className="footer-brand"
                            aria-label="CraffixWeb Technologies Home"
                        >

                            <img
                                src={logo}
                                alt="CraffixWeb Technologies Logo"
                                className="footer-logo-image"
                            />

                            <div className="footer-brand-content">

                                <h2>
                                    CraffixWeb
                                </h2>

                                <span>
                                    Technologies
                                </span>

                            </div>

                        </Link>


                        <p className="footer-description">

                            CraffixWeb Technologies helps startups,
                            businesses and enterprises transform ideas
                            into powerful digital products through
                            modern websites, enterprise software,
                            AI-powered solutions and mobile applications.

                        </p>


                        <div className="social-icons">

                            {socialLinks.map((item, index) => {

                                const Icon = item.icon;

                                return (

                                    <a
                                        key={index}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={item.label}
                                    >

                                        <Icon />

                                    </a>

                                );

                            })}

                        </div>

                    </div>


                    {/* ==================================================
                        QUICK LINKS
                    ================================================== */}

                    <div className="footer-column">

                        <h3>
                            Quick Links
                        </h3>

                        <Link to="/">
                            Home
                        </Link>

                        <Link to="/about">
                            About
                        </Link>

                        <Link to="/services">
                            Services
                        </Link>

                        <Link to="/products">
                            Products
                        </Link>

                        <Link to="/portfolio">
                            Portfolio
                        </Link>

                        <Link to="/careers">
                            Careers
                        </Link>

                        <Link to="/contact">
                            Contact
                        </Link>

                    </div>


                    {/* ==================================================
                        SERVICES
                    ================================================== */}

                    <div className="footer-column">

                        <h3>
                            Our Services
                        </h3>

                        <span>
                            Website Development
                        </span>

                        <span>
                            Web Applications
                        </span>

                        <span>
                            Mobile Applications
                        </span>

                        <span>
                            AI Solutions
                        </span>

                        <span>
                            UI / UX Design
                        </span>

                        <span>
                            Digital Branding
                        </span>

                    </div>


                    {/* ==================================================
                        PRODUCTS
                    ================================================== */}

                    <div className="footer-column">

                        <h3>
                            Products
                        </h3>

                        <span>
                            CrewDesk
                        </span>

                        <span>
                            Craffix AI (Coming Soon)
                        </span>

                        <span>
                            Custom ERP Software
                        </span>

                        <span>
                            Business Automation
                        </span>

                    </div>


                    {/* ==================================================
                        CONTACT
                    ================================================== */}

                    <div className="footer-column footer-contact">

                        <h3>
                            Contact Us
                        </h3>


                        <a
                            href="tel:+917200659588"
                            className="footer-contact-item"
                        >

                            <FaPhoneAlt />

                            <span>
                                +91 7200659588
                            </span>

                        </a>


                        <a
                            href="tel:+919541064901"
                            className="footer-contact-item"
                        >

                            <FaPhoneAlt />

                            <span>
                                +91 95410 64901
                            </span>

                        </a>


                        <a
                            href="mailto:info@craffixweb.com"
                            className="footer-contact-item"
                        >

                            <FaEnvelope />

                            <span>
                                info@craffixweb.com
                                info.craffix@gmail.com
                            </span>

                        </a>


                        <div className="footer-contact-item">

                            <FaMapMarkerAlt />

                            <span>
                                Coimbatore,
                                Tamil Nadu,
                                India
                            </span>

                        </div>


                        <div className="footer-contact-item">

                            <FaClock />

                            <span>
                                Monday - Saturday
                            </span>

                        </div>

                    </div>

                </div>


                {/* ==================================================
                    FOOTER BOTTOM
                ================================================== */}

                <div className="footer-bottom">

                    <p>

                        © {new Date().getFullYear()} CraffixWeb Technologies.
                        All Rights Reserved.

                    </p>


                    <div className="footer-bottom-links">

                        <Link to="/privacy">
                            Privacy Policy
                        </Link>

                        <Link to="/terms">
                            Terms & Conditions
                        </Link>

                    </div>

                </div>

            </Container>

        </footer>

    );

}


export default Footer;
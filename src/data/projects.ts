import webgisImg from "../assets/webgis.webp";
import ticketingImg from "../assets/ticketing.webp";
import companyImg from "../assets/company.webp";
import sportApiImg from "../assets/sport-api.webp";
import proyekinApiImg from "../assets/proyekin-api.webp";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  color: string;
  github: string;
  demo?: string;
  image?: string;
}

const projects: Project[] = [
  {
    title: "Flood Potential WebGIS – Bengkulu Hilir Sub-Watershed",
    description:
      "WebGIS for flood potential mapping and peak discharge analysis using HEC-RAS",
    tags: ["PHP", "GeoJSON", "HEC-RAS"],
    color: "bg-blue-300",
    image: webgisImg,
    github: "https://github.com/Asyadam/banjir-bengkulu",
    demo: "",
  },
  {
    title: "Proyekin.id",
    description:
      "A backend e-commerce and marketplace microservices API built with a monolithic core service and microservices architecture. Features include authentication, product management, shopping cart, checkout, payment integration, email notifications, and shipping cost calculation.",
    tags: [
      "Golang",
      "Echo",
      "PostgreSQL",
      "Redis",
      "gRPC",
      "Docker",
    ],
    color: "bg-pink-300",
    image: proyekinApiImg,
    github: "https://github.com/Djarottosca/finalproject-ftgo-1",
    demo: "",
  },

  {
    title: "Sport Venue Rental API",
    description:
      "Developed a RESTful API for an online sports venue booking platform with secure JWT authentication, venue management, booking system, and role-based authorization.",
    tags: [
      "Golang",
      "Echo",
      "JWT",
      "PostgreSQL",
      "REST API",
    ],
    color: "bg-sky-300",
    image: sportApiImg,
    github: "https://github.com/Asyadam/IndividualProjectP2",
    demo: "",
  },

  {
    title: "Helpdesk Ticketing System",
    description:
      "Built a web-based helpdesk system for hospital IT support. Users can create support tickets, upload attachments, track ticket status, and communicate with administrators through a centralized dashboard.",
    tags: [
      "Laravel",
      "PHP",
      "MySQL",
      "Bootstrap",
      "JavaScript",
    ],
    color: "bg-green-300",
    image: ticketingImg,
    github: "https://github.com/Asyadam/service-ticket",
    demo: "",
  },

  {
    title: "Hospital Company Profile",
    description:
      "Designed and developed a responsive company profile website for a hospital, featuring service information, doctor profiles, facilities, contact details, and a modern user-friendly interface.",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
    ],
    color: "bg-yellow-300",
    image: companyImg,
    github: "https://github.com/Asyadam/mp-01Asyadam",
    demo: "",
  },
];

export default projects;
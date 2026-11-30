import {
  FiSend,
  FiSearch,
  FiCode,
  FiCheckCircle,
} from "react-icons/fi";

const processData = [
  {
    id: 1,
    step: "01",
    icon: FiSend,
    title: "Application Submission",
    description:
      "Submit your resume and application for your preferred role.",
  },
  {
    id: 2,
    step: "02",
    icon: FiSearch,
    title: "Resume Screening",
    description:
      "Our HR team reviews your profile and experience.",
  },
  {
    id: 3,
    step: "03",
    icon: FiCode,
    title: "Interview & Assessment",
    description:
      "Showcase your skills through technical, practical or role-specific discussions.",
  },
  {
    id: 4,
    step: "04",
    icon: FiCheckCircle,
    title: "Final Discussion & Selection",
    description:
      "Discuss the opportunity, expectations and next steps with our team.",
  },
];

export default processData;

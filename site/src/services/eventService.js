// CraffixWeb Event Service & Storage Layer
import { INNOVATHON_APPLY_URL } from "../config/innovathon";

const EVENTS_STORAGE_KEY = "craffix_events_data_v4";
const REGISTRATIONS_STORAGE_KEY = "craffix_event_registrations_v4";

export const EVENT_CATEGORIES = [
  "Technical Workshops",
  "Coding Competitions",
  "Hackathons",
  "Web Development",
  "Artificial Intelligence",
  "UI/UX & Product Design",
  "Cloud & DevOps",
  "Career Development",
];

export const INITIAL_EVENTS = [
  {
    eventId: "innovathon-2026",
    title: "INNOVATHON 2026",
    tagline: "Think. Innovate. Build. Transform.",
    description:
      "A 24-hour inter-college hackathon by the Department of CSE, SRIT and CraffixWeb Technologies, uniting students to build real-world AI, web, and enterprise solutions.",
    fullDescription:
      "INNOVATHON 2026 is a 24-hour hackathon conducted by the Department of Computer Science and Engineering, Sri Ramakrishna Institute of Technology (SRIT), in collaboration with CraffixWeb Technologies. Student teams solve high-impact industry problems and design, build, and pitch working prototypes across AI Automation, Enterprise SaaS, FinTech, and Smart Campus ecosystems.",
    banner: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    category: "Hackathons",
    startDate: "2026-12-09",
    endDate: "2026-12-22",
    startTime: "09:00 AM IST",
    endTime: "05:00 PM IST",
    registrationDeadline: "2026-12-08",
    mode: "Offline",
    venue: "Sri Ramakrishna Institute of Technology, Coimbatore",
    eligibility: "B.E. / B.Tech Students (Teams of 1 to 4)",
    maxTeamSize: 4,
    capacity: 300,
    registeredCount: 0,
    registrationUrl: INNOVATHON_APPLY_URL,
    objectives: [
      "Architect and ship a working software prototype within 24 hours.",
      "Receive technical mentorship from CraffixWeb architects and faculty mentors.",
      "Demonstrate scalable system design, UI/UX polish, and real-world business impact.",
      "Compete for innovation awards, certificates, and CraffixWeb engineering internships.",
    ],
    instructions: [
      "Teams may consist of 1 to 4 members from B.E. / B.Tech programs.",
      "Round 1: 9–12 Dec · Round 2: 14–17 Dec · Round 3 (24-hour on-campus finale): 21–22 Dec 2026.",
      "Registration, team formation, payment and submissions are handled on the official INNOVATHON portal.",
      "Duplicate registrations with the same Team Leader email are not permitted.",
      "Final source code must be original.",
    ],
    publicationStatus: "published",
    status: "upcoming",
    createdAt: "2026-11-24T09:00:00Z",
    updatedAt: "2026-11-24T09:00:00Z",
  },
];

export const INITIAL_REGISTRATIONS = [];

// Remove sample data cached in visitors' browsers by older site versions
try {
  ["craffix_events_data_v2", "craffix_event_registrations_v2", "craffix_events_innovathon_seeded_v2"].forEach((k) =>
    localStorage.removeItem(k)
  );
} catch {
  /* storage unavailable */
}

export function getStoredEvents() {
  try {
    const data = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(INITIAL_EVENTS));
      return INITIAL_EVENTS;
    }
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : INITIAL_EVENTS;
  } catch {
    return INITIAL_EVENTS;
  }
}

export function saveStoredEvents(events) {
  try {
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
  } catch (err) {
    console.error("Failed to save events to storage", err);
  }
}

export function getStoredRegistrations() {
  try {
    const data = localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(INITIAL_REGISTRATIONS));
      return INITIAL_REGISTRATIONS;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_REGISTRATIONS;
  }
}

export function saveStoredRegistrations(registrations) {
  try {
    localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(registrations));
  } catch (err) {
    console.error("Failed to save registrations to storage", err);
  }
}

export const eventService = {
  getAllEvents() {
    return getStoredEvents();
  },

  getPublishedEvents() {
    return getStoredEvents().filter((e) => e.publicationStatus === "published");
  },

  getUpcomingPublishedEvents(limit = 3) {
    const events = getStoredEvents()
      .filter((e) => e.publicationStatus === "published" && e.status === "upcoming")
      .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
    return limit ? events.slice(0, limit) : events;
  },

  getNextUpcomingEvent() {
    const upcoming = this.getUpcomingPublishedEvents(1);
    return upcoming.length > 0 ? upcoming[0] : null;
  },

  isEventRegistrationOpen(event) {
    if (!event) return { open: false, reason: "Event not found" };
    if (event.publicationStatus !== "published") {
      return { open: false, reason: "Unpublished" };
    }
    if (event.status === "completed") {
      return { open: false, reason: "Event Completed" };
    }
    if (event.registrationDeadline) {
      const deadline = new Date(event.registrationDeadline + "T23:59:59");
      if (new Date() > deadline) {
        return { open: false, reason: "Registration Closed" };
      }
    }
    if (event.capacity && (event.registeredCount || 0) >= event.capacity) {
      return { open: false, reason: "Capacity Full" };
    }
    return { open: true, reason: "Registration Open" };
  },

  getEventById(eventId) {
    const events = getStoredEvents();
    return events.find((e) => e.eventId === eventId) || null;
  },

  createEvent(eventData) {
    const events = getStoredEvents();
    const eventId =
      eventData.eventId ||
      eventData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "") + `-${Date.now().toString().slice(-4)}`;

    const newEvent = {
      ...eventData,
      eventId,
      registeredCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    events.unshift(newEvent);
    saveStoredEvents(events);
    return newEvent;
  },

  updateEvent(eventId, updatedFields) {
    const events = getStoredEvents();
    const index = events.findIndex((e) => e.eventId === eventId);
    if (index === -1) return null;

    events[index] = {
      ...events[index],
      ...updatedFields,
      updatedAt: new Date().toISOString(),
    };

    saveStoredEvents(events);
    return events[index];
  },

  deleteEvent(eventId) {
    const registrations = getStoredRegistrations();
    const hasActiveRegistrations = registrations.some(
      (r) => r.eventId === eventId && r.participationStatus !== "Cancelled"
    );

    if (hasActiveRegistrations) {
      return {
        success: false,
        error: "Cannot delete event with active registrations. Cancel registrations first.",
      };
    }

    const events = getStoredEvents().filter((e) => e.eventId !== eventId);
    saveStoredEvents(events);
    return { success: true };
  },

  getRegistrations() {
    return getStoredRegistrations();
  },

  getUserRegistrations(participantIdOrEmail) {
    if (!participantIdOrEmail) return [];
    const normalized = participantIdOrEmail.toLowerCase();
    return getStoredRegistrations().filter(
      (r) =>
        r.participantId === participantIdOrEmail ||
        (r.participantEmail && r.participantEmail.toLowerCase() === normalized)
    );
  },

  // Public Registration - NO login required
  registerPublicParticipant({
    eventId,
    fullName,
    email,
    mobileNumber,
    participantType,
    college,
    department,
    yearOfStudy,
    degree,
    teamName,
    teamSize,
    projectTopic,
    teamLeaderName,
    teamLeaderEmail,
    teamLeaderMobile,
    mentorName,
    mentorEmail,
  }) {
    const resolvedName = (fullName || "").trim();
    const resolvedEmail = (email || "").trim().toLowerCase();
    const resolvedMobile = (mobileNumber || "").trim();

    if (!resolvedName || !resolvedEmail || !resolvedMobile) {
      return { success: false, error: "Full Name, Email Address and Mobile Number are required." };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(resolvedEmail)) {
      return { success: false, error: "Please provide a valid email address." };
    }

    const cleanMobile = resolvedMobile.replace(/\D/g, "");
    if (cleanMobile.length < 10) {
      return { success: false, error: "Please provide a valid 10-digit mobile number." };
    }

    const event = this.getEventById(eventId);
    if (!event) {
      return { success: false, error: "The selected event could not be found." };
    }

    if (event.publicationStatus !== "published") {
      return { success: false, error: "This event is currently not open for public registrations." };
    }

    if (event.status === "completed") {
      return { success: false, error: "This event has already concluded." };
    }

    if (event.registrationDeadline) {
      const deadline = new Date(event.registrationDeadline + "T23:59:59");
      if (new Date() > deadline) {
        return { success: false, error: "The registration deadline for this event has passed." };
      }
    }

    if (event.capacity && event.registeredCount >= event.capacity) {
      return { success: false, error: "Event registration capacity has been reached." };
    }

    // Team size validation when provided
    const maxTeamSize = Number(event.maxTeamSize) || 4;
    if (teamSize !== undefined && teamSize !== null && teamSize !== "") {
      const parsedSize = Number(teamSize);
      if (Number.isNaN(parsedSize) || parsedSize < 1 || parsedSize > maxTeamSize) {
        return {
          success: false,
          error: `Team size must be between 1 and ${maxTeamSize} members.`,
        };
      }
    }

    const normalizedLeaderEmail = (teamLeaderEmail || resolvedEmail).trim().toLowerCase();
    if (!emailRegex.test(normalizedLeaderEmail)) {
      return { success: false, error: "Please provide a valid Team Leader email address." };
    }

    if (mentorEmail && mentorEmail.trim() && !emailRegex.test(mentorEmail.trim())) {
      return { success: false, error: "Please provide a valid Mentor email address." };
    }

    const registrations = getStoredRegistrations();
    const existing = registrations.find((r) => {
      if (r.eventId !== eventId || r.participationStatus === "Cancelled") return false;
      const existingLeader = (r.teamLeaderEmail || "").toLowerCase();
      const existingParticipant = (r.participantEmail || "").toLowerCase();
      return (
        existingLeader === normalizedLeaderEmail ||
        existingParticipant === normalizedLeaderEmail ||
        existingParticipant === resolvedEmail
      );
    });

    if (existing) {
      return {
        success: false,
        error: `A registration with Team Leader email "${normalizedLeaderEmail}" already exists for this event (Ref: ${existing.registrationId}).`,
      };
    }

    let registrationRef = "";
    const existingIds = new Set(registrations.map((r) => r.registrationId));
    do {
      registrationRef = `CW-EVT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    } while (existingIds.has(registrationRef));

    const newRegistration = {
      registrationId: registrationRef,
      eventId: event.eventId,
      eventTitle: event.title,
      eventBanner: event.banner,
      eventDate: event.startDate,
      eventTime: event.startTime,
      eventMode: event.mode,
      participantId: registrationRef,
      participantName: resolvedName,
      participantEmail: resolvedEmail,
      participantMobile: resolvedMobile,
      participantRole: participantType || "Student",
      college: college ? college.trim() : "N/A",
      department: department ? department.trim() : "N/A",
      yearOfStudy: yearOfStudy || "N/A",
      degree: degree ? degree.trim() : undefined,
      teamName: teamName ? teamName.trim() : undefined,
      teamSize: teamSize ? Number(teamSize) : undefined,
      projectTopic: projectTopic ? projectTopic.trim() : undefined,
      teamLeaderName: (teamLeaderName || resolvedName).trim(),
      teamLeaderEmail: normalizedLeaderEmail,
      teamLeaderMobile: (teamLeaderMobile || resolvedMobile).trim(),
      mentorName: mentorName ? mentorName.trim() : undefined,
      mentorEmail: mentorEmail ? mentorEmail.trim().toLowerCase() : undefined,
      registrationDate: new Date().toISOString().split("T")[0],
      participationStatus: "Confirmed",
    };

    registrations.unshift(newRegistration);
    saveStoredRegistrations(registrations);

    // Increment registeredCount
    this.updateEvent(eventId, {
      registeredCount: (event.registeredCount || 0) + 1,
    });

    return { success: true, registration: newRegistration };
  },

  cancelRegistration(registrationId) {
    const registrations = getStoredRegistrations();
    const index = registrations.findIndex((r) => r.registrationId === registrationId);

    if (index === -1) {
      return { success: false, error: "Registration record not found." };
    }

    const eventId = registrations[index].eventId;
    registrations[index].participationStatus = "Cancelled";
    saveStoredRegistrations(registrations);

    const event = this.getEventById(eventId);
    if (event && event.registeredCount > 0) {
      this.updateEvent(eventId, {
        registeredCount: event.registeredCount - 1,
      });
    }

    return { success: true };
  },

  updateRegistrationStatus(registrationId, newStatus) {
    const registrations = getStoredRegistrations();
    const index = registrations.findIndex((r) => r.registrationId === registrationId);
    if (index === -1) {
      return { success: false, error: "Registration record not found." };
    }

    registrations[index].participationStatus = newStatus;
    saveStoredRegistrations(registrations);
    return { success: true, registration: registrations[index] };
  },
};

export default eventService;

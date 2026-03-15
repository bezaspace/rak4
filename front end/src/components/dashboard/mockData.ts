export interface MockPatient {
  id: string;
  name: string;
  age: number;
  sex: string;
  phone: string;
  email: string;
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  surgery: {
    type: string;
    date: string;
    reason: string;
    surgeon: string;
    hospital: string;
    notes: string;
  };
  medicalHistory: {
    conditions: Array<{ name: string; status: string; severity: "mild" | "moderate" | "severe" }>;
    allergies: Array<{ allergen: string; reaction: string; severity: "mild" | "severe" }>;
    medications: Array<{ name: string; dosage: string; frequency: string; purpose: string }>;
    biomarkers: Array<{ name: string; value: string; target: string; unit: string; status: "normal" | "borderline" | "high" | "low" }>;
  };
  treatmentPlan: {
    startDate: string;
    estimatedEndDate: string;
    currentPhase: number;
    phases: Array<{
      week: string;
      title: string;
      focus: string;
      goals: string[];
      milestones: string[];
      restrictions: string[];
      status: "completed" | "active" | "upcoming";
    }>;
  };
  dailySchedule: Array<{
    id: string;
    time: string;
    endTime: string;
    title: string;
    type: "medication" | "exercise" | "diet" | "rest" | "therapy" | "checkup";
    instructions: string[];
    status: "done" | "pending" | "missed" | "in-progress";
    notes?: string;
  }>;
  progress: {
    overallAdherence: number;
    weeklyAdherence: number[];
    phaseProgress: number;
    daysSinceSurgery: number;
    totalDaysPlan: number;
    activityBreakdown: {
      medication: number;
      exercise: number;
      diet: number;
      therapy: number;
      rest: number;
    };
    recentMilestones: Array<{
      milestone: string;
      achievedDate: string;
      phase: number;
    }>;
  };
}

export const mockPatient: MockPatient = {
  id: "patient-001",
  name: "Rajesh Kumar",
  age: 52,
  sex: "Male",
  phone: "+91 98765 43210",
  email: "rajesh.kumar@email.com",
  emergencyContact: {
    name: "Priya Kumar",
    relation: "Spouse",
    phone: "+91 98765 43211",
  },
  surgery: {
    type: "Total Knee Replacement (Right)",
    date: "2026-02-15",
    reason:
      "Severe osteoarthritis of right knee with grade 4 cartilage damage causing chronic pain, limited mobility, and inability to perform daily activities. Conservative treatments including physiotherapy, medications, and injections provided only temporary relief over the past 2 years.",
    surgeon: "Dr. Anand Mehta",
    hospital: "Apollo Hospital, Delhi",
    notes: "Uncomplicated surgery. Patient responded well to anesthesia. No intraoperative complications.",
  },
  medicalHistory: {
    conditions: [
      { name: "Osteoarthritis (Right Knee)", status: "Post-surgical", severity: "severe" },
      { name: "Hypertension", status: "Controlled with medication", severity: "moderate" },
      { name: "Type 2 Diabetes", status: "Controlled with medication", severity: "moderate" },
      { name: "Hyperlipidemia", status: "Controlled with medication", severity: "mild" },
      { name: "Obesity (BMI 29.5)", status: "Under management", severity: "moderate" },
    ],
    allergies: [
      { allergen: "Penicillin", reaction: "Skin rash, hives", severity: "mild" },
      { allergen: "Sulfa drugs", reaction: "Nausea, vomiting", severity: "severe" },
    ],
    medications: [
      { name: "Amlodipine", dosage: "5mg", frequency: "Once daily", purpose: "Blood pressure" },
      { name: "Metformin", dosage: "500mg", frequency: "Twice daily", purpose: "Blood sugar" },
      { name: "Atorvastatin", dosage: "10mg", frequency: "Once daily (night)", purpose: "Cholesterol" },
      { name: "Aspirin", dosage: "75mg", frequency: "Once daily", purpose: "Blood thinner" },
    ],
    biomarkers: [
      { name: "Blood Pressure", value: "128/82", target: "<130/80", unit: "mmHg", status: "normal" },
      { name: "Fasting Glucose", value: "118", target: "<126", unit: "mg/dL", status: "borderline" },
      { name: "HbA1c", value: "6.8", target: "<7.0", unit: "%", status: "normal" },
      { name: "Total Cholesterol", value: "195", target: "<200", unit: "mg/dL", status: "normal" },
      { name: "BMI", value: "29.5", target: "<25", unit: "kg/m²", status: "high" },
    ],
  },
  treatmentPlan: {
    startDate: "2026-02-15",
    estimatedEndDate: "2026-05-15",
    currentPhase: 2,
    phases: [
      {
        week: "Weeks 1-2",
        title: "Immediate Post-Op Recovery",
        focus: "Pain management, wound care, gentle mobility",
        goals: [
          "Manage pain effectively (target VAS < 4)",
          "Complete wound healing without infection",
          "Achieve 0-30 degree knee flexion",
          "Independent bed mobility",
          "Begin ankle pumps and quad sets",
        ],
        milestones: [
          "Wound assessment passed",
          "Pain under control without IV medication",
          "First physiotherapy session completed",
        ],
        restrictions: ["No weight-bearing without support", "No bending knee beyond 30 degrees", "Avoid sitting with legs crossed"],
        status: "completed",
      },
      {
        week: "Weeks 3-6",
        title: "Early Rehabilitation",
        focus: "Increasing range of motion, light strengthening",
        goals: [
          "Achieve 0-90 degree knee flexion",
          "Walk with walker/crutches independently",
          "Begin seated leg raises and heel slides",
          "Reduce swelling significantly",
          "Transition to oral pain medications only",
        ],
        milestones: [
          "90 degree flexion achieved",
          "Walker-assisted walking for 10 minutes",
          "Stair climbing with support initiated",
        ],
        restrictions: ["No high-impact activities", "Use walking aid as prescribed", "Elevate leg when resting"],
        status: "active",
      },
      {
        week: "Weeks 7-12",
        title: "Progressive Strengthening",
        focus: "Building strength, improving gait, increasing endurance",
        goals: [
          "Achieve 0-120 degree knee flexion",
          "Walk independently without assistive device",
          "Begin stationary cycling",
          "Complete household activities independently",
          "Achieve full weight-bearing tolerance",
        ],
        milestones: [
          "Walk without assistive device",
          "Complete a full flight of stairs",
          "120 degree flexion achieved",
        ],
        restrictions: ["Avoid running or jumping", "Use caution on uneven surfaces", "No deep squats"],
        status: "upcoming",
      },
      {
        week: "Weeks 13-24",
        title: "Return to Normal Activities",
        focus: "Functional training, activity-specific exercises",
        goals: [
          "Full range of motion (0-135 degrees)",
          "Return to work and daily activities",
          "Swimming and low-impact exercise",
          "Maintain strength and flexibility",
          "Long-term joint health management",
        ],
        milestones: [
          "Return to work",
          "Drive independently",
          "Complete recreational activities",
        ],
        restrictions: ["Avoid contact sports", "Lifelong weight management recommended", "Regular follow-up appointments"],
        status: "upcoming",
      },
    ],
  },
  dailySchedule: [
    {
      id: "sched-001",
      time: "07:00",
      endTime: "07:30",
      title: "Morning Medications",
      type: "medication",
      instructions: [
        "Take Metformin 500mg with breakfast",
        "Take Amlodipine 5mg with water",
        "Take Aspirin 75mg after food",
      ],
      status: "done",
    },
    {
      id: "sched-002",
      time: "07:30",
      endTime: "08:15",
      title: "Breakfast",
      type: "diet",
      instructions: [
        "High-protein meal (eggs, dal, or paneer)",
        "Include whole grain (roti/oats)",
        "Fresh fruits - low glycemic index",
        "Warm water with lemon",
      ],
      status: "done",
      notes: "Diabetic-friendly meal plan",
    },
    {
      id: "sched-003",
      time: "09:00",
      endTime: "10:00",
      title: "Morning Physiotherapy Session",
      type: "therapy",
      instructions: [
        "Heel slides - 3 sets of 15 reps",
        "Quad sets - 3 sets of 10 reps (hold 5 sec)",
        "Seated knee flexion - 3 sets of 10 reps",
        "Ankle pumps - 3 sets of 20 reps",
        "Short walks with walker - 10 minutes",
        "Ice application post-exercise - 15 min",
      ],
      status: "in-progress",
      notes: "Home visit by physiotherapist",
    },
    {
      id: "sched-004",
      time: "10:30",
      endTime: "11:00",
      title: "Blood Sugar Check",
      type: "checkup",
      instructions: [
        "Check blood glucose level",
        "Log reading in diary",
        "Report if below 70 or above 180",
      ],
      status: "pending",
    },
    {
      id: "sched-005",
      time: "12:30",
      endTime: "13:15",
      title: "Lunch",
      type: "diet",
      instructions: [
        "Balanced meal with protein and fiber",
        "Brown rice or roti (1-2 pieces)",
        "Vegetables and dal",
        "Avoid fried foods",
      ],
      status: "pending",
    },
    {
      id: "sched-006",
      time: "14:00",
      endTime: "14:30",
      title: "Afternoon Exercises",
      type: "exercise",
      instructions: [
        "Straight leg raises - 3 sets of 10 reps",
        "Standing hip abduction - 3 sets of 10 reps",
        "Calf raises - 3 sets of 10 reps",
        "Wall slides (partial) - 3 sets of 8 reps",
      ],
      status: "pending",
      notes: "Do not exceed 90 degree knee flexion",
    },
    {
      id: "sched-007",
      time: "15:00",
      endTime: "15:30",
      title: "Evening Medications",
      type: "medication",
      instructions: [
        "Take Atorvastatin 10mg",
        "Take Metformin 500mg with snack",
        "Pain medication as needed (Diclofenac if required)",
      ],
      status: "pending",
    },
    {
      id: "sched-008",
      time: "17:00",
      endTime: "17:30",
      title: "Evening Walk",
      type: "exercise",
      instructions: [
        "Walk with walker in house - 15 minutes",
        "Practice heel-toe walking pattern",
        "Rest if experiencing increased pain or swelling",
      ],
      status: "pending",
    },
    {
      id: "sched-009",
      time: "19:00",
      endTime: "19:45",
      title: "Dinner",
      type: "diet",
      instructions: [
        "Light dinner - avoid heavy meals",
        "Grilled or steamed vegetables",
        "Protein (fish/chicken/dal)",
        "Avoid carbohydrates after 7 PM",
      ],
      status: "pending",
    },
    {
      id: "sched-010",
      time: "21:00",
      endTime: "21:30",
      title: "Night Routine",
      type: "rest",
      instructions: [
        "Apply ice pack to knee - 15 minutes",
        "Elevate leg on pillows",
        "Gentle ankle movements",
        "Blood sugar check before sleep",
      ],
      status: "pending",
    },
  ],
  progress: {
    overallAdherence: 87,
    weeklyAdherence: [92, 88, 85, 87],
    phaseProgress: 65,
    daysSinceSurgery: 12,
    totalDaysPlan: 90,
    activityBreakdown: {
      medication: 95,
      exercise: 78,
      diet: 85,
      therapy: 100,
      rest: 90,
    },
    recentMilestones: [
      { milestone: "Wound healing assessment passed", achievedDate: "2026-02-22", phase: 1 },
      { milestone: "Pain managed without IV medication", achievedDate: "2026-02-20", phase: 1 },
      { milestone: "First physiotherapy session", achievedDate: "2026-02-17", phase: 1 },
      { milestone: "30 degree flexion achieved", achievedDate: "2026-02-24", phase: 1 },
      { milestone: "Walker-assisted walking started", achievedDate: "2026-02-25", phase: 2 },
    ],
  },
};

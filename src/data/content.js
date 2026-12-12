import {
  Atom,
  Calculator,
  GraduationCap,
  Lightbulb,
  Target,
  TrendingUp,
} from "lucide-react";

export const courses = [
  {
    id: "school-tuition",
    title: "School Tuition",
    label: "ALL SUBJECTS · CLASSES 1–10",
    description:
      "Academic support across school subjects for Classes 1–10, helping students build a steady foundation as they progress through school.",
    icon: GraduationCap,
    tone: "blue",

    details: {
      intro:
        "School Tuition at Scholar Coaching Center is intended to support students in Classes 1–10 across their school subjects. The focus is on understanding lessons, strengthening foundations and practising topics in a clear, encouraging way.",

      suitableFor:
        "Students in Classes 1–10 who would benefit from structured academic support across their school subjects.",

      focusAreas: [
        "Understanding class topics and important concepts step by step.",
        "Strengthening foundations across school subjects.",
        "Working through examples, exercises and practice questions.",
        "Revisiting topics that need more explanation or practice.",
        "Building consistent study habits and confidence in learning.",
      ],

      learningSteps: [
        "Understand the topic and the ideas behind it.",
        "Work through examples with clear explanations.",
        "Practise questions to reinforce understanding.",
        "Review progress and identify topics that need more attention.",
      ],

      note: "The subjects and learning focus can be discussed according to the student’s class and current requirements.",
    },
  },

  {
    id: "science-maths",
    title: "Science & Mathematics",
    label: "CLASSES 9–12",
    description:
      "Focused learning support in Science and Mathematics for students navigating more advanced concepts and topics.",
    icon: Atom,
    tone: "coral",

    details: {
      intro:
        "Science and Mathematics support for Classes 9–12, with attention to understanding concepts, solving problems and becoming comfortable with more advanced school topics.",

      suitableFor:
        "Students in Classes 9–12 who want additional support with Science, Mathematics or particular topics they find challenging.",

      focusAreas: [
        "Breaking down Science concepts into clear, understandable steps.",
        "Building confidence with mathematical methods and problem-solving.",
        "Working through examples and numerical questions.",
        "Connecting concepts with the questions students are expected to practise.",
        "Revising class topics and identifying areas for further practice.",
      ],

      learningSteps: [
        "Identify the topic and understand its core concepts.",
        "Review relevant methods, definitions and examples.",
        "Practise questions with increasing focus on independent problem-solving.",
        "Review mistakes and revisit concepts where needed.",
      ],

      note: "Students can enquire about the specific class, subject and topics for which they need support.",
    },
  },

  {
    id: "vedic-maths",
    title: "Vedic Mathematics",
    label: "SMART MATHS",
    description:
      "Explore number patterns and calculation techniques that make mental maths interesting, engaging and enjoyable.",
    icon: Calculator,
    tone: "yellow",

    details: {
      intro:
        "Vedic Mathematics introduces alternative ways to approach calculations and number patterns. It can make practising mathematics more engaging while encouraging learners to think flexibly about numbers.",

      suitableFor:
        "Learners who are curious about mental mathematics and want to explore calculation techniques beyond their usual methods.",

      focusAreas: [
        "Exploring number patterns and relationships.",
        "Learning mental calculation strategies.",
        "Practising arithmetic techniques with examples.",
        "Choosing suitable methods for different types of calculations.",
        "Developing calculation fluency through regular practice.",
      ],

      learningSteps: [
        "Get familiar with a calculation idea or number pattern.",
        "Understand when and how the technique can be applied.",
        "Try guided examples and compare different approaches.",
        "Practise independently to build familiarity and confidence.",
      ],

      note: "The learning pace and starting point can be discussed based on the learner’s current comfort with mathematics.",
    },
  },
];

export const principles = [
  {
    number: "01",
    title: "Concepts before memorising",
    description:
      "Focus on the idea behind each topic, so learning has meaning and stays connected.",
    icon: Lightbulb,
    tone: "blue",
  },
  {
    number: "02",
    title: "Practice with purpose",
    description:
      "Work through examples and problems to turn understanding into stronger skills.",
    icon: Target,
    tone: "coral",
  },
  {
    number: "03",
    title: "Confidence to keep growing",
    description:
      "Make room for questions, curiosity and progress at every learning stage.",
    icon: TrendingUp,
    tone: "yellow",
  },
];

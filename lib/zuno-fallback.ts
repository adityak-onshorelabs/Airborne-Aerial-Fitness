/**
 * Frozen snapshot of the Zuno class types (name, age group, description
 * points), pulled from airborne.zuno.club. Used as the fallback when the live
 * fetch in lib/zuno.ts fails, so /classes never renders empty. Treat as
 * generated, do not hand-edit. Prices and schedules are deliberately NOT
 * mirrored here: the site never shows them (they live in the app / WhatsApp).
 */
import type { ClassType } from "./zuno-format";

export const FALLBACK_CLASS_TYPES: ClassType[] = [
  {
    "id": "69e119b3c604b667e0c0df16",
    "name": "Aerial Fitness",
    "ageGroup": "Adults",
    "strengthLevel": 1,
    "descriptionPoints": [
      "Aerial hammock basics & foundation",
      "Mix of Pilates, yoga and Strength on the hammock",
      "Flexibility & mobility training",
      "Balance, coordination & body control",
      "No prior fitness or aerial experience needed",
      "No age bar, no gender bar, no weight bar"
    ],
    "isActive": true
  },
  {
    "id": "69e119b3c604b667e0c0df18",
    "name": "Aerial Silk & Hoop",
    "ageGroup": "Adults",
    "strengthLevel": 2,
    "descriptionPoints": [
      "Basic & advanced climbs",
      "Wraps, locks & safe foot techniques",
      "Strength & flexibility training",
      "Drops & transitions (level-appropriate)",
      "Flow sequences & endurance building",
      "Body awareness, control & confidence"
    ],
    "isActive": true
  },
  {
    "id": "69f49d2a881c9731695d78ea",
    "name": "Dance Fitness",
    "ageGroup": "Adults",
    "strengthLevel": 1,
    "descriptionPoints": [],
    "isActive": true
  },
  {
    "id": "69e119b3c604b667e0c0df19",
    "name": "Functional Training",
    "ageGroup": "Adults",
    "strengthLevel": 1,
    "descriptionPoints": [
      "Core stability & balance training",
      "Endurance & conditioning",
      "Safe, scalable & effective",
      "Beginner friendly",
      "All fitness levels welcome",
      "No age, gender or weight bar"
    ],
    "isActive": true
  },
  {
    "id": "69e119b3c604b667e0c0df15",
    "name": "Kids Aerial Fitness",
    "ageGroup": "Kids",
    "strengthLevel": 1,
    "descriptionPoints": [
      "Basics of aerial hammock",
      "Flexibility, Balance, coordination & spatial awareness",
      "Creative movement & simple flows",
      "Builds confidence & body awareness",
      "Improves posture & focus",
      "Age-appropriate progressions"
    ],
    "isActive": true
  },
  {
    "id": "69e119b3c604b667e0c0df14",
    "name": "Mat Pilates",
    "ageGroup": "Adults",
    "strengthLevel": 1,
    "descriptionPoints": [
      "Core strength & stability",
      "Posture correction & alignment",
      "Controlled, low-impact movements",
      "Full-body toning & endurance",
      "Injury-preventive strengthening",
      "Joint mobility & range of motion",
      "Muscle release & flexibility"
    ],
    "isActive": true
  },
  {
    "id": "69e119b3c604b667e0c0df13",
    "name": "Trampoline Fitness",
    "ageGroup": "Adults",
    "strengthLevel": 1,
    "descriptionPoints": [
      "Full-body strength & endurance training",
      "Core activation through controlled jumps",
      "Fat-burning without joint stress",
      "Improves lymphatic system"
    ],
    "isActive": true
  },
  {
    "id": "69f1de16add238905263d861",
    "name": "Yoga",
    "ageGroup": "Adults",
    "strengthLevel": 1,
    "descriptionPoints": [
      "Flexibility",
      "Focus",
      "Mobility",
      "Balance, coordination and body control"
    ],
    "isActive": true
  }
];

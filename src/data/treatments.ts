// export interface Treatment {
//   id: string;
//   name: string;
//   category: string;
  
//   duration: number;
//   price: number;
//   description: string;
// }

// export interface Practitioner {
//   id: string;
//   name: string;
//   title: string;
//   initials: string;
// }

// export const treatments: Treatment[] = [
//   {
//     id: "deep-tissue",
//     name: "Deep Tissue Massage",
//     category: "Massage",
//     duration: 60,
//     price: 125,
//     description: "Targeted pressure to release chronic muscle tension and restore mobility.",
//   },
//   {
//     id: "clinical-facial",
//     name: "Clinical Facial",
//     category: "Skin",
//     duration: 75,
//     price: 180,
//     description: "Medical-grade skincare treatment with LED therapy and enzyme peel.",
//   },
//   {
//     id: "acupuncture",
//     name: "Acupuncture Session",
//     category: "Traditional",
//     duration: 45,
//     price: 110,
//     description: "Precision needle placement for pain relief and nervous system regulation.",
//   },
//   {
//     id: "sports-recovery",
//     name: "Sports Recovery",
//     category: "Massage",
//     duration: 90,
//     price: 195,
//     description: "Cupping, percussion therapy, and deep tissue work for athletic recovery.",
//   },
//   {
//     id: "lymphatic-drainage",
//     name: "Lymphatic Drainage",
//     category: "Body",
//     duration: 60,
//     price: 140,
//     description: "Gentle manual technique to reduce swelling and support immune function.",
//   },
//   {
//     id: "microneedling",
//     name: "Microneedling",
//     category: "Skin",
//     duration: 60,
//     price: 250,
//     description: "Collagen induction therapy for texture refinement and scar reduction.",
//   },
// ];

export const practitioners: Practitioner[] = [
  { id: "dr-chen", name: "Dr. Chen", title: "Lead Practitioner", initials: "DC" },
  { id: "ms-park", name: "Ms. Park", title: "Senior Therapist", initials: "SP" },
  { id: "mr-nova", name: "Mr. Nova", title: "Sports Specialist", initials: "AN" },
];

export const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM",
  "10:30 AM", "11:00 AM", "11:30 AM",
  "1:00 PM", "1:30 PM", "2:00 PM",
  "3:00 PM", "4:15 PM", "5:00 PM",
  "5:30 PM", "6:00 PM", "6:30 PM",
];

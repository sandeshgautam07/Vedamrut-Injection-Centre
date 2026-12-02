/**
 * Vedamrut Injection Centre - Central Configuration File
 */

const CLINIC_CONFIG = {
  name: "Vedamrut Injection Centre",
  doctorName: "Dr. Rupesh Raut",
  doctorRole: "Ayurvedic Proctologist",
  contact: {
    phoneDisplay: "+91 7738387019",
    phoneRaw: "+917738387019",
    whatsappRaw: "917738387019",
    whatsappDefaultMsg:
      "Hello Vedamrut Injection Centre, I would like to book an appointment with Dr. Rupesh Raut.",
    address:
      "Gokul building, bus stop, behind Harinivas Circle, near Jai Bhagwan Hall, Vishnu Nagar, Naupada, Thane West, Thane, Maharashtra 400602",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gokul+building+behind+Harinivas+Circle+near+Jai+Bhagwan+Hall+Vishnu+Nagar+Naupada+Thane+West+Maharashtra+400602"
  },
  services: [
    {
      id: "piles-treatment",
      title: "Piles Treatment",
      category: "Ayurvedic Injection",
      image: "assets/images/service-piles.svg",
      shortDesc:
        "Targeted Ayurvedic injection and non-surgical care for internal and external piles with minimal discomfort and fast recovery.",
      fullDesc:
        "At Vedamrut Injection Centre, Dr. Rupesh Raut offers specialized Ayurvedic injection therapy and herbal care for bleeding and non-bleeding piles (hemorrhoids), focused on lasting relief without major surgery.",
      highlights: [
        "Targeted Ayurvedic injection care for piles",
        "Minimal pain and quick return to daily routine",
        "No prolonged hospital admission required",
        "Personalized diet & digestive guidance"
      ]
    },
    {
      id: "fissure-treatment",
      title: "Fissure Treatment",
      category: "Soothing Healing",
      image: "assets/images/service-fissure.svg",
      shortDesc:
        "Gentle Ayurvedic treatment to relieve sharp pain, burning, and bleeding caused by acute or chronic anal fissures.",
      fullDesc:
        "Our fissure care combines soothing Ayurvedic local applications, internal herbal formulations, and bowel-softening lifestyle advice to heal tears naturally and prevent recurrence.",
      highlights: [
        "Fast relief from pain and burning sensation",
        "Promotes natural mucosal healing",
        "Gentle non-invasive Ayurvedic approach",
        "Follow-up care to prevent recurrence"
      ]
    },
    {
      id: "fistula-treatment",
      title: "Fistula Treatment",
      category: "Specialized Care",
      image: "assets/images/service-fistula.svg",
      shortDesc:
        "Dedicated Ayurvedic proctology and Ksharsutra-based care designed to treat fistula tracts safely and effectively.",
      fullDesc:
        "Dr. Rupesh Raut provides thorough proctoscopic evaluation and time-tested Ayurvedic fistula treatment that targets the tract cleanly while preserving sphincter comfort.",
      highlights: [
        "Accurate clinical & proctoscopy assessment",
        "Time-tested Ayurvedic Ksharsutra care",
        "Low recurrence rate with careful follow-ups",
        "Confidential one-on-one consultations"
      ]
    }
  ],
  doctor: {
    id: "dr-rupesh-raut",
    name: "Dr. Rupesh Raut",
    role: "Ayurvedic Proctologist",
    clinic: "Vedamrut Injection Centre",
    image: "assets/images/doctor-rupesh-raut.jpg",
    bio: "Dr. Rupesh Raut is a dedicated Ayurvedic Proctologist at Vedamrut Injection Centre, Naupada, Thane West. He specializes in treating Piles, Fissure, and Fistula using safe, patient-friendly Ayurvedic injection and proctology methods.",
    specialties: [
      "Piles Treatment (Ayurvedic Injection)",
      "Fissure Treatment & Pain Relief",
      "Fistula Treatment & Proctology Care"
    ]
  }
};

if (typeof window !== "undefined") {
  window.CLINIC_CONFIG = CLINIC_CONFIG;
}

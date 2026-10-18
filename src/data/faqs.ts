// Homepage FAQs (answers from the live site's accordion), grouped by topic.
import type { Faq, FaqGroup } from "./types";

const certification: Faq[] = [
  {
    q: "What is Yoga Teacher Training in Bali?",
    a: "A Yoga Alliance certified training that qualifies you to teach in studios worldwide. RYT 200 is the minimum to teach; RYT 500 is the highest level.",
  },
  {
    q: "Will I be certified to teach yoga after the training?",
    a: "Yes. After your 200, 300 or 500 hour course you are a certified instructor, registered with Yoga Alliance worldwide.",
  },
  {
    q: "What is the highest degree in yoga?",
    a: "Yoga Alliance, USA offers the RYT-500, one of the highest yoga certifications.",
  },
  {
    q: "What is the difference between YTT and RYT?",
    a: "YTT is the training program, such as 200 or 500 hours. After YTT, you register with Yoga Alliance to become an RYT (Registered Yoga Teacher).",
  },
  {
    q: "Does it matter where I get certified?",
    a: "Yes. Train at a Yoga Alliance registered school (RYS) for quality and credibility.",
  },
  {
    q: "Are your programs Yoga Alliance certified?",
    a: "Yes. Bali Yoga Ashram offers Yoga Alliance certified programs that meet international standards, so you can teach globally.",
  },
  {
    q: "Do I need Yoga Alliance certification to teach worldwide?",
    a: "It is not legally required, but it is highly recommended. It is widely recognised and builds international credibility.",
  },
  {
    q: "Can I get RYT-500 certification in Bali?",
    a: "Yes. Complete both the 200 hour and 300 hour Yoga Alliance courses to earn RYT-500.",
  },
  {
    q: "Can I teach yoga after the training?",
    a: "Yes. Certified graduates can teach globally in studios, at retreats or online.",
  },
  {
    q: "How much do yoga teachers earn after training?",
    a: "It varies by location and experience. Many teachers combine classes, retreats and online sessions.",
  },
];

const courses: Faq[] = [
  {
    q: "How long are the courses?",
    a: "100 hour: 11 days. 200 hour: 21 days. 300 hour: 25 days. 500 hour: 46 days.",
  },
  {
    q: "How long is the 200 hour course?",
    a: "A 200 hour training typically takes 3 to 4 weeks. It balances asana, philosophy, anatomy and teaching methodology.",
  },
  {
    q: "What yoga styles are taught?",
    a: "A multi-style curriculum focused on Ashtanga Vinyasa and Vinyasa Flow.",
  },
  {
    q: "What is the difference between 200 and 300 hour training?",
    a: "200 hours builds a strong foundation. 300 hours focuses on advanced practice and deeper teaching skills.",
  },
  {
    q: "Is there training for beginners?",
    a: "Yes. Beginners can start with the 200 hour course, with guided and supportive instruction.",
  },
  {
    q: "What are the prerequisites?",
    a: "Most 200 hour programs welcome beginners. Advanced courses usually require prior training.",
  },
  {
    q: "What do the advanced 300 and 500 hour courses cover?",
    a: "Deeper knowledge, advanced asana, philosophy and teaching refinement.",
  },
  {
    q: "Do you include Ayurveda or breathwork?",
    a: "Yes. Bali Yoga Ashram includes breathwork and yogic lifestyle practices.",
  },
  {
    q: "When are the course dates?",
    a: "Courses run throughout the year. Updated dates are shared well in advance.",
  },
  {
    q: "What is the best yoga teacher training in Bali?",
    a: "Look for authentic teaching, experienced teachers and a peaceful setting. Bali Yoga Ashram is known for holistic, supportive yoga education.",
  },
  {
    q: "How do I choose the right school?",
    a: "Check certification, teacher experience, curriculum depth and student reviews.",
  },
  {
    q: "What are the red flags when choosing a program?",
    a: "Unclear certification, rushed schedules and a lack of experienced teachers.",
  },
  {
    q: "What do reviews say?",
    a: "Reviews highlight quality teaching, spiritual growth and natural surroundings. Bali Yoga Ashram is praised for its authentic approach.",
  },
  {
    q: "Is yoga teacher training in Bali worth it?",
    a: "Yes. It offers personal transformation and professional skills in a peaceful, spiritual setting.",
  },
];

const fees: Faq[] = [
  {
    q: "What does yoga teacher training cost?",
    a: "It depends on course length and room type. Our pricing is transparent and includes training, meals and stay.",
  },
  {
    q: "Is yoga teacher training in Bali affordable?",
    a: "Yes. It is affordable compared to Western countries, without compromising on quality.",
  },
  {
    q: "How much should I budget for living in Bali?",
    a: "Living costs are affordable. Most students budget for personal expenses, local travel and outings.",
  },
];

const travel: Faq[] = [
  {
    q: "Where is the school located?",
    a: "In Ubud, in the heart of Bali, surrounded by beautiful views and close to central locations.",
  },
  {
    q: "When is the best time to train in Bali?",
    a: "April to October, when the weather is pleasant and warm.",
  },
  {
    q: "What visa do I need?",
    a: "A tourist visa is required to attend a yoga course in Bali.",
  },
  {
    q: "Can I extend my visa to stay longer?",
    a: "Yes. Visas can be extended through local immigration offices or visa agents.",
  },
  {
    q: "Is Bali safe for solo travellers?",
    a: "Yes, Bali is considered safe for solo travellers, including women. The ashram offers a secure, supportive environment.",
  },
  {
    q: "Can I travel around Bali after the training?",
    a: "Yes. Many students explore Bali and its culture after the course.",
  },
];

const stay: Faq[] = [
  {
    q: "What is the accommodation like?",
    a: "Shared or private deluxe rooms and private villas, with modern amenities and attached bathrooms.",
  },
  {
    q: "What is the food like?",
    a: "A yogic Ayurvedic diet with nutritious vegan and gluten-free meals served daily.",
  },
];

export const faqGroups: FaqGroup[] = [
  { topic: "Certification", items: certification },
  { topic: "Course & Schedule", items: courses },
  { topic: "Fees & Booking", items: fees },
  { topic: "Travel & Visa", items: travel },
  { topic: "Stay & Food", items: stay },
];

const pick = (q: string): Faq => {
  const f = faqGroups.flatMap((g) => g.items).find((i) => i.q === q);
  if (!f) throw new Error(`Missing FAQ: ${q}`);
  return f;
};

export const topFaqs: Faq[] = [
  pick("Will I be certified to teach yoga after the training?"),
  pick("How long are the courses?"),
  pick("Is there training for beginners?"),
  pick("What yoga styles are taught?"),
  pick("Where is the school located?"),
  pick("What is the accommodation like?"),
  pick("What visa do I need?"),
  pick("When is the best time to train in Bali?"),
];

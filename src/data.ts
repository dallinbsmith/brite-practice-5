export type Subsection = {
  id: string;
  title: string;
  content: string;
};

export type Section = {
  id: string;
  title: string;
  content: string;
  subsections?: Subsection[];
};

export const benefitsGuide: Section[] = [
  {
    id: "medical",
    title: "Medical Insurance",
    content: "Our medical insurance plans provide comprehensive coverage for you and your family. We offer three plan options to fit your healthcare needs and budget.",
    subsections: [
      {
        id: "medical-hmo",
        title: "HMO Plan",
        content: "The HMO plan offers lower premiums with a focused network of providers. You'll need to select a primary care physician and get referrals for specialists.",
      },
      {
        id: "medical-ppo",
        title: "PPO Plan",
        content: "The PPO plan provides more flexibility in choosing providers. You can see specialists without referrals and have out-of-network coverage.",
      },
      {
        id: "medical-hdhp",
        title: "HDHP with HSA",
        content: "The High Deductible Health Plan comes with a Health Savings Account. Lower premiums with tax-advantaged savings for medical expenses.",
      },
    ],
  },
  {
    id: "dental",
    title: "Dental Coverage",
    content: "Dental coverage includes preventive care, basic procedures, and major services. Preventive care like cleanings and exams are covered at 100%.",
    subsections: [
      {
        id: "dental-preventive",
        title: "Preventive Care",
        content: "Two cleanings per year, annual exams, and X-rays are fully covered with no deductible.",
      },
      {
        id: "dental-major",
        title: "Major Services",
        content: "Crowns, bridges, and dentures are covered at 50% after deductible.",
      },
    ],
  },
  {
    id: "vision",
    title: "Vision Benefits",
    content: "Vision benefits cover annual eye exams, lenses, frames, and contact lenses. Use our network providers for maximum savings.",
  },
  {
    id: "retirement",
    title: "401(k) Retirement Plan",
    content: "Our 401(k) plan helps you save for retirement with pre-tax contributions. The company matches 100% of the first 3% and 50% of the next 2%.",
    subsections: [
      {
        id: "retirement-matching",
        title: "Company Match",
        content: "Full match vests immediately. Contribute at least 5% to get the maximum 4% company match.",
      },
      {
        id: "retirement-investments",
        title: "Investment Options",
        content: "Choose from target-date funds, index funds, and actively managed funds. Low-cost options available.",
      },
    ],
  },
  {
    id: "pto",
    title: "Paid Time Off",
    content: "Full-time employees receive competitive PTO that increases with tenure. PTO can be used for vacation, sick days, or personal time.",
  },
];

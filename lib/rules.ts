export type RuleCategory = "HOURS" | "MILES" | "GENERAL" | "WEEKLY";

export interface Rule {
  number: number;
  title: string;
  category: RuleCategory;
  body: string;
  keyPoints: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const categoryStyles: Record<
  RuleCategory,
  { border: string; text: string; bg: string }
> = {
  HOURS: {
    border: "border-accent/50",
    text: "text-accent",
    bg: "bg-accent-soft",
  },
  MILES: {
    border: "border-amber-500/50",
    text: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  GENERAL: {
    border: "border-emerald-500/50",
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  WEEKLY: {
    border: "border-sky-500/50",
    text: "text-sky-400",
    bg: "bg-sky-500/10",
  },
};

export const rules: Rule[] = [
  {
    number: 1,
    title: "10 Hours Off Duty",
    category: "HOURS",
    body: "The moment that hotel room key is in your hand, your clock starts. That's your ten hours. It doesn't end until lobby call.\n\nDon't let anyone pull you back onto that bus during your off time — not to sweep it out, not to pop the hood, not for a quick look at the engine. The second you do any work, you're on duty. Log it as on duty (not driving) in your ELD and make sure it's documented. Your rest is non-negotiable.",
    keyPoints: [
      "Off duty starts when the hotel room key is in your hand",
      "Off duty ends at lobby call",
      "Any cleaning or repair work during this window = on-duty time",
      "Log it in your ELD — no exceptions",
    ],
  },
  {
    number: 2,
    title: "10 Hours On Duty",
    category: "HOURS",
    body: "Lobby call is when your day starts. From that moment until you've got a room key in your hand at the next hotel, you're on the clock. Everything counts — driving, waiting, loading, dealing with bus issues.\n\nDOT sets minimums. Entertainment coach operations hold a higher standard. Ten hours on duty total. That's the ceiling.",
    keyPoints: [
      "On-duty clock starts at lobby call",
      "Ends when you receive your hotel room key",
      "Includes all driving time and any other on-duty work",
      "This is above the DOT floor — and that's intentional",
    ],
  },
  {
    number: 3,
    title: "Miles Overdrive",
    category: "MILES",
    body: "Three thresholds. Know them.\n\n450 miles is where the first overdrive kicks in. At that mark, a driver has put in a serious day of driving — and still needs time to handle anything that comes up on the bus before getting real rest. It's not just about distance, it's about the fact that more miles usually means more time on the road dealing with whatever the road throws at you.\n\n600 miles is the second threshold.\n\n700 miles is the max — and that's usually only in play when you're out west where speed limits are higher and you can cover ground faster.\n\nPush past these numbers without an overdrive and you're not just burning your driver out — you're compromising the whole operation.",
    keyPoints: [
      "First overdrive at 450 miles",
      "Second at 600 miles",
      "Maximum at 700 miles (typically out west where speed limits allow it)",
      "These thresholds account for driving time plus anything else that comes up",
    ],
  },
  {
    number: 4,
    title: "Co-Driver Rules",
    category: "GENERAL",
    body: "Having a co-driver doesn't make the overdrive go away. It means the miles get shared — not erased.\n\nSay you've got a 700-mile run. The primary driver goes 600. The co-driver picks up the last 100. The overdrive still applies to that day because the run itself is a 700-mile run.\n\nCo-drivers also come into play when the primary is up against their 70-hour clock. If a driver is close to maxing out their weekly hours, a co-driver steps in to keep the bus moving legally and safely. Either way, the work has to be covered correctly — no shortcuts.",
    keyPoints: [
      "An overdrive applies to the run, not just who's driving",
      "Co-driver covers miles the primary driver can't complete",
      "Can take over after primary hits an overdrive threshold",
      "Can also take over when primary is near the 70-hour limit",
    ],
  },
  {
    number: 5,
    title: "70-Hour Work Week",
    category: "WEEKLY",
    body: "You can only work 70 hours in any 8-day stretch. That's it. Once you're close to that number, you need to let your company know — not when you hit it, when you're getting close. They need time to arrange a co-driver if the schedule demands more movement.\n\nRunning a driver into their 70-hour wall with no plan in place is a company failure. Don't let it become your problem alone. Communicate early. Document everything.",
    keyPoints: [
      "70-hour maximum across any 8-day period",
      "Give the company notice before you hit the limit",
      "Company is responsible for arranging coverage",
      "This is both a safety and quality standard",
    ],
  },
  {
    number: 6,
    title: "24-Hour Period",
    category: "MILES",
    body: "Your miles are counted over a rolling 24-hour window — midnight to midnight on your log grid. Doesn't matter if the driving happened in one shot or two separate legs. It all adds up.\n\nThis rule exists to close one specific loophole: the split-trip trick. Here's how that play goes — you're in Nashville, next show is in Dallas (660 miles). Tour manager doesn't want to pay the overdrive. So they stop you six hours short in Little Rock, tell you to get your 10 hours, then finish the drive to Dallas.\n\nProblem is, after driving 300+ miles and being up for hours, you're not actually getting quality rest in that short window. And when those miles are totaled across your 24-hour log? It's an overdrive. Full stop.\n\nTotal your miles. If they exceed 449 within the same 24-hour log grid, that day is an overdrive — regardless of how many stops were made.",
    keyPoints: [
      "Miles are totaled across the full 24-hour log period",
      "A 10-hour reset does NOT reset your mile count for that log day",
      "This prevents tour managers from splitting runs to avoid paying overdrives",
      "If total miles exceed 449 on the same log page, it's an overdrive",
    ],
  },
  {
    number: 7,
    title: "Timed Overdrive",
    category: "HOURS",
    body: "Once you hit 10 hours on duty, any additional hour beyond that triggers a timed overdrive.\n\nKeep this in mind when you're planning your week: drivers typically work seven days. If you're blowing past 10 hours every day, you'll eat through your 70-hour clock in no time. To stay healthy across the full week, your average should land at or under 8 hours and 45 minutes per day. That's not a soft suggestion — go over 10 hours regularly and you'll find yourself maxed out mid-week with no room left.",
    keyPoints: [
      "Timed overdrive begins after 10 hours on duty",
      "Each additional hour past that point is billable",
      "To protect your weekly clock, aim to average ≤8h 45m per day",
      "Consistently going past 10 hours = hitting the 70-hour wall early",
    ],
  },
];

export const faqItems: FAQItem[] = [
  {
    question:
      "Can you still get a timed overdrive after you've already hit a mileage overdrive?",
    answer:
      "Yes. Hitting 450 miles doesn't automatically put you on duty for 15 hours. Once you've crossed the 450-mile mark, the timed overdrive kicks in when you reach your 12th hour on duty. The two can stack.",
  },
  {
    question: "Can you get an overdrive when you have a co-driver?",
    answer:
      "Yes. A co-driver doesn't cancel the overdrive — they help cover the miles the primary can't complete. On a 700-mile run, if the primary drives 600 and the co picks up the last 100, the run is still a 700-mile overdrive day. The threshold is based on the total run, not any one driver's portion.",
  },
  {
    question: "Can you get an overdrive on a deadhead?",
    answer:
      "Yes. If you're deadheading more than 450 miles in a day to reach your next location, that's an overdrive. Try to arrive at your destination with at least 10 hours to spare before your scheduled start. You want a fresh clock when the work begins.",
  },
  {
    question: "Can you get an overdrive for wait time?",
    answer:
      "Depends on your company's policy. But if you're sitting around for three hours before a 400-mile drive, that extended wait should be part of the conversation. Extended holds before a long run are worth flagging — especially if it affects your ability to get proper rest after.",
  },
];

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Card } from "../common/UI";

const faqs = [
  {
    question: "Is PrepFriend free to use?",
    answer:
      "Yes. PrepFriend provides free AI-powered conversation practice. Additional premium features may be added in the future.",
  },
  {
    question: "Can I prepare for job interviews?",
    answer:
      "Absolutely. The AI Interviewer mode helps you practice HR and technical interviews with realistic questions and feedback.",
  },
  {
    question: "Does PrepFriend provide feedback?",
    answer:
      "Yes. PrepFriend analyzes your responses and provides suggestions to improve communication, grammar, vocabulary, and confidence.",
  },
  {
    question: "Can I use PrepFriend on mobile devices?",
    answer:
      "Yes. PrepFriend is fully responsive and works smoothly on desktops, tablets, and smartphones.",
  },
  {
    question: "Does PrepFriend track my progress?",
    answer:
      "Yes. You can view session history, performance reports, activity tracking, streaks, and learning trends.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="text-center">
        <span className="pf-section-kicker">FAQ</span>

        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
          Frequently Asked Questions
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          Everything you need to know about practicing with PrepFriend.
        </p>
      </div>

      <div className="mt-12 space-y-3.5 sm:mt-14">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <Card
              key={faq.question}
              className={`overflow-hidden p-0 transition-colors ${
                isOpen
                  ? "border-sky-300/90 dark:border-sky-800/80"
                  : "hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  {faq.question}
                </span>

                <ChevronDown
                  size={19}
                  className={`shrink-0 text-primary transition-transform duration-300 dark:text-sky-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div className="pf-faq-content" data-open={isOpen ? "true" : "false"}>
                <div className="pf-faq-inner">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
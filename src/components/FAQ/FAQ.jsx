import FAQItem from "./FAQItem";
import faqs from "./faqdata";

export default function FAQ() {
  return (
    <section className="bg-white py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span
            className="
              rounded-full
              bg-blue-100
              px-5
              py-2
              text-sm
              font-semibold
              text-blue-600
            "
          >
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-gray-900">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-xl leading-8 text-gray-600">
            Find answers to the most common questions about our courses,
            demo classes, enrollment process and student support.
          </p>

        </div>

        <div className="mx-auto mt-16 max-w-4xl space-y-6">

          {faqs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
            />
          ))}

        </div>

      </div>

    </section>
  );
}
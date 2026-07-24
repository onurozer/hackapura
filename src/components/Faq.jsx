import { faq } from "@/data";
import Terminal from "@/components/Terminal";

const Faq = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.join(" "),
      },
    })),
  };

  return (
    <section className="my-12 w-full">
      <Terminal title="FAQ">
        <div className="flex flex-col gap-8 font-sourceCodePro leading-relaxed">
          {faq.map((item) => (
            <div key={item.question}>
              <h3 className="mb-2 text-lg font-bold text-red-500">
                <span className="text-gray-600">##</span> {item.question}
              </h3>
              {item.answer.map((text) => (
                <p key={text} className="text-stone-400">
                  {text}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Terminal>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
};

export default Faq;

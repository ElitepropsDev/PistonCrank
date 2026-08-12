import React, { useState } from 'react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What is this program all about?",
      a: "We train people in strategic, high-demand technical trades across the automotive and HVAC (cooling) sectors. The program is fully optimized to be much faster and more efficient than traditional training models by combining structured online preparation with real workshop practice."
    },
    {
      q: "Do I need an engineering or science background?",
      a: "No. Your educational background does not matter at all. The online modules cover all the foundational knowledge from scratch."
    },
    {
      q: "Do I need a laptop for the online modules?",
      a: "No. All online modules are fully optimized for mobile devices, so you can easily complete the entire classroom phase directly on your smartphone."
    },
    {
      q: "How long does the training take?",
      a: "It depends on the specific trade track, ranging anywhere from 1 month to 6 months."
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative bg-slate-950 text-white py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-3xl mx-auto space-y-8 relative z-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold tracking-widest text-purple-400 uppercase bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
            FAQ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-white/10 bg-slate-900/40 rounded-2xl overflow-hidden backdrop-blur-sm"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full p-5 text-left font-semibold text-sm sm:text-base flex justify-between items-center gap-4 hover:text-purple-400 transition-colors"
              >
                <span>{faq.q}</span>
                <span className="text-xl font-bold text-slate-400">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
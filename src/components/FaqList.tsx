import type { ServiceFaq } from '../data/services';

interface FaqListProps {
  faqs: readonly ServiceFaq[];
}

export function FaqList({ faqs }: FaqListProps) {
  return (
    <div className="faq-list">
      {faqs.map((faq) => (
        <details key={faq.question} className="faq-item">
          <summary className="faq-summary">
            <span>{faq.question}</span>
            <span className="faq-indicator" aria-hidden="true">
              +
            </span>
          </summary>
          <div className="faq-answer">
            <p>{faq.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

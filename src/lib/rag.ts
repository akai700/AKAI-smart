import faqs from '@/data/knowledgeBase.json';

// Simulated embedding retrieval logic (in a real system we'd use vectorDB / faiss / chroma)
export function retrieveContext(query: string) {
  const queryWords = query.toLowerCase().split(/\W+/);
  
  // Basic scoring mechanism to grab top relevant FAQs
  const scoredFaqs = faqs.map(faq => {
    let score = 0;
    const faqText = `${faq.topic} ${faq.question} ${faq.answer}`.toLowerCase();
    
    queryWords.forEach(word => {
      if (word.length > 2 && faqText.includes(word)) {
        score += 1;
      }
    });

    return { ...faq, score };
  });

  // Sort by score
  scoredFaqs.sort((a, b) => b.score - a.score);
  
  // Return top 2 contexts if they have a non-zero score
  const topContexts = scoredFaqs.filter(faq => faq.score > 0).slice(0, 2);
  
  if (topContexts.length > 0) {
    return topContexts.map(c => `[Knowledge: ${c.question}] -> Context: ${c.answer}`).join('\n');
  }

  return "No direct knowledge base references found. Proceed based on general knowledge and instructions.";
}

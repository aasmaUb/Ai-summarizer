document.getElementById("summarizeBtn").addEventListener("click", () => {
  const text = document.getElementById("textInput").value.trim();
  const summaryEl = document.getElementById("summary");

  if (!text) {
    summaryEl.innerText = "⚠️ Please enter some text first.";
    return;
  }

  // Step 1: Clean text and split into sentences
  const sentences = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .filter(s => s.trim().length > 0);

  if (sentences.length <= 2) {
    summaryEl.innerText = `✨ ${text}`;
    return;
  }

  // Step 2: Calculate word frequency (ignoring common words)
  const commonWords = ["the","is","and","a","to","of","in","we","for","on","at","as","be","by","this","that","it","was","are","or","but"];
  const wordFreq = {};
  const words = text
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .split(/\s+/);

  words.forEach(w => {
    if (!commonWords.includes(w) && w.length > 2) {
      wordFreq[w] = (wordFreq[w] || 0) + 1;
    }
  });

  // Step 3: Score each sentence
  const sentenceScores = sentences.map(sentence => {
    const sWords = sentence.toLowerCase().split(/\s+/);
    let score = 0;
    sWords.forEach(w => {
      if (wordFreq[w]) score += wordFreq[w];
    });
    return { sentence, score };
  });

  // Step 4: Sort by score but keep order balance (start/middle/end)
  const topCount = Math.max(3, Math.floor(sentences.length * 0.3)); // take ~30% of story
  const topSentences = sentenceScores
    .sort((a, b) => b.score - a.score)
    .slice(0, topCount)
    .sort((a, b) => sentences.indexOf(a.sentence) - sentences.indexOf(b.sentence)) // maintain story flow
    .map(s => s.sentence.trim());

  // Step 5: Merge and clean up repeated or redundant phrases
  let summary = topSentences.join(" ");
  summary = summary.replace(/\b(\w+)( \1\b)+/gi, "$1"); // remove repeated words

  // Step 6: If summary too short, expand a bit
  if (summary.split(" ").length < 40 && sentences.length > 3) {
    summary += " " + sentences[sentences.length - 1];
  }

  summaryEl.innerText = `✨ ${summary}`;
});

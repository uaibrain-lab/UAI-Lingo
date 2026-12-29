// Leituras do inglês A1 e A2: a dica mostra o trecho do texto que responde à pergunta,
// como no francês, em vez de um conselho genérico ("Releia o trecho…").
export const ENGLISH_READ_EVIDENCE = {
  "u13-reading1": "David returned home on Sunday evening",
  "u13-context-read": "The following morning, Eva returned home",
  "regularpast-lect1": "After lunch, I visited my uncle.",
  "regularpast-lect2": "In the evening, I walked home",
  "u14-reading1": "the bus did not arrive on time",
  "u14-context-read": "decided to send the final report on Wednesday",
  "didnot-lect1": "Her alarm did not ring, so she did not have breakfast.",
  "didnot-lect2": "Luckily, her boss did not get angry.",
  "u15-reading1": "it is larger and closer to the university",
  "u15-context-read": "because she values arriving on time",
  "superlatives-lect1": "Green School is the oldest",
  "superlatives-lect2": "many parents say it is the best for young children",
  "u16-reading1": "She still needs to buy a train ticket from the airport to the city centre.",
  "u16-context-read": "he has not finished the slides yet",
  "u17-reading1": "He has not decided whether to accept the offer yet.",
  "u17-context-read": "she has not found volunteers for the final event yet",
  "justalready-lect1": "I haven’t had a shower yet",
  "justalready-lect2": "Have you watered my plants yet?",
  "u18-reading1": "The group decides to send a letter to the city council",
  "u18-context-read": "The committee decides to collect evidence before asking the city to make changes",
  "u23-new-q5": "because he had an exam on Monday",
  "applied-practice-u23-read-1": "because he had to catch the last bus at six",
  "applied-practice-u23-read-2": "On Monday, his friend asked why he returned early",
  "u24-new-q5": "Then he took the underground",
  "applied-practice-u24-read-1": "the main entrance was closed for repairs",
  "applied-practice-u24-read-2": "they returned home before the rain started",
  "u25-new-q5": "because the road is usually busy",
  "mastery-practice-u25-read-1": "He is going to visit his grandparents on Saturday",
  "mastery-practice-u25-read-2": "decides, “I will take an umbrella.”",
  "u26-new-q5": "she has arranged the tutoring session for four",
  "context-practice-u26-read-1": "the tutor emails to confirm the library meeting",
  "context-practice-u26-read-2": "Ken suggests a café nearby if the library is crowded",
  "u27-new-q5": "Members do not have to book in advance on weekdays.",
  "context-practice-u27-read-1": "People must not bring glass bottles into the pool area.",
  "context-practice-u27-read-2": "Visitors do not have to reserve a lane during quiet hours",
  "u28-new-q5": "If there is a delay, she will send a message and meet the family in the afternoon instead.",
  "mastery-practice-u28-read-1": "If it rains, the teachers will use the sports hall.",
  "mastery-practice-u28-read-2": "unless a student has registered a food allergy; those students will receive a different meal",
  "u29-new-q5": "the mountains are cheaper this year",
  "context-practice-u29-read-1": "she enjoyed discussing stories with friends",
  "context-practice-u29-read-2": "Neither student claimed that one activity was best for everyone.",
  "u30-new-q5": "Could you confirm whether it starts at two or three?",
  "lab-practice-u30-read-1": "My train has been cancelled",
  "lab-practice-u30-read-2": "Please tell me which option works for you.",
  "u31-new-q5": "He decides to take the early train to save money.",
  "context-practice-u31-read-1": "They decided to wait rather than pay for a taxi.",
  "context-practice-u31-read-2": "Next weekend they are going to check the route before leaving home.",
  "u1-context-read": "She greets her teacher with “Good morning!”",
  "u2-context-read": "Clara is a nurse.",
  "u3-context-read": "Every weekday, Nina wakes up at seven.",
  "u4-context-read": "Jo checks the menu and pays with a card.",
  "u5-context-read": "The weather forecast says it will be cold and rainy, so he plans to take a jacket and an umbrella.",
  "u6-context-read": "Its English class begins at ten thirty",
  "u7-context-read": "her blue notebook is on the desk",
  "u8-context-read": "He says it does not",
  "u9-context-read": "today he needs to finish the report",
  "u10-context-read": "They agree to meet at the arrivals gate",
  "u11-context-read": "she cannot drive a car yet",
  "u12-reading1": "She is not going to work today.",
  "u12-context-read": "Leo woke up with a sore throat and a high temperature.",
  "u19-new-q5": "she invites three students to study together at the library",
  "applied-practice-u19-read-1": "carrying a yellow folder",
  "applied-practice-u19-read-2": "Then she notices Mr Green next to the library door.",
  "u20-new-q5": "Tom takes the bus to work every morning.",
  "lab-practice-u20-read-1": "A sign says that bus 12 stops near the museum.",
  "lab-practice-u20-read-2": "get off after the bridge and walk for two minutes",
  "u21-new-q5": "offers a time at eleven",
  "applied-practice-u21-read-1": "The receptionist then offers Wednesday at four in the afternoon.",
  "applied-practice-u21-read-2": "to make sure she understood them correctly",
  "u22-new-q5": "because I want to travel and meet new people",
  "mastery-practice-u22-read-1": "use the garden door next to the café",
  "mastery-practice-u22-read-2": "Her painting class starts at two thirty"
};

export function addReadEvidence(units) {
  const left = new Set(Object.keys(ENGLISH_READ_EVIDENCE));
  for (const unit of units) for (const lesson of unit.lessons || []) for (const q of lesson.exercises || []) {
    const evidence = ENGLISH_READ_EVIDENCE[q.id];
    if (q.type !== 'read' || !evidence) continue;
    if (!String(q.passage || '').includes(evidence)) throw new Error(`Trecho não encontrado no texto de ${q.id}`);
    q.tip = `O trecho que mostra isso: “${evidence}”`;
    left.delete(q.id);
  }
  if (left.size) throw new Error(`Leituras sem questão: ${[...left].join(', ')}`);
  return units;
}

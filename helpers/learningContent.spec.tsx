import { getLearningLessons, isCorrectLearningAnswer } from "./learningContent";
describe("TrustLens learning content",()=>{
 it("provides six complete lessons in all supported languages",()=>{
  for(const language of ["English","Tamil","Hindi"] as const){const lessons=getLearningLessons(language);expect(lessons.length).toBe(6);expect(new Set(lessons.map(x=>x.id)).size).toBe(6);for(const lesson of lessons){expect(lesson.title.length).toBeGreaterThan(0);expect(lesson.question.options.length).toBe(3);expect(lesson.question.answer).toBeGreaterThanOrEqual(0);expect(lesson.question.answer).toBeLessThan(lesson.question.options.length);expect(lesson.question.explanation.length).toBeGreaterThan(0);}}
 });
 it("scores only the exact correct integer choice",()=>{const q=getLearningLessons("English")[0].question;expect(isCorrectLearningAnswer(q,q.answer)).toBeTrue();expect(isCorrectLearningAnswer(q,0)).toBeFalse();expect(isCorrectLearningAnswer(q,-1)).toBeFalse();expect(isCorrectLearningAnswer(q,1.5)).toBeFalse();});
});

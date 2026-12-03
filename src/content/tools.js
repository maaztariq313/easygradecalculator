export const TOOLS = {
  final: {
    path: '/final-grade-calculator',
    name: 'Final grade calculator',
    blurb: 'Find the exact score you need on the final exam for an A, B or C.',
    title: 'Final Grade Calculator: What Do I Need on My Final Exam?',
    description: 'Find the exact score you need on your final exam to get an A, B or C. Enter your current grade and the final’s weight. Free, instant, no signup.',
    h1: 'Final grade calculator',
    lede: 'Enter your current grade, how much the final is worth, and the grade you want. You get the score you need on the final, plus a quick table for every letter grade.',
    sections: [
      { h: 'How the final grade calculator works', p: [
        'Your course grade is a weighted average. Everything graded so far makes up your current grade, and the final exam makes up the remaining share. If the final is worth 20% of the course, the earlier work is worth the other 80%.',
        'To use the calculator, enter your current grade, the weight of the final exam (it is usually listed in the syllabus), and your target grade. The calculator solves for the final exam score that lands you exactly on that target.' ] },
      { h: 'The final grade formula', p: [
        'Score needed = (Target grade − Current grade × (1 − Final weight)) ÷ Final weight. Write the weight as a decimal, so 20% becomes 0.20.',
        'Example: you have 84%, the final is worth 30%, and you want 80%. The score needed is (80 − 84 × 0.70) ÷ 0.30 = (80 − 58.8) ÷ 0.30 = 70.7%. You can afford to score a little under what you have been averaging and still reach a B.' ] },
      { h: 'What if the score you need is over 100%?', p: [
        'If the result is above 100%, the target is out of reach with the points still available. Your options are to ask your instructor about extra credit, a curve or a dropped lowest score, or to pick the highest letter you can still reach from the table. A result at or below 0% means you are already safe for that grade.' ] },
      { h: 'Things to check before you rely on the number', p: [
        'Look in your syllabus for letter grade cutoffs, because some schools use 93% for an A while others use 90%. Check whether a strong final replaces your lowest exam, whether categories are dropped, and whether your instructor rounds up. This calculator uses a simple weighted average, so those rules can change the real outcome.' ] },
    ],
    faq: [
      { q: 'What do I need on my final to get a B?', a: 'Set the target to the B cutoff from your syllabus (commonly 80%), enter your current grade and the final exam’s weight, and read the result.' },
      { q: 'Can I use this for a midterm or a big project?', a: 'Yes. Enter the weight of any single assignment as the “final exam weight” and your grade before it as the current grade.' },
      { q: 'Can I still pass if I get a zero on the final?', a: 'Multiply your current grade by (1 − final weight). If that number is at or above the passing mark, you pass. For example, 90% with a 20% final leaves 72% even after a zero.' },
      { q: 'What if my final is worth 100% of the grade?', a: 'Then the score you need equals your target grade, because nothing else counts.' },
      { q: 'Is the result exact?', a: 'It is exact for a simple weighted average. Curves, drops and rounding rules set by your instructor can change it.' },
    ],
  },
  weighted: {
    path: '/weighted-grade-calculator',
    name: 'Weighted grade calculator',
    blurb: 'Combine homework, exams and projects using your syllabus percentages.',
    title: 'Weighted Grade Calculator: Calculate Your Class Grade by Category',
    description: 'Calculate your weighted grade from homework, quizzes, exams and projects. Enter each category’s grade and weight to see your overall percentage.',
    h1: 'Weighted grade calculator',
    lede: 'Add each grading category from your syllabus with its grade and weight. The calculator shows your overall percentage and letter grade.',
    sections: [
      { h: 'What is a weighted grade?', p: [
        'In a weighted grading system, categories such as homework, quizzes, exams and projects count for different percentages of your final grade. A project worth 35% moves your grade far more than homework worth 10%, even if the homework has more individual assignments.' ] },
      { h: 'Weighted average formula', p: [
        'Weighted grade = (Grade₁ × Weight₁ + Grade₂ × Weight₂ + …) ÷ Total weight.',
        'Example: Homework 90% (weight 20), Quizzes 85% (20), Midterm 78% (25), Project 92% (35). That is 18 + 17 + 19.5 + 32.2 = 86.7 points out of 100, so the weighted grade is 86.7%, a B.' ] },
      { h: 'What if your weights don’t add up to 100%?', p: [
        'Early in the term some categories have no grades yet. The calculator divides by the total weight you enter, so you see your grade so far. When the weights are below 100%, the rest of the course is still ungraded. Use the final grade calculator to see what you need on that remaining part.' ] },
      { h: 'Weighted grade vs. points-based grading', p: [
        'Some courses simply add up points earned and divide by points possible. That is not a weighted average, so the results can differ. If your syllabus lists percentages for each category, use the weighted method here.' ] },
    ],
    faq: [
      { q: 'How do I calculate a weighted grade?', a: 'Multiply each category’s grade by its weight, add the results, and divide by the total weight. The calculator does this as you type.' },
      { q: 'Do the weights have to add up to 100?', a: 'No. If they add up to less than 100, the result is your grade so far in the graded categories.' },
      { q: 'Is a weighted grade the same as a weighted GPA?', a: 'No. A weighted grade is a percentage for one class. A weighted GPA gives extra grade points for courses like AP or honors.' },
      { q: 'How do I find out what I need on the final?', a: 'Use the final grade calculator with your current weighted grade and the weight of the final exam.' },
    ],
  },
  gpa: {
    path: '/gpa-calculator',
    name: 'GPA calculator',
    blurb: 'Work out your semester and cumulative GPA from letter grades and credits.',
    title: 'GPA Calculator: Semester & Cumulative GPA on the 4.0 Scale',
    description: 'Calculate your semester and cumulative GPA from letter grades and credit hours on the 4.0 scale. Add your previous GPA to see your new overall GPA.',
    h1: 'GPA calculator',
    lede: 'Enter your courses, credit hours and letter grades. Add your previous GPA and credits if you want a cumulative GPA.',
    sections: [
      { h: 'How GPA is calculated', p: [
        'Each letter grade has grade points: A is 4.0, B is 3.0, C is 2.0, D is 1.0 and F is 0. Multiply the grade points by the course’s credit hours to get quality points. GPA is total quality points divided by total credit hours.',
        'Example: Calculus 4 credits with an A (16 points), English 3 credits with a B+ (9.9), History 3 credits with a B (9), Biology 4 credits with an A− (14.8). The total is 49.7 quality points over 14 credits, so the semester GPA is 3.55.' ] },
      { h: 'Plus and minus grades', p: [
        'This calculator uses the common scale: A− = 3.7, B+ = 3.3, B− = 2.7, C+ = 2.3, C− = 1.7, D+ = 1.3 and D− = 0.7. Some schools give an A+ 4.3 or do not use minus grades, so compare it with your school’s official scale.' ] },
      { h: 'Cumulative GPA formula', p: [
        'Cumulative GPA = (Previous GPA × previous credits + this semester’s quality points) ÷ (previous credits + this semester’s credits). Open the cumulative option in the calculator and enter your numbers from your transcript.' ] },
      { h: 'Weighted vs. unweighted GPA', p: [
        'An unweighted GPA treats every class the same on a 4.0 scale. A weighted GPA adds extra points, often +0.5 for honors and +1.0 for AP or IB, so it can go above 4.0. This calculator is unweighted. If your school uses weighted GPA, add the extra points to each course’s grade value by hand.' ] },
    ],
    faq: [
      { q: 'What is a good GPA in college?', a: 'Many employers and graduate programs look for 3.0 or higher, and competitive programs often expect 3.5 or higher. Requirements vary by program.' },
      { q: 'How do I raise my GPA?', a: 'Credits and grades both matter. Earning higher grades in courses with more credit hours moves GPA the most, and retaking a failed course may replace the old grade depending on school policy.' },
      { q: 'What percentage is a 3.5 GPA?', a: 'There is no universal conversion. A 3.5 sits between a B+ and an A−, which many schools place roughly in the high 80s to low 90s percent.' },
      { q: 'Does this work for high school GPA?', a: 'Yes for unweighted GPA on the 4.0 scale. For weighted GPA, add your school’s honors or AP bonus yourself.' },
    ],
  },
}
export const HOME_FAQ = [
  { q: 'Is EasyGradeCalculator free?', a: 'Yes. All calculators are free and need no account. Your numbers stay in your browser.' },
  { q: 'Which calculator should I use?', a: 'Use the final grade calculator to plan an exam, the weighted grade calculator to see where you stand in a class, and the GPA calculator for a whole semester.' },
  { q: 'Are the results official?', a: 'No. They are estimates based on standard formulas. Your instructor and school set the final rules.' },
]

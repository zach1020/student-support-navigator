// SRS v1.0, Canvas scenario. Public resource relevance checked 2026-11-08.
export const resources = {
 'RES-01': ['IT Assistance Center', 'https://itac.txst.edu/'],
 'RES-02': ['Canvas Frequently Asked Questions', 'https://services.txst.edu/TDClient/39/ITAC/KB/Article/134/Canvas-Frequently-Asked-Questions'],
 'RES-03': ['Student Registration', 'https://onestop.txst.edu/registrar/student-registration.html'],
 'RES-06': ['Academic Advising registration support', 'https://advising.txst.edu/registration.html'],
 'RES-10': ['Texas State Resources', 'https://www.txst.edu/Resources.html'],
 'RES-11': ['Campus Directory (university login required)', 'https://services.txst.edu/TDClient/39/ITAC/Requests/Service/555/Campus-Directory']
};
const question = (title, yes, no, unsure) => ({title, choices: [
 {label:'Yes', target:yes}, {label:'No', target:no}, {label:'Not sure', target:unsure},
 {label:'My issue is not covered', target:'fallback'}
]});
const result = (title, action, refs) => ({title, action, refs});
export const nodes = {
 C1: question('Can you sign in to Canvas?', 'C2', 'R-C1', 'fallback'),
 C2: question('Is the course visible in your course list, including All Courses?', 'C3', 'C4', 'fallback'),
 C3: question('Can you open the course and access the expected material?', 'R-C2', 'R-C3', 'fallback'),
 C4: question('Does your official registration record show that you are enrolled in the course?', 'R-C4', 'R-C5', 'R-C6'),
 'R-C1': result('Get help signing in', 'Use official account-access or password-recovery guidance from ITAC. If you still cannot sign in, contact ITAC for help.', ['RES-01']),
 'R-C2': result('Your course access appears to be working', 'Based on your answers, you can open the course and its material. For remaining content questions, contact your instructor using your syllabus or the Campus Directory.', ['RES-02','RES-11']),
 'R-C3': result('Ask about unavailable course material', 'Contact your instructor about missing material. If a technical error prevents access, contact ITAC. Your syllabus may list instructor contact details.', ['RES-01','RES-11']),
 'R-C4': result('Ask about course availability', 'Contact your instructor to check whether the course is available. If it should already be accessible, contact ITAC. Use your syllabus for contact details if you cannot access the Campus Directory.', ['RES-02','RES-11','RES-01']),
 'R-C5': result('Clarify your enrollment', 'Use Student Registration or academic advising to clarify enrollment and your next step. This tool cannot enroll you or guarantee a place in a course.', ['RES-03','RES-06']),
 'R-C6': result('Check your official enrollment', 'Use Student Registration to find TXST Self-Service and check your schedule, or contact registration assistance for help understanding your enrollment.', ['RES-03']),
 fallback: result('Find general support', 'A specific next step could not be determined. Browse the Texas State Resources directory, or go back and revise your answer.', ['RES-10'])
};

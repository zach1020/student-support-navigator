// SRS v1.0 decision paths; Sprint 2 extension implemented 2026-11-16.
export const resources = {
 'RES-01': ['IT Assistance Center', 'https://itac.txst.edu/'],
 'RES-02': ['Canvas Frequently Asked Questions', 'https://services.txst.edu/TDClient/39/ITAC/KB/Article/134/Canvas-Frequently-Asked-Questions'],
 'RES-03': ['Student Registration', 'https://onestop.txst.edu/registrar/student-registration.html'],
 'RES-06': ['Academic Advising registration support', 'https://advising.txst.edu/registration.html'],
 'RES-04': ['Registration Holds', 'https://onestop.txst.edu/registrar/student-registration/registration-holds.html'],
 'RES-05': ['Waitlist for a Course', 'https://onestop.txst.edu/registrar/student-registration/waitlist.html'],
 'RES-07': ['University Writing Center', 'https://www.writingcenter.txst.edu/'],
 'RES-08': ['Meet with a Success Coach', 'https://www.txst.edu/slac/coaching/appointments.html'],
 'RES-09': ['Student Learning Assistance Center', 'https://www.txst.edu/slac.html'],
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

export const scenarios = {
 canvas: {title:'Canvas access or missing course', start:'C1'},
 registration: {title:'Course registration', start:'G1'},
 academic: {title:'Academic support', start:'A1'}
};
const options = (title, pairs) => ({title, choices: [...pairs.map(([label,target])=>({label,target})), {label:'My issue is not covered',target:'fallback'}]});
Object.assign(nodes, {
 G1: options('What is preventing you from registering?', [['Account hold','G2'],['Class full','R-G1'],['Prerequisite or permission error','R-G2'],['Other or not sure','fallback']]),
 G2: question('Does the hold notice identify an office to contact?', 'R-G3', 'R-G4', 'R-G4'),
 A1: options('What type of academic help do you need?', [['Understanding course material','A2'],['Writing assignment','R-A1'],['Managing workload or study habits','R-A2'],['Other or not sure','fallback']]),
 A2: options('Is your question mainly about assignment instructions or understanding the subject?', [['Assignment instructions','R-A3'],['Understanding the subject','R-A4'],['Both','R-A5'],['Not sure','fallback']]),
 'R-G1': result('Review closed course and waitlist options', 'Review the official waitlist guidance and contact academic advising about alternatives. Waitlist availability varies and does not guarantee a seat.', ['RES-05','RES-06']),
 'R-G2': result('Clarify a prerequisite or permission requirement', 'Contact your academic advisor or the designated department to clarify the requirement. This referral does not guarantee an exception.', ['RES-06','RES-03']),
 'R-G3': result('Contact the office named in your hold notice', 'Follow the instructions in your hold notice and contact the named office. This tool cannot remove a hold or promise an override.', ['RES-04']),
 'R-G4': result('Get help identifying your registration hold', 'Contact registration assistance to identify the hold and the responsible office. This tool cannot remove a hold.', ['RES-04','RES-03']),
 'R-A1': result('Get writing support', 'Review University Writing Center services and appointment options for help with your writing assignment.', ['RES-07']),
 'R-A2': result('Get help with workload and study habits', 'Review academic success coaching options for help planning your work and improving study habits.', ['RES-08']),
 'R-A3': result('Clarify assignment instructions', 'Contact your instructor using your syllabus or attend office hours. The Campus Directory can help locate contact information and requires university login.', ['RES-11']),
 'R-A4': result('Find subject tutoring', 'Review SLAC tutoring and academic support options. Check subject coverage, eligibility and current schedules before attending.', ['RES-09']),
 'R-A5': result('Combine instructor guidance and tutoring', 'Ask your instructor about assignment expectations, and review tutoring options for subject understanding. Use your syllabus for instructor contact details if you cannot access the directory.', ['RES-11','RES-09'])
});

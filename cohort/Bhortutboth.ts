
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Bor Tut Both",
  location: "Kakuma, Kenya",
  goals: [
    "Become a professional full-stack developer",
    "Master TypeScript and JavaScript",
    "Build useful software applications",
    "Contribute to open-source projects"
  ],
  githubUrl: "https://github.com/Bhortutboth"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));


// Community of Practice Rules and Code of Conduct

export const copRules = {
  title: "Community of Practice Rules & Code of Conduct",
  lastUpdated: "2025-01-15",
  sections: [
    {
      title: "1. Purpose and Scope",
      content: `The Impilo Community of Practice (CoP) is dedicated to advancing healthcare technology in Zimbabwe through open collaboration, knowledge sharing, and ethical practices. All members are expected to uphold these principles in all interactions.`
    },
    {
      title: "2. Respect and Inclusivity",
      content: `We are committed to providing a welcoming and inclusive environment for all members, regardless of background, experience level, or perspective. All interactions should be respectful, constructive, and professional.`
    },
    {
      title: "3. Collaborative Contribution",
      content: `Members are encouraged to contribute actively to discussions, share knowledge, and collaborate on projects. Contributions should be constructive, well-intentioned, and aligned with the community's goals of improving healthcare delivery.`
    },
    {
      title: "4. Open Source Principles",
      content: `We embrace open-source values including transparency, meritocracy, and community-driven development. All code, documentation, and resources should be shared openly when appropriate, respecting intellectual property and licensing requirements.`
    },
    {
      title: "5. Professional Standards",
      content: `Members must maintain professional standards in all interactions, including:
- Accurate representation of skills and capabilities
- Timely communication and responsiveness
- Commitment to quality and best practices
- Respect for confidentiality and data privacy`
    },
    {
      title: "6. Data Privacy and Security",
      content: `All members must:
- Respect patient data privacy and comply with applicable regulations
- Follow security best practices when handling sensitive information
- Report security vulnerabilities responsibly
- Maintain confidentiality of community discussions when required`
    },
    {
      title: "7. Conflict Resolution",
      content: `Disagreements should be handled constructively through:
- Direct, respectful communication
- Seeking mediation from community leaders when needed
- Focus on solutions rather than personal attacks
- Commitment to finding common ground`
    },
    {
      title: "8. Compliance and Governance",
      content: `Members must comply with:
- MoHCC policies and guidelines
- Applicable laws and regulations
- Community governance decisions
- Technical standards and best practices`
    },
    {
      title: "9. Violations and Consequences",
      content: `Violations of this code may result in:
- Warning and guidance
- Temporary suspension of access
- Permanent removal from the community
- Reporting to relevant authorities if necessary`
    },
    {
      title: "10. Questions and Support",
      content: `If you have questions about these rules or need clarification, please contact the community administrators through the official channels.`
    }
  ]
};

export const roleLadder = {
  viewer: {
    label: "Viewer",
    description: "Read-only access to community resources and documentation",
    requirements: ["Sign-up completed", "Rules accepted", "Fundo onboarding completed"]
  },
  contributor: {
    label: "Contributor",
    description: "Can contribute to documentation, translations, and participate in discussions",
    requirements: ["Viewer role", "Admin approval", "Active participation demonstrated"]
  },
  maintainer: {
    label: "Maintainer",
    description: "Can manage repositories, review contributions, and coordinate projects",
    requirements: ["Contributor role", "Significant contributions", "Admin approval"]
  }
};


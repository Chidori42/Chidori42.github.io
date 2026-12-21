import type { ProjectCategory, ProjectItem, SkillCategory, SkillItem } from '../data/cvData';

export interface InquiryFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  activeSkill: string | null,
): ProjectItem[] {
  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    const matchesSkill =
      !activeSkill || project.stack.some((skill) => skill.toLowerCase() === activeSkill.toLowerCase());
    return matchesCategory && matchesSkill;
  });
}

export function filterSkills(skills: SkillItem[], category: SkillCategory): SkillItem[] {
  if (category === 'all') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function getProjectsForSkill(projects: ProjectItem[], skillName: string): ProjectItem[] {
  const target = skillName.toLowerCase();
  return projects.filter((project) => project.stack.some((s) => s.toLowerCase() === target));
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(recipientEmail: string, input: InquiryFormInput): string {
  const subject = input.subject.trim() || `Portfolio Inquiry from ${input.name.trim()}`;
  const body = [
    input.message.trim(),
    '',
    '---',
    `From: ${input.name.trim()}`,
    `Reply-To: ${input.email.trim()}`,
  ].join('\n');

  const params = new URLSearchParams({
    subject,
    body,
  });

  // URLSearchParams encodes spaces as '+', which some mail clients render literally.
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}

export function cycleIndex(current: number, delta: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return (current + delta + length) % length;
}

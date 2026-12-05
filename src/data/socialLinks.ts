export type SocialLink = {
  name: string;
  href: string;
  icon: 'github' | 'linkedin' | 'medium';
};

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', href: 'https://github.com/tweiss777', icon: 'github' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/teeweiss/', icon: 'linkedin' },
  {
    name: 'Medium blog',
    href: 'https://medium.com/@tweiss747',
    icon: 'medium',
  },
];

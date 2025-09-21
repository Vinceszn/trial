'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  Laptop,
  Smartphone,
  Bot,
  BarChart,
  GitMerge,
  Shield,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const skillsData = [
  {
    category: 'Frontend Development',
    icon: Laptop,
    skills: [
      'React', 'Vue.js', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js',
      'HTML/CSS', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'Sass',
      'Webpack', 'Redux', 'GraphQL', 'Apollo', 'Jest', 'Cypress',
    ],
  },
  {
    category: 'Mobile Development',
    icon: Smartphone,
    skills: [
      'React Native', 'Flutter', 'Swift', 'Kotlin', 'Java (Android)', 'Objective-C',
      'SwiftUI', 'Jetpack Compose', 'Ionic', 'Xamarin', 'NativeScript', 'MobX',
    ],
  },
  {
    category: 'AI/ML',
    icon: Bot,
    skills: [
      'Python', 'R', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn',
      'TensorFlow', 'PyTorch', 'Keras', 'OpenCV', 'NLP', 'Data Visualization',
    ],
  },
  {
    category: 'Data Science',
    icon: BarChart,
    skills: [
      'Python', 'R', 'SQL', 'Pandas', 'NumPy', 'Data Visualization', 'Jupyter', 'Spark',
    ],
  },
  {
    category: 'DevOps',
    icon: GitMerge,
    skills: [
      'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform',
      'Ansible', 'Jenkins', 'GitHub Actions', 'CircleCI', 'Linux', 'Bash',
      'Nginx', 'Apache', 'Serverless', 'Lambda',
    ],
  },
  {
    category: 'Cybersecurity',
    icon: Shield,
    skills: [
      'Ethical Hacking', 'Penetration Testing', 'Network Security', 'Cryptography', 'SIEM', 'Firewalls',
      'IDS/IPS', 'Vulnerability Assessment', 'SOC', 'Incident Response', 'Risk Assessment', 'Compliance',
      'OWASP', 'CISSP', 'CEH', 'Security Architecture', 'Identity Management',
    ],
  },
];

const categoryFilters = [
  'AI/ML', 'Cybersecurity', 'DevOps', 'Mobile Development', 'Web Development'
];

export default function SkillsSelectionPage() {
  const router = useRouter();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };
  
  const toggleFilter = (category: string) => {
    setActiveFilters(prev => 
      prev.includes(category) 
        ? prev.filter(f => f !== category)
        : [...prev, category]
    );
  }

  const handleNext = () => {
    // In a real app, save this data
    console.log(selectedSkills);
    router.push('/onboarding/availability');
  };
  
  const handleBack = () => {
    router.back();
  }

  const filteredSkillsData = skillsData.map(category => ({
    ...category,
    skills: category.skills.filter(skill => 
      skill.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  })).filter(category => {
    const categoryName = category.category;
    if (categoryName === 'Frontend Development' || categoryName === 'Backend Development') {
        if (activeFilters.includes('Web Development')) return true;
    }
    if (activeFilters.length === 0) return category.skills.length > 0;
    return activeFilters.some(filter => categoryName.includes(filter)) && category.skills.length > 0;
  });

  return (
    <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-6">
            <h1 className="text-4xl font-bold font-headline mb-2">What are your skills?</h1>
            <p className="text-muted-foreground">
              Based on your interests, here are the most relevant skills. Select the ones you&apos;re proficient in.
            </p>
        </div>

        <div className="space-y-4 mb-6">
            <div className="flex flex-wrap items-center justify-center gap-2">
                {categoryFilters.map(filter => (
                    <Button 
                        key={filter} 
                        variant={activeFilters.includes(filter) ? 'secondary' : 'ghost'}
                        onClick={() => toggleFilter(filter)}
                        className={cn(activeFilters.includes(filter) && 'bg-primary/20 text-primary-foreground')}
                    >
                        {filter}
                    </Button>
                ))}
            </div>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search skills..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        <Accordion type="multiple" defaultValue={skillsData.map(s => s.category)} className="w-full space-y-4">
            {filteredSkillsData.map((category) => (
                <AccordionItem value={category.category} key={category.category} className="border rounded-lg bg-card/50 px-4">
                    <AccordionTrigger className="hover:no-underline">
                        <div className="flex items-center gap-3">
                           <category.icon className="h-6 w-6 text-primary" />
                           <span className="font-semibold text-lg">{category.category}</span>
                           <Badge variant="secondary">{category.skills.length} skills</Badge>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {category.skills.map((skill) => (
                                <div key={skill} className="flex items-center space-x-2">
                                    <Checkbox 
                                        id={skill}
                                        checked={selectedSkills.includes(skill)}
                                        onCheckedChange={() => toggleSkill(skill)}
                                    />
                                    <Label htmlFor={skill} className="font-normal cursor-pointer">{skill}</Label>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      
        <div className="flex items-center justify-between mt-8">
            <Button variant="ghost" onClick={handleBack}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
            </Button>
            <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">{selectedSkills.length} skills selected</span>
                <Button onClick={handleNext}>
                    Next Step
                </Button>
            </div>
        </div>
    </div>
  );
}

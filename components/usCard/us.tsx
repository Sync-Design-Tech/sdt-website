'use client';
import React from 'react';
import Image from 'next/image';

import { AnimatePresence, motion } from 'framer-motion';
import { IconBrandLinkedin } from '@tabler/icons-react';
import { CanvasRevealEffect } from './canvasRevealEffect';
import { WebGLErrorBoundary } from '../webgl-error-boundary';

type TeamMember = {
  name: string;
  role: string;
  bio: string;
  // Optional: a photo under /public (e.g. '/team/name.jpg') and a LinkedIn profile URL; nothing shows while empty.
  photo?: string;
  linkedIn?: string;
  reveal: React.ComponentProps<typeof CanvasRevealEffect>;
};

const team: TeamMember[] = [
  {
    name: 'Ruslan Sanakoev',
    role: 'Director',
    bio: 'Ruslan, a Russian-born, Spanish-raised engineer and designer based in the UK, possesses a profound passion for crafting comprehensive systems. His work ensures seamless integration and operation across diverse platforms, all while maintaining a keen eye for detail and aesthetics.',
    linkedIn: 'https://www.linkedin.com/in/ruslan-s-6206661ab/',
    reveal: { animationSpeed: 5.1, containerClassName: 'bg-emerald-900', colors: [[0, 73, 183]] },
  },
  {
    name: 'Cris Naranjo',
    role: 'CTO',
    bio: "Cris is a seasoned technology leader with over 15 years of experience in software development department. Throughout his career delivering innovative solutions to leading companies in London, he spearheads the company's technological vision and strategy, ensuring the delivery of innovative solutions that drive business growth and operational excellence.",
    linkedIn: 'https://www.linkedin.com/in/cristunaranjo/',
    reveal: { animationSpeed: 5.1, containerClassName: 'bg-emerald-900', colors: [[0, 73, 183]] },
  },
  {
    name: 'Alwina Harutyunyan',
    role: 'Front-End Developer',
    bio: 'Alwina is a Front-End Developer and Graphic Artist from Armenia, blending her strong technical skills with a sharp artistic vision. She excels at creating intuitive, visually striking interfaces that not only function seamlessly but also tell a brand’s story through design.',
    linkedIn: 'https://www.linkedin.com/in/alwina-harutyunyan/',
    reveal: { animationSpeed: 3, containerClassName: 'bg-purple-700', colors: [[255, 215, 0]] },
  },
  {
    name: 'Gabriel Villanueva',
    role: 'Software Engineer',
    bio: 'Gabriel is a Software Engineer and QA Tester currently based in Scotland. With a strong eye for detail and a structured approach to problem solving, he ensures that applications meet the highest standards of quality, reliability, and user experience.',
    linkedIn: 'https://www.linkedin.com/in/gabriel-villanueva-b84171342/',
    reveal: { animationSpeed: 2.5, containerClassName: 'bg-blue-800', colors: [[255, 255, 255]] },
  },
  {
    name: 'Jagath Jijo',
    role: 'Software Engineer & SEO specialist',
    bio: 'Jagath is a Computer Science graduate with experience across multiple product-based startups. He has worked as a Front-End Engineer and App Developer, building scalable applications with a focus on performance and usability. In addition, he brings strong expertise in SEO, helping products gain visibility and reach wider audiences.',
    linkedIn: 'https://www.linkedin.com/in/jagath-jijo/',
    reveal: { animationSpeed: 3, containerClassName: 'bg-green-700', colors: [[255, 255, 255]] },
  },
  {
    name: 'Alfonso Villanueva',
    role: 'Full Stack Developer',
    bio: 'A passionate Full Stack Developer with a diverse background, originally from Venezuela and currently residing in the vibrant tech community of Spain. With a strong foundation in both front-end and back-end technologies, I create seamless, user-friendly experiences from concept to implementation.',
    linkedIn: 'https://www.linkedin.com/in/alvillanuevari/',
    reveal: { animationSpeed: 3, containerClassName: 'bg-slate-600', colors: [[249, 207, 9]] },
  },
  {
    name: 'Andres Clerc',
    role: 'Graphic designer',
    bio: 'Andres is an art director and motion designer from Venezuela currently living in Paris. He is experienced working on Branding, Logo Design, Custom Lettering, Packaging and Motion Graphics. With over a decade of experience, Andres has collaborated with awesome folks in the industry such as Studio Chong, Golden Wolf, Anomaly, BBDO and JKR.',
    linkedIn: 'https://www.linkedin.com/in/andr%C3%A9s-clerc/',
    reveal: {
      animationSpeed: 3,
      containerClassName: 'bg-red-600',
      colors: [
        [0, 165, 183],
        [0, 0, 0],
      ],
    },
  },
  {
    name: 'Mateo Jackson',
    role: 'PR / Digital Marketing',
    bio: 'Marketing and Public Relations professional with years of experience fostering positive relationships between organizations and media. Committed to maintaining the reputation of institutions, strengthening consumer loyalty, and establishing credibility with clients.',
    reveal: { animationSpeed: 3, containerClassName: 'bg-yellow-600', colors: [[0, 0, 0]] },
  },
];

export function CanvasRevealEffectDemo() {
  return (
    <>
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-4 bg-white px-0 py-10 dark:bg-neutral-950 lg:flex-row lg:flex-wrap">
        {team.map((member) => (
          <Card
            key={member.name}
            title={member.bio}
            name={member.name}
            linkedIn={member.linkedIn}
            icon={<AceternityIcon name={member.name} title={member.role} photo={member.photo} />}
          >
            <CanvasRevealEffect {...member.reveal} />
          </Card>
        ))}
      </div>
    </>
  );
}

const Card = ({
  title,
  name,
  linkedIn,
  icon,
  children,
}: {
  title: string;
  name: string;
  linkedIn?: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
}) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group/canvas-card relative mx-auto flex h-[20rem] w-full max-w-sm items-center justify-center border border-black/[0.2] p-4 dark:border-white/[0.2]"
    >
      <Icon className="absolute -left-3 -top-3 h-6 w-6 text-black dark:text-white" />
      <Icon className="absolute -bottom-3 -left-3 h-6 w-6 text-black dark:text-white" />
      <Icon className="absolute -right-3 -top-3 h-6 w-6 text-black dark:text-white" />
      <Icon className="absolute -bottom-3 -right-3 h-6 w-6 text-black dark:text-white" />

      <AnimatePresence>
        {hovered && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.2 }} className="absolute inset-0 h-full w-full">
            <WebGLErrorBoundary>{children}</WebGLErrorBoundary>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute mx-auto flex w-full items-center justify-center text-center transition duration-200 group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0">
        {icon}
      </div>
      <div className="relative z-20">
        <h2 className="relative z-10 mt-4 text-sm font-bold text-black opacity-0 transition duration-200 group-hover/canvas-card:-translate-y-2 group-hover/canvas-card:opacity-100 dark:text-white">
          {title}
        </h2>
      </div>
      {linkedIn && (
        <a
          href={linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on LinkedIn (opens in a new tab)`}
          className="absolute bottom-4 right-4 z-30 text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
        >
          <IconBrandLinkedin className="h-6 w-6" aria-hidden="true" />
        </a>
      )}
    </div>
  );
};

interface AceternityIconProps {
  name: string;
  title: string;
  photo?: string;
}

const AceternityIcon: React.FC<AceternityIconProps> = (props) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {props.photo && (
        <Image
          src={props.photo}
          alt=""
          width={96}
          height={96}
          className="mx-auto mb-4 h-24 w-24 rounded-full object-cover"
        />
      )}
      <h2 className="mb-4 text-xl text-black dark:text-white">{props.name}</h2>
      <p className="mb-4 text-xl text-black dark:text-white">{props.title}</p>
    </div>
  );
};

export const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};

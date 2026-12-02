import Image from 'next/image';
import { Button } from './button';

const MAIN10_URL = 'https://main-10.com/';
const LOGO_BASE = 'https://s3websitedata.s3.eu-west-2.amazonaws.com/logos/main10';

// Describe Main10 only as it is built: no prices, trials, customer names, ratings or statistics.
const FEATURES = [
  {
    title: 'Tenancies and rent',
    description:
      'Each let from start to finish: tenants, documents, move-in, move-out and renewals, with every rent and charge tracked so arrears are visible.',
  },
  {
    title: 'Repairs and compliance',
    description:
      'Repairs followed from report to completion, and certificates such as gas safety recorded per building, with reminders before they expire.',
  },
  {
    title: 'Tenant and landlord portal',
    description:
      'Tenants report repairs and follow them online, and landlords see the repairs and enquiries on their properties.',
  },
];

export function Main10() {
  return (
    <section
      id="main10"
      aria-labelledby="main10-heading"
      className="w-full bg-white px-4 py-20 dark:bg-neutral-950 md:px-8"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 md:flex-row md:justify-between">
        <div className="flex max-w-md flex-col items-center text-center md:items-start md:text-left">
          <div className="flex items-center gap-3">
            <Image
              src={`${LOGO_BASE}/Main10+Logo+Icon+Blue.png`}
              alt="Main10 logo"
              width={40}
              height={40}
              className="h-10 w-10 dark:hidden"
            />
            <Image
              src={`${LOGO_BASE}/Main10+Logo+Icon+White.png`}
              alt="Main10 logo"
              width={40}
              height={40}
              className="hidden h-10 w-10 dark:block"
            />
            <p className="text-sm font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Our product
            </p>
          </div>
          <h2
            id="main10-heading"
            className="mt-6 text-balance text-xl font-bold text-black dark:text-white md:text-3xl"
          >
            Main10, built and run by Sync Design Tech
          </h2>
          <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400 md:text-base">
            Main10 is our property-management platform for UK letting and property-management agencies: one system to
            run lettings and management day to day, and our team sets it up with you.
          </p>
          <Button href={MAIN10_URL} variant="dark" className="mt-8 dark:bg-white dark:text-black">
            Visit main-10.com
          </Button>
        </div>
        <ul className="grid w-full max-w-xl grid-cols-1 gap-4">
          {FEATURES.map((feature) => (
            <li
              key={feature.title}
              className="rounded-2xl bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] dark:bg-neutral-900"
            >
              <h3 className="font-sans text-lg font-bold tracking-tight text-neutral-700 dark:text-neutral-100">
                {feature.title}
              </h3>
              <p className="mt-2 font-sans text-sm tracking-tight text-neutral-500 dark:text-neutral-400 md:text-base">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

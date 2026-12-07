import React, { type ReactElement, type ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  to: string;
  icon: ReactNode;
  description: ReactNode;
};

const iconProps = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const featureList: FeatureItem[] = [
  {
    title: 'Data',
    to: '/docs/big-data',
    icon: (
      <svg {...iconProps}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    ),
    description: (
      <>
        The data engineering lifecycle: architecture, ingestion, transformations,
        data modeling, serving, and how to choose the right tools.
      </>
    ),
  },
  {
    title: 'Programming',
    to: '/docs/programming',
    icon: (
      <svg {...iconProps}>
        <polyline points="8 6 2 12 8 18" />
        <polyline points="16 6 22 12 16 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
    description: (
      <>
        Python, Java and Scala, plus the craft behind them: clean code, SOLID and
        friends, design patterns, clean architecture and concurrency.
      </>
    ),
  },
  {
    title: 'Cloud',
    to: '/docs/cloud',
    icon: (
      <svg {...iconProps}>
        <path d="M17.5 19H7a5 5 0 1 1 1.1-9.88A6 6 0 0 1 19.5 11 4 4 0 0 1 17.5 19z" />
      </svg>
    ),
    description: (
      <>
        Cloud concepts and the twelve-factor app, then hands-on notes on AWS,
        Azure and GCP: compute, storage, networking, streaming and security.
      </>
    ),
  },
  {
    title: 'Security',
    to: '/docs/security',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
        <rect x="9" y="11" width="6" height="5" rx="1" />
        <path d="M10 11V9.5a2 2 0 0 1 4 0V11" />
      </svg>
    ),
    description: (
      <>
        Protecting data end to end: identity and access, encryption, secrets
        management, platform hardening, privacy and governance.
      </>
    ),
  },
];

function Feature({ title, to, icon, description }: FeatureItem): ReactElement {
  return (
    <div className={clsx('col col--3', styles.featureCol)}>
      <Link to={to} className={styles.featureCard}>
        <div className={styles.featureIcon}>{icon}</div>
        <Heading as="h3" className={styles.featureTitle}>
          {title}
        </Heading>
        <p className={styles.featureText}>{description}</p>
        <span className={styles.featureMore}>Explore {title} →</span>
      </Link>
    </div>
  );
}

export default function HomepageFeatures(): ReactElement {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {featureList.map((item) => (
            <Feature key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

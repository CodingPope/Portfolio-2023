import { Button } from 'components/Button';
import { DecoderText } from 'components/DecoderText';
import { Divider } from 'components/Divider';
import { Footer } from 'components/Footer';
import { Heading } from 'components/Heading';
import { List, ListItem } from 'components/List';
import { Meta } from 'components/Meta';
import { resumeUrl } from 'components/Navbar/navData';
import { Section } from 'components/Section';
import { Text } from 'components/Text';
import styles from './Experience.module.css';
import { accomplishments, earlierRoles, roles } from './experienceData';

const SectionLabel = ({ id, children }) => (
  <div className={styles.label}>
    <Divider notchWidth="64px" notchHeight="8px" />
    <h2 className={styles.labelText} id={id}>
      {children}
    </h2>
  </div>
);

const RoleMeta = ({ title, dates, location }) => (
  <div className={styles.roleMeta}>
    <Text as="p" size="s" weight="medium">
      {title}
    </Text>
    <Text as="p" size="s" secondary>
      {dates}
    </Text>
    {location && (
      <Text as="p" size="s" secondary>
        {location}
      </Text>
    )}
  </div>
);

export const Experience = () => (
  <article className={styles.experience}>
    <Meta
      title="Experience"
      description="Professional experience of Joe Pope, a senior frontend and full-stack engineer who has built software at Walmart and Wells Fargo."
    />
    <Section className={styles.section}>
      <div className={styles.content}>
        <header className={styles.header}>
          <Heading level={2} as="h1">
            <DecoderText text="Experience" />
          </Heading>
          <Text as="p" size="l" className={styles.intro}>
            I&apos;m a senior frontend and full-stack engineer with 10+ years of
            experience, including 7+ in enterprise. I build accessible React and
            TypeScript products, lead frontend architecture and mentor other engineers.
          </Text>
          <div className={styles.actions}>
            <Button href={resumeUrl}>View my resume</Button>
            <Button secondary href="/contact" icon="send">
              Send me a message
            </Button>
          </div>
        </header>

        <section className={styles.group} aria-labelledby="accomplishments">
          <SectionLabel id="accomplishments">Key accomplishments</SectionLabel>
          <ul className={styles.stats}>
            {accomplishments.map(({ value, label }) => (
              <li className={styles.stat} key={label}>
                <span className={styles.statValue}>{value}</span>
                <Text size="s">{label}</Text>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.group} aria-labelledby="professional-experience">
          <SectionLabel id="professional-experience">
            Professional experience
          </SectionLabel>
          {roles.map(({ company, summary, highlights, stack, ...meta }) => (
            <article className={styles.role} key={company}>
              <div>
                <Heading level={3}>{company}</Heading>
                <RoleMeta {...meta} />
              </div>
              <div>
                <Text as="p" size="l">
                  {summary}
                </Text>
                <List className={styles.highlights}>
                  {highlights.map(item => (
                    <ListItem key={item}>{item}</ListItem>
                  ))}
                </List>
                <ul
                  className={styles.stack}
                  aria-label={`Technologies used at ${company}`}
                >
                  {stack.map(item => (
                    <li className={styles.stackItem} key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className={styles.group} aria-labelledby="earlier-experience">
          <SectionLabel id="earlier-experience">Earlier experience</SectionLabel>
          {earlierRoles.map(({ company, summary, ...meta }) => (
            <article className={styles.role} key={company}>
              <div>
                <Heading level={5} as="h3">
                  {company}
                </Heading>
                <RoleMeta {...meta} />
              </div>
              <Text as="p">{summary}</Text>
            </article>
          ))}
        </section>
      </div>
    </Section>
    <Footer />
  </article>
);

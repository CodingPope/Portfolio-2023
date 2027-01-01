import profileKatakana from 'assets/katakana-profile.svg?url';
import profileImgLarge from 'assets/profile-large.webp';
import profileImgPlaceholder from 'assets/profile-placeholder.jpg';
import profileImg from 'assets/profile.webp';
import { Button } from 'components/Button';
import { DecoderText } from 'components/DecoderText';
import { Divider } from 'components/Divider';
import { Heading } from 'components/Heading';
import { Image } from 'components/Image';
import { resumeUrl } from 'components/Navbar/navData';
import { Section } from 'components/Section';
import { Text } from 'components/Text';
import { Transition } from 'components/Transition';
import { Fragment, useState } from 'react';
import { media } from 'utils/style';
import styles from './Profile.module.css';

const ProfileText = ({ visible, titleId }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} id={titleId}>
      <DecoderText text="Hi there" start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I&apos;m Joe Pope, a senior frontend and full-stack engineer with 10+ years of
      experience, including 7+ in enterprise. I have a background in web design. At Wells
      Fargo, I led frontend architecture for a three-engineer team. We modernized tools
      available to 20,000+ employees. In 2026, I built React Native features for Walmart
      store associates.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I work mainly in React, TypeScript and Node.js. I build design systems, accessible
      interfaces, automated tests and AI features. At Wells Fargo, I also interviewed
      users, designed prototypes and mentored two senior engineers in React.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I&apos;m an entrepreneur too. I founded Joe Pope Media to design and build websites
      for small businesses. I also build my own products, including Vanna, a paper trading
      terminal, and Social Circl, a local events app. Outside of work, I make YouTube
      videos, travel, camp, longboard and game.
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {visible => (
          <div className={styles.content}>
            <div className={styles.column}>
              <div className={styles.tag} aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
                <div className={styles.tagText} data-visible={visible}>
                  About Me
                </div>
              </div>
              <ProfileText visible={visible} titleId={titleId} />
              <div className={styles.socialLinks} data-visible={visible}>
                <Button
                  iconHoverShift
                  className={styles.socialButton}
                  href="https://www.youtube.com/@Joe_Pope"
                  target="_blank"
                  rel="noopener noreferrer"
                  iconEnd="arrowRight"
                >
                  YouTube
                </Button>
                <Button
                  iconHoverShift
                  className={styles.socialButton}
                  href="https://www.instagram.com/thejoepope/"
                  target="_blank"
                  rel="noopener noreferrer"
                  iconEnd="arrowRight"
                >
                  Instagram
                </Button>
                <Button
                  iconHoverShift
                  className={styles.socialButton}
                  href="https://github.com/CodingPope/"
                  target="_blank"
                  rel="noopener noreferrer"
                  iconEnd="arrowRight"
                >
                  GitHub
                </Button>
              </div>
              <Button
                secondary
                className={styles.button}
                data-visible={visible}
                href="/contact"
                icon="send"
              >
                Send me a message
              </Button>
            </div>
            <div className={styles.column}>
              <div className={styles.image}>
                <Image
                  reveal
                  delay={100}
                  placeholder={profileImgPlaceholder}
                  srcSet={[profileImg, profileImgLarge]}
                  sizes={`(max-width: ${media.mobile}px) 100vw, 480px`}
                  alt="Illustrated avatar of Joe Pope"
                />
                <svg
                  aria-hidden="true"
                  width="135"
                  height="765"
                  viewBox="0 0 135 765"
                  className={styles.svg}
                  data-visible={visible}
                >
                  <use href={`${profileKatakana}#katakana-profile`} />
                </svg>
              </div>
              <Button
                className={styles.resumeButton}
                data-visible={visible}
                href={resumeUrl}
              >
                View my resume
              </Button>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};

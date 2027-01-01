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
      I’m Joe Pope, a senior frontend and full-stack engineer with 7+ years of experience
      and a background in web design. At Wells Fargo, I led frontend architecture for a
      three-engineer team modernizing tools available to 20,000+ employees. Most recently,
      I shipped React Native features for Walmart store associates.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I work mainly in React, TypeScript and Node.js, with a focus on design systems,
      accessibility, testing and AI features that solve a real problem. I’m comfortable
      owning a product from the first user interview and prototype through to release, and
      I enjoy mentoring other engineers along the way.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I’m also an entrepreneur at heart. I founded Joe Pope Media to design and build
      websites for small businesses, and I’m always turning new ideas into products, from
      a trading terminal to a social events app. Outside of work, I make YouTube videos,
      travel, camp, longboard and game.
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

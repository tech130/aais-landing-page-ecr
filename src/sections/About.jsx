import { ArrowDownRight } from 'lucide-react';
import ResponsiveImage from '../components/common/ResponsiveImage';
import Reveal from '../components/common/Reveal';
import SectionTitle from '../components/ui/SectionTitle';
import { ABOUT } from '../data/about';
import { HIGHLIGHTS } from '../data/campus';
import { IMAGES } from '../data/campusImages';
import styles from './About.module.css';

function renderHighlightText(text) {
  return text.split(/(T\. Nagar)/g).map((part, index) =>
    part === 'T. Nagar' ? (
      <span key={index} className={styles.noWrap}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * Know AAIS: the welcome set as a prospectus opening, four campus highlights
 * as a numbered ledger, and the founder's story beside his framed portrait.
 */
export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionTitle
          id="about-title"
          index="01"
          kicker="Our school"
          title={
            <>
              Know <strong>AAIS</strong>
            </>
          }
          intro={ABOUT.paragraphs[0]}
        />

        <ol className={styles.ledger}>
          {HIGHLIGHTS.map(({ icon: Icon, title, text }, index) => (
            <Reveal as="li" key={title} delay={index * 80} className={styles.entry}>
              <p className={styles.entryTop}>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Icon aria-hidden="true" strokeWidth={1.5} />
              </p>
              <h3 className={styles.entryTitle}>{renderHighlightText(title)}</h3>
              <p>{renderHighlightText(text)}</p>
            </Reveal>
          ))}
        </ol>

        <p className={styles.bridge}>
          {ABOUT.paragraphs[1]}{' '}
          <a href="#voices" className={styles.bridgeLink}>
            Hear from our community
            <ArrowDownRight aria-hidden="true" />
          </a>
        </p>

        <Reveal as="article" className={styles.founder}>
          <div className={styles.plaque}>
            <div className={styles.founderArtwork}>
              <ResponsiveImage image={IMAGES.founder} />
              <div className={styles.founderQuote}>
                <p lang="sa" className={styles.quoteSanskrit}>
                  विद्या ददाति विनयं विनयाद् याति पात्रताम् ।<br />
                  पात्रत्वात् धनम् आप्नोति धनाद् धर्मं ततः सुखम् ॥
                </p>
                <p lang="en" className={styles.quoteTranslation}>
                  knowledge gives humility; humility brings worthiness; worthiness earns wealth; wealth enables righteous deeds (dharma); and from that comes happiness.
                </p>
              </div>
            </div>
          </div>
          <div className={styles.founderBody}>
            <p className={styles.founderEyebrow}>Our Founder</p>
            <h3 className={styles.founderTitle}>{ABOUT.founder.heading.split(/(Sri R\. Subramanian)/g).map((part, index) => part === 'Sri R. Subramanian' ? <span key={index} className={styles.noWrap}>{part}</span> : part)}</h3>
            {ABOUT.founder.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>
                {paragraph.split(/(Sri\. R\. Subramanian|R\. Subramanian and Company)/g).map((part, index) =>
                  (part === 'Sri. R. Subramanian' || part === 'R. Subramanian and Company') ? <span key={index} className={styles.noWrap}>{part}</span> : part,
                )}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

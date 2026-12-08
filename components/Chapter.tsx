import React from 'react';
import { Link } from 'react-router-dom';
import { Clip } from './Media';
import { HeroFilms } from './HeroFilms';
import { Arrow } from './Icons';

/*
 * A film chapter, as a layer of the home page's story (see Story.tsx). Driven by CSS variables:
 *   --a   it fades in where it stands: a framed film beside its title
 *   --d   the frame opens to the full screen; the title turns white over the film
 *   --m   the link to the project (and the button, if any) appears
 */

interface ChapterProps {
  films: string[];
  /** Seconds to start a film at (and return to when it loops), by film. */
  starts?: Record<string, number>;
  kicker: string;
  title: string;
  label: string;
  link?: { to: string; text: string };
  /** A button beside the link (the last chapter leads on to all projects). */
  cta?: { to: string; text: string };
}

export const Chapter: React.FC<ChapterProps> = ({ films, starts, kicker, title, label, link, cta }) => (
  <div className="chapter__pin" role="group" aria-label={label}>
    <div className="chapter__media">
      {films.length > 1
        ? <HeroFilms films={films} starts={starts} label={label} pauseLabel="" playLabel="" slideLabel="" inline />
        : <Clip video={films[0]} label={label} start={starts?.[films[0]]} className="chapter__video" fade />}
      <div className="chapter__shade" aria-hidden="true" />
    </div>
    <div className="chapter__text">
      <span className="label chapter__kicker">{kicker}</span>
      <h2 className="display chapter__title" dangerouslySetInnerHTML={{ __html: title }} />
      {(link || cta) && (
        <div className="chapter__actions">
          {cta && <Link className="btn btn--light" to={cta.to}>{cta.text}<Arrow className="btn__arrow" /></Link>}
          {link && <Link className="link chapter__link" to={link.to}>{link.text} <Arrow /></Link>}
        </div>
      )}
    </div>
  </div>
);

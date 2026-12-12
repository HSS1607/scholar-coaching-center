import { Atom, Calculator, GraduationCap, Lightbulb, Sparkles } from 'lucide-react';

export default function HeroArtwork() {
  return (
    <div className="learning-board" aria-label="Illustration of the subjects taught at Scholar Coaching Center">
      <div className="learning-board__top">
        <span className="eyebrow eyebrow--light">YOUR LEARNING TOOLKIT</span>
        <span className="sparkle-tile"><Sparkles size={19} /></span>
      </div>
      <div className="learning-board__feature">
        <span className="icon-tile icon-tile--feature"><Atom size={27} /></span>
        <span>
          <strong>Think. Explore. Understand.</strong>
          <small>Learning starts with a good question.</small>
        </span>
      </div>
      <div className="learning-board__grid">
        <div className="subject-tile subject-tile--blue">
          <GraduationCap size={23} />
          <strong>School learning</strong>
          <small>All subjects · Classes 1–10</small>
        </div>
        <div className="subject-tile subject-tile--coral">
          <Atom size={23} />
          <strong>Science & Maths</strong>
          <small>Classes 9–12</small>
        </div>
        <div className="subject-tile subject-tile--yellow">
          <Calculator size={23} />
          <strong>Vedic Maths</strong>
          <small>Think in numbers</small>
        </div>
      </div>
      <div className="learning-board__note"><Lightbulb size={15} /> Curiosity makes learning brighter.</div>
    </div>
  );
}

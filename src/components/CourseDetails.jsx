
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap
} from 'lucide-react';

export default function CourseDetails({
  course,
  onBack,
  onEnquire
}) {
  const Icon = course.icon || GraduationCap;
  const details = course.details || {};

  return (
    <section className={`course-detail course-detail--${course.tone || 'blue'}`}>

      <div className="container course-detail__container">

        <div className="course-detail__topbar">

          <button
            className="course-detail__back"
            type="button"
            onClick={onBack}
          >
            <ArrowLeft size={17} />
            All courses
          </button>

          <button
            className="button button--primary"
            type="button"
            onClick={onEnquire}
          >
            Enquire now <ArrowRight size={16} />
          </button>

        </div>

        {/* Course introduction */}

        <header className="course-detail__hero">

          <div className="course-detail__intro">

            <p className="eyebrow">
              {course.label}
            </p>

            <h1>{course.title}</h1>

            <p>
              {details.intro || course.description}
            </p>

          </div>

          <div className="course-detail__icon">
            <Icon size={62} strokeWidth={1.5} />
          </div>

        </header>

        <div className="course-detail__grid">

          {/* Target students */}

          <article className="course-detail__panel course-detail__panel--audience">

            <span className="course-detail__panel-kicker">
              WHO IT'S FOR
            </span>

            <h2>
              Is this learning path right for you?
            </h2>

            <p>
              {details.suitableFor || course.description}
            </p>

          </article>

          {/* Learning focus */}

          <article className="course-detail__panel">

            <span className="course-detail__panel-kicker">
              LEARNING FOCUS
            </span>

            <h2>What students can work on</h2>

            <ul className="course-detail__list">

              {(details.focusAreas || []).map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} />
                  <span>{item}</span>
                </li>
              ))}

            </ul>

          </article>

          {/* Learning process */}

          <article className="course-detail__panel course-detail__panel--steps">

            <span className="course-detail__panel-kicker">
              OUR LEARNING APPROACH
            </span>

            <h2>Learning, one step at a time</h2>

            <ol className="course-detail__steps">

              {(details.learningSteps || []).map((item, index) => (
                <li key={item}>

                  <span className="course-detail__step-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span>{item}</span>

                </li>
              ))}

            </ol>

          </article>

        </div>

        {details.note && (
          <p className="course-detail__note">
            {details.note}
          </p>
        )}

        {/* Final enquiry CTA */}

        <div className="course-detail__cta">

          <div>

            <p className="eyebrow eyebrow--light">
              READY TO TAKE THE NEXT STEP?
            </p>

            <h2>
              Let's talk about {course.title}.
            </h2>

            <p>
              Share the student's class and learning needs.
              The team can help you understand the next steps.
            </p>

          </div>

          <button
            className="button button--primary"
            type="button"
            onClick={onEnquire}
          >
            Enquire about this course
            <ArrowRight size={16} />
          </button>

        </div>

      </div>

    </section>
  );
}


import { ArrowUpRight } from 'lucide-react';

export default function CourseCard({ course }) {
  const Icon = course.icon;

  return (
    <article className={`course-card course-card--${course.tone}`}>

      <a
        className="course-card__details-link"
        href={`#/courses/${course.id}`}
        aria-label={`View details about ${course.title}`}
      >
        <span className="course-card__icon">
          <Icon size={27} strokeWidth={1.9} />
        </span>

        <span className="course-card__label">
          {course.label}
        </span>

        <span className="course-card__title">
          {course.title}
        </span>

        <span className="course-card__description">
          {course.description}
        </span>

        <span className="course-card__details-prompt">
          Explore course details
          <ArrowUpRight size={16} />
        </span>
      </a>

      {/* <a className="text-link" href="#contact">
        Enquire about this course
        <ArrowUpRight size={16} />
      </a> */}

    </article>
  );
}

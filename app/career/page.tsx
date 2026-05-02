import Link from "next/link";

const leadOpenings = [
  {
    title: "Concrete Lead / Framer / Finisher",
    openings: "2 Openings",
    pay: "$34/hr",
    type: "1099, paid by the job",
    experience: "5+ years required",
  },
];

const laborOpenings = [
  {
    title: "Concrete Laborer",
    openings: "5 Openings",
    pay: "Pay based on experience",
    type: "1099, paid by the job",
    experience: "1+ year required",
  },
];

export default function CareerPage() {
  return (
    <main className="career-page">
      <section className="career-hero">
        <Link href="/" className="career-back reveal">
          Back to Home
        </Link>

        <p className="career-kicker reveal delay-1">Careers</p>

        <h1 className="career-title reveal delay-2">
          Join Texas Tailored Concrete.
        </h1>

        <p className="career-intro reveal delay-3">
          We are hiring experienced concrete workers who take pride in clean
          prep, strong execution, and quality finishes. These positions are
          currently 1099 and paid by the job.
        </p>
      </section>

      <section className="career-section">
        <div className="career-section-heading reveal">
          <p className="career-kicker">Open Positions</p>
          <h2>7 total openings available.</h2>
        </div>

        <div className="career-grid">
          {leadOpenings.map((job) => (
            <article className="career-card reveal delay-1" key={job.title}>
              <div className="career-card-top">
                <span>{job.openings}</span>
                <strong>{job.pay}</strong>
              </div>

              <h3>{job.title}</h3>

              <ul>
                <li>{job.type}</li>
                <li>{job.experience}</li>
                <li>Must speak English</li>
                <li>Must be dependable and job-ready</li>
              </ul>

              <h4>Job Description</h4>

              <p>
                We are looking for experienced concrete leads who can help run
                residential concrete jobs from layout through finish. This role
                is for someone who understands forming, grading, prep work,
                pouring, finishing, and keeping a job moving without constant
                supervision.
              </p>

              <p>
                You should be comfortable reading job details, setting forms,
                checking slope, managing laborers on site, and making sure the
                finished concrete looks clean and professional.
              </p>

              <h4>Responsibilities</h4>

              <ul>
                <li>Set forms for driveways, sidewalks, patios, and curbs</li>
                <li>Check grade, slope, layout, and job preparation</li>
                <li>Lead laborers during prep, pour, and cleanup</li>
                <li>Finish concrete cleanly and consistently</li>
                <li>Communicate job needs clearly</li>
                <li>Keep the site organized and safe</li>
              </ul>
            </article>
          ))}

          {laborOpenings.map((job) => (
            <article className="career-card reveal delay-2" key={job.title}>
              <div className="career-card-top">
                <span>{job.openings}</span>
                <strong>{job.pay}</strong>
              </div>

              <h3>{job.title}</h3>

              <ul>
                <li>{job.type}</li>
                <li>{job.experience}</li>
                <li>Must speak English</li>
                <li>Must be reliable and able to work hard</li>
              </ul>

              <h4>Job Description</h4>

              <p>
                We are hiring concrete laborers to support residential concrete
                jobs including driveway repair, curb repair, sidewalks, and
                patios. This role requires physical work, attention to detail,
                and the ability to follow direction from the lead finisher.
              </p>

              <p>
                You should have at least 1 year of concrete or construction
                experience and be comfortable helping with demo, prep, forming,
                carrying materials, cleanup, and assisting during pours.
              </p>

              <h4>Responsibilities</h4>

              <ul>
                <li>Assist with demo, digging, grading, and site prep</li>
                <li>Help set forms and move materials</li>
                <li>Support the crew during concrete pours</li>
                <li>Clean tools, equipment, and job sites</li>
                <li>Follow directions from the lead finisher</li>
                <li>Show up on time and ready to work</li>
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="career-apply reveal">
        <p className="career-kicker">Apply Now</p>
        <h2>Interested in working with us?</h2>
        <p>
          Call or text Texas Tailored Concrete with your name, experience, role
          you are applying for, and a few photos of past concrete work if
          available.
        </p>

        <a href="tel:+15125555555" className="career-button">
          Call or Text to Apply
        </a>
      </section>
    </main>
  );
}
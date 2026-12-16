import './AboutMe.css';

function AboutMe() {
    const specialties = [
        'System Architecture',
        'Software Design Patterns',
        'Database & API Engineering',
        'C# & .NET Enterprise Backend',
        'Cloud & Full-Stack Development'
    ];

    return (
        <section className="mystory" aria-label="About Relebohile Mochesane">
            <article className="about-main">
                <p className="about-kicker">About</p>
                <h2>In a nutshell</h2>
                <p>
                    I'm a software developer focused on designing and building practical digital solutions to address real-world problems.
                </p>
                <p>
                    My work spans frontend and backend development, with a growing focus on software architecture, clean code, and building reliable , scalable applications. I value continuous learning and refinement.
                    I believe a good software is built through deliberate thinking, sound engineering and a commitment to solve problems.
                </p>
            </article>

            <aside className="about-services" aria-label="Areas of expertise">
                <p className="about-kicker">Expertise</p>
                <h2>What I do</h2>
                <ul>
                    {specialties.map((specialty) => (
                        <li key={specialty}>{specialty}</li>
                    ))}
                </ul>
            </aside>
        </section>
    );
}

export default AboutMe;
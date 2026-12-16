import './Projects.css'

function Projects () {
    return(
        <>
        <section className="myProjects">
             <div className="MyWork">
                 <p className="section-kicker">Selected work</p>
                 <h2>What I've built</h2>
                 <p>Full-stack applications focused on reliable workflows and practical business outcomes.</p>
             </div>
            <section className="project-1">
                 <div className="project-1-text">
                      <h2>
                          <a
                              href="https://lmochesane.github.io/CInvoice/"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="View C-Invoice project"
                          >
                              C-Invoice
                          </a>
                      </h2>
                     <div className="projectDescription">
                          <p>A full-stack invoice and billing management web application built 100% in C# with a Blazor WebAssembly client and an ASP.NET Core Web API backend.
                             It showcases end-to-end client and invoice workflows, shared domain models, persistent storage with Entity Framework Core and SQLite, and automated deployment to GitHub Pages and Render.
                          </p>
                     </div>

                         <h3>Highlights from this project:</h3>
                         <p>- Sharing domain models and validation across client and API via CInvoice.Shared</p>
                         <p>- Implementing cross-origin cookie authentication and resilient HTTP error handling</p>
                         <p>- Automatic subpath builds, asset fingerprinting, and SPA fallbacks with GitHub Actions</p>
                         <h5>C# | .NET 10 | Blazor WebAssembly | ASP.NET Core Web API | EF Core | SQLite</h5>
                
                 </div>
            </section>


            <section className="project-2">

                 <div className="project-2-text">
                     <h2>
                         <a
                             href="https://lmochesane.github.io/SprintDesk/"
                             target="_blank"
                             rel="noopener noreferrer"
                             aria-label="View SprintDesk project"
                         >
                             SprintDesk
                         </a>
                     </h2>
                     <div className="projectDescription">
                          <p>A production-grade full-stack task management web application that features a React frontend,
                            hosted on GitHub Pages and an ASP.NET Core Web API powered by Entity Framework Core and SQLite on Render.
                          </p>
                     </div>

                         <h3>Highlights from this project:</h3>
                         <p>- Full-Stack ASP.NET Core & React Architecture</p>
                         <p>- Granular RBAC Security Scoping</p>
                         <p>- EF Core & SQLite Data Persistence</p>
                         <h5>React | Vite | ASP.NET Core Web API | EF Core | SQLite</h5>
                 </div>
             </section>
        </section>
        </>
    )
}


export default Projects

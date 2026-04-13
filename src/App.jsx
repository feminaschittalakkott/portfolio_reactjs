import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={isScrolled ? "black" : ""}>
        <div className="logo">
          <img src="/images/mylogo.png" alt="logo" />
        </div>

        <div className="d-flex justify-content-end">
          <button type="button" className="icon" onClick={toggleMenu}>
            <i className="fa fa-bars"></i>
          </button>
        </div>

        <ul className={`menu ${menuOpen ? "showing" : ""}`}>
          <li><a href="#" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
          <li><a href="#workhistory" onClick={closeMenu}>Work History</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul>
      </nav>

      <div className="parallax1">
        <div className="heading">Feminas</div>
        <div className="heading2">Web developer</div>
      </div>

      <section id="about">
        <h1>About</h1>
        <div className="row">
          <div className="col-sm-12 col-md-12">
            <p style={{ textAlign: "justify" }}>
              Dynamic and results-driven Full Stack Developer with over 3 years of hands-on experience in web development, 
WordPress customization, and RESTful API integration. Skilled in building scalable, responsive, and high-performance 
applications using PHP, ASP.NET MVC, Node.js, React.js, JavaScript, and HTML5/CSS3. Experienced in developing 
custom WordPress themes and plugins, optimizing websites for speed, SEO, and mobile responsiveness. Proficient in 
front-end and back-end development, database design, and API development within Agile and collaborative environments. 
Adept at delivering user-friendly, visually appealing, and business-focused web solutions that enhance efficiency and user 
engagement.
            </p>
          </div>
        </div>
      </section>

      <div className="parallax2" id="projects">
        <div className="heading-sm">Projects</div>
      </div>

      <section id="projectsec">
        <div className="row">
          <div className="col-sm-12 col-md-3">
            <div className="card w-100">
              <div className="img">
                <img src="/images/student.gif" className="card-img-top" alt="Student project" height="240" />
              </div>
              <div className="card-body">
                <h5 className="card-title">Student Management CRUD Application</h5>
                <p className="card-text p-2">Basic CRUD operations for student management</p>
              </div>
              <div className="d-flex justify-content-between p-2">
                <a
                  href="https://student-mgt-react-js-node-js-mongo-da7av4w68.vercel.app/"
                  className="text-decoration-none"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-solid fa-link"></i>
                </a>
                <a
                  href="https://github.com/feminaschittalakkott/Student-Mgt-ReactJS-NodeJS-MongoDB"
                  className="text-decoration-none"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-brands fa-github"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="col-sm-12 col-md-3">
            <div className="card w-100">
              <div className="img">
                <img src="/images/ecom.gif" className="card-img-top" alt="Furniture store" />
              </div>
              <div className="card-body">
                <h5 className="card-title">Furniture-store</h5>
                <p className="card-text">
                  E-store for selling and purchasing furnitures using technologies such
                  as HTML5, CSS3, Bootstrap, ASP.NET, C# and MS SQL as database
                </p>
              </div>
              <div className="d-flex justify-content-between p-2">
                <a href="" className="text-decoration-none" target="_blank" rel="noreferrer">
                  <i className="fa-solid fa-link"></i>
                </a>
                <a
                  href="https://github.com/feminaschittalakkott/Furniture_Store_ASP_Project"
                  className="text-decoration-none"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-brands fa-github"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="col-sm-12 col-md-3">
            <div className="card w-100">
              <div className="img">
                <img src="/images/mediaplay.gif" className="card-img-top" alt="Media player" />
              </div>
              <div className="card-body">
                <h5 className="card-title">Media Player</h5>
                <p className="card-text">
                  Youtube video upload platform using React JS, React Bootstrap,
                  JavaScript, CSS with JSON Server, performing CRUD Operations
                </p>
              </div>
              <div className="d-flex justify-content-between p-2">
                <a
                  href="https://media-player-react-coj3uliut-feminas-projects-4b487bc5.vercel.app/"
                  className="text-decoration-none"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-solid fa-link"></i>
                </a>
                <a
                  href="https://github.com/feminaschittalakkott/MediaPlayer_React"
                  className="text-decoration-none"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-brands fa-github"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="col-sm-12 col-md-3">
            <div className="card w-100">
              <div className="img">
                <img src="/images/trolley.gif" className="card-img-top" alt="E-cart" />
              </div>
              <div className="card-body">
                <h5 className="card-title">E-Cart</h5>
                <p className="card-text">
                  Simple E-Cart For all Product using React, React Redux, JavaScript,
                  React Botstrap, CSS
                </p>
              </div>
              <div className="d-flex justify-content-between p-2">
                <a
                  href="https://simple-e-cart-using-react-redux-concept.vercel.app/"
                  className="text-decoration-none"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-solid fa-link"></i>
                </a>
                <a
                  href="https://github.com/feminaschittalakkott/Simple_E_Cart_Using_React_Redux_Concept"
                  className="text-decoration-none"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-brands fa-github"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="parallax3">
        <div className="heading-sm-p3">
          Impressed with My Work?
          <a href="#contact" className="btn">GET IN TOUCH</a>
        </div>
      </div>

      <section className="techskills">
        <div className="row">
          <div className="col-md-12 col-sm-12">
            <h1>Technical Skills</h1>
          </div>
        </div>

        <div className="row mt-5 skill_div ms-3">
          <div className="col-md-2 col-sm-12"><img src="/images/html.png" alt="HTML5" /><p>HTML5</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/css.png" alt="CSS3" /><p>CSS3</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/boot.png" alt="Bootstrap" /><p>Bootstrap</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/js.png" alt="JavaScript" /><p>JavaScript</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/jqry.png" alt="JQuery" /><p>JQuery</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/ajax.png" alt="Ajax" /><p>Ajax</p></div>
        </div>

        <div className="row mt-5 skill_div ms-3">
          <div className="col-md-2 col-sm-12"><img src="/images/react.webp" alt="React Js" /><p>React Js</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/php.png" alt="PHP" /><p>PHP</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/laravel.png" alt="Laravel" /><p>Laravel</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/csharp.png" alt="C#" /><p>C#</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/aspdotnet.png" alt="Asp Dotnet" /><p>Asp Dotnet</p></div>
          <div className="col-md-2 col-sm-12"><img src="/images/mysql.png" alt="MySQL" /><p>MySQL</p></div>
        </div>

        <div className="row mt-5 skill_div ms-3">
          <div className="col-md-2 col-sm-12"><img src="/images/mssql.png" alt="MS SQL" /><p>MS SQL</p></div>
        </div>
      </section>

      <div className="parallax4" id="workhistory">
        <div className="heading-sm">Work History</div>
      </div>

      <section className="history">
        <div className="container">
          <div className="d-flex justify-content-center">
            <div className="row">
              <div className="col-sm-12 col-md-4 mb-3">
                <div className="card p-3 shadow" style={{ width: "20rem", height: "15rem" }}>
                  <h3>Shivas Infotech</h3>
                  <div className="card-body">
                    <h5 className="card-title">Web Developer</h5>
                    <p className="card-text">
                      Technologies Used: <b>HTML, CSS, Bootstrap, JavaScript, JQuery, Ajax, PHP, MySQL</b>
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-sm-12 col-md-4 mb-3">
                <div className="card p-3 shadow" style={{ width: "20rem", height: "15rem" }}>
                  <h3>Beshir Adi Consultancy</h3>
                  <div className="card-body">
                    <h5 className="card-title">Junior PHP Developer</h5>
                    <p className="card-text">
                      Technologies Used: <b>HTML5, CSS3, Bootstrap5, JavaScript, JQuery, Ajax, PHP, MySQL, GitHub</b>
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-sm-12 col-md-4">
                <div className="card p-3 shadow" style={{ width: "20rem", height: "18rem" }}>
                  <h3>MBG Corporate Services</h3>
                  <div className="card-body">
                    <h5 className="card-title">Web Developer</h5>
                    <p className="card-text">
                      Technologies Used: <b>WordPress, HTML5, CSS3, Bootstrap5, JavaScript, JQuery, Ajax, PHP, MySQL, GitHub, </b>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact bg-dark" id="contact">
        <div className="row">
          <div className="col-sm-12 col-md-4">
            <ul style={{ listStyle: "none" }}>
              <a href="#"><li>Home</li></a>
              <a href="#about"><li>About</li></a>
              <a href="#projects"><li>Projects</li></a>
              <a href="#workhistory"><li>History</li></a>
            </ul>
          </div>

          <div className="col-sm-12 col-md-4">
            <p><i className="fa-solid fa-envelope"></i> feminasc442@gmail.com</p>
            <p><i className="fa-solid fa-mobile-screen-button"></i> +971 504370764</p>
            <p><i className="fa-brands fa-whatsapp"></i> +971 504370764</p>
          </div>

          <div className="col-sm-12 col-md-4 d-flex">
            <p>
              <a
                href="https://www.linkedin.com/in/feminas/"
                className="text-white me-3"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </p>
            <p>
              <a
                href="https://github.com/feminaschittalakkott"
                className="text-white"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fa-brands fa-github"></i>
              </a>
            </p>
          </div>
        </div>
      </section>

      <div className="parallax6"></div>
    </>
  );
}

export default App;

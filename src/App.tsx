import "./App.css";

const App = () => {
  return (
    <div className="container">
      <header>
        <h1>Dr. Alexis Paton</h1>
        <nav>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Writing</li>
            <li>Research</li>
            <li className="submenu">
              Media &rsaquo;
              <ul className="submenu-items">
                <li>Press</li>
                <li>Podcast</li>
                <li>Broadcast</li>
                <li>Video</li>
                <li>Bio</li>
              </ul>
            </li>
            <li>Contact</li>
          </ul>
        </nav>
      </header>
      <div className="hero">
        <div>
          <h2>Bioethicist • Sociologist • Author • Broadcaster</h2>
          <p>Exploring the ethics of everyday medicine.</p>
        </div>
      </div>
      <main>
        <div className="content">
          <img src="https://placehold.co/400x400" alt="Book Cover" />
          <div>
            <h3>BOOK TITLE</h3>
            <p>
              A clear, concise 2–3 sentence summary. What the book is about, why
              it matters.
            </p>
            <blockquote>
              An essential contribution to modern medical ethics. - The Guardian
            </blockquote>
            <div className="buttons">
              <button>Buy the Book</button>
              <button>Learn more</button>
            </div>
          </div>
        </div>
        <div className="content">
          <div>
            <h3>PODCAST TITLE</h3>
            <p>
              A short description of the show’s focus and themes (ethics,
              society, medicine).
            </p>
            <div className="podcast">
              Embedded Episode Player (Spotify / Apple / RSS)
            </div>
            <div className="buttons">
              <button>Listen Now</button>
              <button>Subscribe</button>
            </div>
          </div>
          <div className="right">
            <img src="https://placehold.co/400x400" alt="Book Cover" />
          </div>
        </div>
        <div className="wrapper">
          <div className="content">
            <h2>ABOUT Dr. ALEXIS PATON</h2>
          </div>
          <div className="content">
            <img src="https://placehold.co/400x400" alt="Book Cover" />
            <div className="about">
              <p>
                Dr. Alexis Paton is a bioethicist and sociologist whose work
                explores the ethical dimensions of everyday medicine. She is the
                author of [Book Title], a groundbreaking examination of [brief
                book topic]. Her research has been widely published in leading
                academic journals and has influenced national health policy.
              </p>
              <p>
                In addition to her academic work, Dr. Paton is a sought-after
                speaker and media commentator, known for her ability to
                communicate complex ethical issues to a broad audience. She
                hosts the popular podcast [Podcast Title], where she discusses
                contemporary ethical dilemmas in healthcare with experts and
                practitioners.
              </p>

              <div>University / institutional affiliations</div>
              <div className="right">
                <button>Learn more</button>
              </div>
            </div>
          </div>
        </div>
        <div className="content">
          <blockquote>
            Alexis is one of the most insightful voices in UK bioethics. -
            Colleague Name, Institution
          </blockquote>
          <blockquote>
            Her work fundamentally reshapes how we understand patient
            experience. - Colleague Name
          </blockquote>
        </div>
        <div className="content">
          <h2>RECENT POSTS</h2>
        </div>
        <div className="content post">
          <div className="post-item">
            <img src="https://placehold.co/200x200" alt="Project 1" />
            <div>
              <h3>Post title</h3>
              <p className="podcast">
                Utenim ad minim veniam, quis nostrud exercitation ullamco
                laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
                dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur.
              </p>
              <button className="learn-button">Read More</button>
            </div>
          </div>
          <div className="post-item">
            <img src="https://placehold.co/200x200" alt="Project 1" />
            <div>
              <h3>Post title</h3>
              <p className="podcast">
                Utenim ad minim veniam, quis nostrud exercitation ullamco
                laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
                dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur.
              </p>
              <button className="learn-button">Read More</button>
            </div>
          </div>
        </div>
        <div className="content">
          <h2>CURRENT RESEARCH PROJECTS</h2>
        </div>
        <div className="content">
          <div className="research-item">
            <img src="https://placehold.co/350x350" alt="Project 1" />
            <h3>Project Title 1</h3>
            <p className="podcast">2–3 line summary of research goals.</p>
            <button className="learn-button">Learn More</button>
          </div>
          <div className="research-item">
            <img src="https://placehold.co/350x350" alt="Project 1" />
            <h3>Project Title 2</h3>
            <p className="podcast">2–3 line summary of research goals.</p>
            <button className="learn-button">Learn More</button>
          </div>
          <div className="research-item">
            <img src="https://placehold.co/350x350" alt="Project 1" />
            <h3>Project Title 3</h3>
            <p className="podcast">2–3 line summary of research goals.</p>
            <button className="learn-button">Learn More</button>
          </div>
        </div>
      </main>
      <footer>
        <div>Social icons (X, LinkedIn, Instagram)</div>
        <nav>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Writing</li>
            <li>Research</li>
            <li>Media &rsaquo;</li>
            <li>Contact</li>
          </ul>
        </nav>
      </footer>
    </div>
  );
};

export default App;

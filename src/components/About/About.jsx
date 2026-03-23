import './About.css';

function About() {
  return (
    <section className="about">
      <div className="about__container">
        <img 
          src="/src/images/author-photo.jpg" 
          alt="Author portrait"
          className="about__photo"
        />
        <div className="about__content">
          <h2 className="about__title">About the author</h2>
          <p className="about__text">
            This project was created as part of the TripleTen Software Engineering program. 
            The application demonstrates modern React development practices, responsive design, 
            and integration with third-party APIs.
          </p>
          <p className="about__text">
            The News Explorer app allows users to search for recent news articles 
            and save them for later reading, providing a clean and intuitive interface 
            for news consumption.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;

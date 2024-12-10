
const About = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
          About Career Guide Pro
        </h1>
        <p className="text-xl text-gray-600">
          Empowering individuals to shape their future and make informed career choices.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6">
          Our Mission
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          At Career Guide Pro, we strive to provide comprehensive resources, expert guidance, and valuable insights to help you navigate your career path. Whether you're a student looking to choose the right major, a professional seeking career growth, or someone looking for a complete career change, we are here to guide you every step of the way.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6">
          Our Vision
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          We envision a world where individuals are empowered to make well-informed career decisions that align with their passions and strengths. Career Guide Pro aims to be the leading platform for career advice, offering expert content, career tools, and community support that helps individuals achieve their personal and professional goals.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6">
          Why Choose Us?
        </h2>
        <ul className="list-inside list-disc text-lg text-gray-700 leading-relaxed">
          <li>Expert career advice from professionals with years of experience.</li>
          <li>Personalized career assessments to help you make the right choice.</li>
          <li>Up-to-date resources to help you stay ahead in your field.</li>
          <li>Supportive community where you can connect with like-minded individuals.</li>
          <li>Easy-to-use tools and resources to help you track your progress.</li>
        </ul>
      </section>

      <section className="text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6">
          Join Us on Your Career Journey
        </h2>
        <p className="text-lg text-gray-700 mb-6">
          Ready to take control of your future? Explore our resources, connect with experts, and make informed decisions that will help you achieve your career aspirations.
        </p>
        <a
          href="/contact-us"
          className="bg-blue-500 text-white px-6 py-3 text-lg rounded-full hover:bg-blue-600 transition"
        >
          Get Started
        </a>
      </section>
    </div>
  );
};

export default About;

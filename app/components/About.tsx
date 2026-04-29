'use client';

import { Text, Badge, Card } from './theam';

const About = () => {
  const skills = [
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'TypeScript', level: 85 },
    { name: 'Next.js', level: 90 },
    { name: 'Python', level: 75 },
    { name: 'UI/UX Design', level: 80 },
    { name: 'Figma', level: 85 }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div id="about-header" className="text-center mb-20">
          <Text
            variant="h1"
            size="4xl"
            weight="extrabold"
            fontFamily="rajdhani"
            color="black"
            align="center"
            className="mb-4"
          >
            About Me
          </Text>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full mb-4"></div>
          <Text
            variant="body"
            size="lg"
            fontFamily="poppins"
            color="gray"
            align="center"
            className="max-w-2xl mx-auto"
          >
            Crafting Digital Experiences with Passion and Precision
          </Text>
        </div>

        {/* Image and Content Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left Column - Image */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative">
              <img 
                className="w-full h-[500px] object-contain object-center rounded-2xl shadow-2xl bg-gradient-to-br from-gray-50 to-white group-hover:scale-[1.02] transition-transform duration-500" 
                src="/images/Home/damo.png" 
                alt="Developer Profile" 
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <Text
              variant="h3"
              size="3xl"
              fontFamily="rajdhani"
              color="black"
              weight="bold"
              className="mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent"
            >
              Passionate Developer & Designer
            </Text>
            <Text
              variant="body"
              size="lg"
              fontFamily="poppins"
              color="gray"
              className="mb-6 leading-relaxed"
            >
              I'm a creative and detail-oriented developer with over 5 years of experience
              building web applications and digital experiences. I love turning complex
              problems into simple, beautiful, and intuitive solutions.
            </Text>
            <Text
              variant="body"
              size="lg"
              fontFamily="poppins"
              color="gray"
              className="mb-6 leading-relaxed"
            >
              When I'm not coding, you can find me exploring new technologies, contributing
              to open-source projects, or sharing knowledge with the developer community.
              I believe in continuous learning and staying up-to-date with the latest trends
              in web development.
            </Text>
            <div className="flex flex-wrap gap-4 mt-8">
              <Badge variant="emerald" size="lg" className="hover:scale-105 transition-transform cursor-pointer">
                2+ Years Experience
              </Badge>
              <Badge variant="cyanblue" size="lg" className="hover:scale-105 transition-transform cursor-pointer">
                20+ Projects
              </Badge>
              <Badge variant="elegant" size="lg" className="hover:scale-105 transition-transform cursor-pointer">
                Remote Work
              </Badge>
            </div>
          </div>
        </div>

        {/* Technical Skills Section - Full Width Below */}
        <div className="w-full">
          <div className="text-center mb-12">
            <Text
              variant="h3"
              size="3xl"
              fontFamily="rajdhani"
              color="black"
              weight="bold"
              className="mb-4"
            >
              Technical Skills
            </Text>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>
          <div id="technical-skills" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <Card 
                key={index} 
                variant="elevated" 
                hover="lift" 
                shadow="lg"
                className="group hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex justify-between items-center mb-4">
                  <Text variant="body" fontFamily="poppins" weight="semibold" color="black">
                    {skill.name}
                  </Text>
                  <Text variant="small" fontFamily="poppins" weight="bold" color="black" className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {skill.level}%
                  </Text>
                </div>
                <div className="w-full bg-gradient-to-r from-gray-100 to-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-3 rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import { Target, Eye, Heart, Users, Lightbulb, HandHeart } from 'lucide-react';

const AboutSection: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We approach every situation with empathy and understanding.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building stronger communities through collaborative efforts.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Finding creative solutions to complex social challenges.',
    },
    {
      icon: HandHeart,
      title: 'Service',
      description: 'Dedicated to serving those who need support most.',
    },
  ];

  const impactStats = [
    { number: '50,000+', label: 'People Helped', description: 'Direct beneficiaries of our programs' },
    { number: '120+', label: 'Communities', description: 'Active in rural and urban areas' },
    { number: '2,500+', label: 'Volunteers', description: 'Passionate changemakers worldwide' },
    { number: '15+', label: 'Years', description: 'Of dedicated service and impact' },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-emerald-600">HopeForward</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            For over 15 years, we've been dedicated to creating positive change in communities 
            around the world through education, healthcare, and sustainable development initiatives.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-6">
              <div className="bg-emerald-100 p-3 rounded-full mr-4">
                <Target className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              To empower underserved communities through sustainable programs in education, 
              healthcare, and economic development, creating lasting positive change that 
              breaks the cycle of poverty and builds hope for future generations.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <Eye className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              A world where every person has access to the resources, opportunities, and 
              support they need to thrive, regardless of their background or circumstances. 
              We envision communities that are self-sufficient, resilient, and full of hope.
            </p>
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Impact</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-emerald-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-xl font-semibold text-gray-900 mb-2">
                    {stat.label}
                  </div>
                  <div className="text-gray-600">
                    {stat.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-br from-emerald-500 to-blue-500 p-3 rounded-full">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  {value.title}
                </h4>
                <p className="text-gray-600 text-center leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
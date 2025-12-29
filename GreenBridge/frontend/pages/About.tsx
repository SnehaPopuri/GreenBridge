import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      bio: "Former agricultural consultant with 15 years of experience connecting farmers with markets."
    },
    {
      name: "Michael Chen",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      bio: "Logistics expert ensuring fresh produce reaches customers within 24 hours."
    },
    {
      name: "Emily Rodriguez",
      role: "Sustainability Director",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      bio: "Environmental scientist dedicated to promoting regenerative farming practices."
    },
    {
      name: "David Thompson",
      role: "Farmer Relations",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      bio: "Third-generation farmer building bridges between agriculture and technology."
    }
  ];

  const values = [
    {
      icon: "eco",
      title: "Sustainability",
      description: "We're committed to environmentally responsible farming that protects our planet for future generations."
    },
    {
      icon: "handshake",
      title: "Fair Trade",
      description: "Farmers receive fair compensation for their hard work, ensuring the sustainability of local agriculture."
    },
    {
      icon: "health_and_safety",
      title: "Quality & Safety",
      description: "Every product meets rigorous quality standards and food safety certifications."
    },
    {
      icon: "groups",
      title: "Community",
      description: "Building strong connections between farmers, customers, and communities for mutual prosperity."
    }
  ];

  const milestones = [
    { year: "2020", title: "GreenBridge Founded", description: "Started with 5 local farmers and 100 customers" },
    { year: "2021", title: "Rapid Growth", description: "Expanded to 50+ farmers serving 5,000+ families" },
    { year: "2022", title: "Certified Organic", description: "Achieved USDA Organic certification for the platform" },
    { year: "2023", title: "Regional Expansion", description: "Now serving 10 states with 200+ partner farmers" },
    { year: "2024", title: "Innovation Award", description: "Recognized for sustainable agriculture technology" }
  ];

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-green-500 to-emerald-600 text-text-main py-20 md:py-32">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6">About GreenBridge</h1>
          <p className="text-lg md:text-2xl text-text-main/90 max-w-3xl mx-auto font-medium">
            Connecting local farmers directly with communities, building a sustainable food system for everyone.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex mb-8 text-sm font-medium text-text-muted">
          <ol className="inline-flex items-center space-x-2">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><span className="text-gray-400">/</span></li>
            <li aria-current="page" className="text-text-main dark:text-white font-semibold">About Us</li>
          </ol>
        </nav>

        {/* Mission Section */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-main dark:text-white mb-6">Our Mission</h2>
              <p className="text-lg text-text-muted mb-4">
                At GreenBridge, we believe that fresh, healthy food should be accessible to everyone, while ensuring farmers receive fair compensation for their dedication and hard work.
              </p>
              <p className="text-lg text-text-muted mb-4">
                We're building a marketplace that eliminates middlemen, reduces food miles, and strengthens local economies. By connecting you directly with farmers, we're creating transparency in the food system and supporting sustainable agriculture.
              </p>
              <p className="text-lg text-text-muted">
                Every purchase you make through GreenBridge supports local farmers, reduces carbon emissions, and brings the freshest possible produce to your table.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&h=600&fit=crop"
                alt="Farm landscape"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-text-main p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-bold mb-1">200+</div>
                <div className="text-sm font-semibold">Partner Farmers</div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-main dark:text-white mb-4">Our Core Values</h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              These principles guide everything we do at GreenBridge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-8 text-center hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <span className="material-symbols-outlined text-4xl text-primary">{value.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-text-main dark:text-white mb-3">{value.title}</h3>
                <p className="text-sm text-text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Impact Stats */}
        <section className="mb-20 bg-gradient-to-r from-primary to-green-500 rounded-2xl p-12 text-text-main">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-lg text-text-main/90">Making a real difference in communities</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-black mb-2">$2.5M</div>
              <div className="text-sm font-semibold text-text-main/80">Paid to Farmers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black mb-2">50K+</div>
              <div className="text-sm font-semibold text-text-main/80">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black mb-2">1M+</div>
              <div className="text-sm font-semibold text-text-main/80">Products Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black mb-2">85%</div>
              <div className="text-sm font-semibold text-text-main/80">CO₂ Reduction</div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-main dark:text-white mb-4">Our Journey</h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              From a small local initiative to a regional movement
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6 inline-block">
                      <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-text-main dark:text-white mb-2">{milestone.title}</h3>
                      <p className="text-sm text-text-muted">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                      <span className="material-symbols-outlined text-text-main">check</span>
                    </div>
                  </div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-main dark:text-white mb-4">Meet Our Team</h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Passionate individuals working to revolutionize the food system
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark overflow-hidden hover:shadow-xl transition-all group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-text-main dark:text-white mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-sm text-text-muted">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark p-12 text-center">
          <h2 className="text-3xl font-bold text-text-main dark:text-white mb-4">
            Join the Movement
          </h2>
          <p className="text-lg text-text-muted mb-8 max-w-2xl mx-auto">
            Be part of the solution. Support local farmers, eat healthier, and help build a sustainable food system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop"
              className="px-8 py-4 bg-primary hover:bg-green-500 text-text-main font-bold rounded-lg transition-colors"
            >
              Start Shopping
            </Link>
            <Link
              to="/farmers"
              className="px-8 py-4 bg-white dark:bg-background-dark border-2 border-primary text-primary hover:bg-primary hover:text-text-main font-bold rounded-lg transition-colors"
            >
              Meet Our Farmers
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;

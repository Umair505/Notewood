import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CallToAction from '../components/CallToAction';
import QuotesMotivation from '../components/QuotesMotivation';

const Home = () => {
  return (
    <div className="min-h-screen bg-white font-inter">

      {/* Main Content Sections */}
      <main>
        <Hero />
        <QuotesMotivation />

        <Features />
        <CallToAction />
      </main>

    </div>
  );
};

export default Home;
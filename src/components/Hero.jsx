import bostanBanner from '../assets/bostan.webp';

const Hero = () => {
  return (
    <section className="relative text-white py-20 overflow-hidden">
      {/* Background Banner Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bostanBanner} 
          alt="Bostan Pizza Plus Banner" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-2xl">
          🍕 Bostan Pizza Plus
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white drop-shadow-lg font-semibold">
          Fresh Pizza & Fast Food in Jinnah Garden, Islamabad
        </p>
    
      </div>
    </section>
  );
};

export default Hero;

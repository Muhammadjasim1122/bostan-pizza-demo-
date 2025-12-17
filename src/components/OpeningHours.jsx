const OpeningHours = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Opening Hours</h2>
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-8 rounded-lg shadow-md">
            <div className="text-6xl mb-4">🕐</div>
            <p className="text-2xl font-semibold text-gray-800 mb-2">Open Daily</p>
            <p className="text-xl text-gray-600">Till 1:00 AM</p>
            <p className="text-gray-500 mt-4">Perfect for late-night cravings!</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpeningHours;


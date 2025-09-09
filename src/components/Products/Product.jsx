import React from 'react';

const Product = () => {
  return (
    <>
      <div className="container mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center">

          <div className="bg-white rounded-lg shadow-lg w-64">
            <img src="/peproni.png" alt="Havana Special Pizza" className="w-full rounded-lg" />
            <div className="text-center mt-4">
              <h2 className="text-xl font-bold">Havana special</h2>
              <p className="text-gray-600 italic">Small</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-lg font-semibold text-green-600">₹599</p>
                <button className="add-btn bg-yellow-500 text-white px-4 py-1 rounded-full transition-all duration-300 hover:bg-yellow-600">
                  ADD
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-4 w-64">
            <img src="/peproni.png" alt="Havana Special Pizza" className="w-full rounded-lg" />
            <div className="text-center mt-4">
              <h2 className="text-xl font-bold">Havana special</h2>
              <p className="text-gray-600 italic">Small</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-lg font-semibold text-green-600">₹599</p>
                <button className="add-btn bg-yellow-500 text-white px-4 py-1 rounded-full transition-all duration-300 hover:bg-yellow-600">
                  ADD
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-4 w-64">
            <img src="/peproni.png" alt="Havana Special Pizza" className="w-full rounded-lg" />
            <div className="text-center mt-4">
              <h2 className="text-xl font-bold">Havana special</h2>
              <p className="text-gray-600 italic">Small</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-lg font-semibold text-green-600">₹599</p>
                <button className="add-btn bg-yellow-500 text-white px-4 py-1 rounded-full transition-all duration-300 hover:bg-yellow-600">
                  ADD
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-4 w-64">
            <img src="/peproni.png" alt="Havana Special Pizza" className="w-full rounded-lg" />
            <div className="text-center mt-4">
              <h2 className="text-xl font-bold">Havana special</h2>
              <p className="text-gray-600 italic">Small</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-lg font-semibold text-green-600">₹599</p>
                <button className="add-btn bg-yellow-500 text-white px-4 py-1 rounded-full transition-all duration-300 hover:bg-yellow-600">
                  ADD
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Product;
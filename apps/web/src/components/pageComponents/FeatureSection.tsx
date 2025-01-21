import React from 'react'
import CircleFeature from '../ui/circlefeature';

const FeatureSection = () => {
    const feature = [
      {
        id: 1,
        name: "Buy a Car",
        image: "/car.png",
      },
      {
        id: 2,
        name: "Refinance Your Car",
        image: "/refinance.png",
      },
      {
        id: 3,
        name: "Have Question?",
        image: "/question.png",
      },
    ];
  return (
    <div>
         {/* Feature Section */}
      <div className="absolute w-full z-30  px-4 xl:px-0 left-0 flex items-end -bottom-4 md:-bottom-28 2xl:-bottom-6 justify-center">
        <div className="grid grid-cols-3 sm:gap-10 sm:px-10 lg:gap-28 bg-white lg:px-28 py-6 shadow-md z-10">
          {feature.map((item) => (
            <div key={item.id}>
              <CircleFeature name={item.name} image={item.image} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FeatureSection
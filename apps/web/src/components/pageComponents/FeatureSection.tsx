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
      <div className="absolute w-full h-full z-30  px-4 xl:px-0 left-0 flex items-end -bottom-[200px] md:-bottom-28 lg:-bottom-32 justify-center">
        <div className="flex items-center justify-between gap-28 bg-white px-28 py-6 shadow-md z-10">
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
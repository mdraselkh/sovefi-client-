import React from 'react'
import DashboardTotalCard from './components/DashboardTotalCard';

const Dashboard = () => {

    const totalCardData=[
        {
            id:1,
            title:"Total Views",
            value:"3.456K",
            icon:"/eyeIcon.png",
            direction:"/upDir.png",
            point:"0.43%",
        },
    ];

  return (
    <div className='p-5'>
        <h1 className='text-black text-xl font-semibold text-left'>Dashboard</h1>
        <div className='my-5 flex items-start gap-6 flex-wrap'>
            {totalCardData.map((item) => (
                <div key={item.id}>
                    <DashboardTotalCard title={item.title} value={item.value} icon={item.icon} direction={item.direction} point={item.point} />

                    </div>
            ))}

        </div>

    </div>
  )
}

export default Dashboard
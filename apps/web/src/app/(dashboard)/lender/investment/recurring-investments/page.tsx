'use client';
import Image from 'next/image';
import React from 'react';

const Page = () => {
  const data = [
    { id: 1, type: 'Investment', sentDate: '2025-01-01', name: 'John Doe', amount: 1000, recipients: 'Jane Doe', dueDate: '2025-02-01', status: 'Sent' },
    { id: 2, type: 'Savings', sentDate: '2025-01-10', name: 'Alice Smith', amount: 500, recipients: 'Bob Smith', dueDate: '2025-02-10', status: 'Paid' },
    { id: 3, type: 'Loan', sentDate: '2025-01-15', name: 'Charlie Brown', amount: 2000, recipients: 'Dave Brown', dueDate: '2025-02-15', status: 'Sent' },
    { id: 4, type: 'Payment', sentDate: '2025-01-20', name: 'Eve Johnson', amount: 750, recipients: 'Frank Johnson', dueDate: '2025-02-20', status: 'Paid' },
    { id: 5, type: 'Deposit', sentDate: '2025-01-25', name: 'Grace Lee', amount: 1500, recipients: 'Henry Lee', dueDate: '2025-02-25', status: 'Paid' },
    { id: 6, type: 'Investment', sentDate: '2025-01-30', name: 'Ivy Wilson', amount: 1800, recipients: 'Jack Wilson', dueDate: '2025-03-01', status: 'Draft' },
    { id: 7, type: 'Savings', sentDate: '2025-02-01', name: 'Kelly Davis', amount: 400, recipients: 'Liam Davis', dueDate: '2025-03-01', status: 'Sent' },
    { id: 8, type: 'Loan', sentDate: '2025-02-05', name: 'Mason Clark', amount: 1200, recipients: 'Nina Clark', dueDate: '2025-03-05', status: 'Paid' },
    { id: 9, type: 'Payment', sentDate: '2025-02-10', name: 'Oliver Hall', amount: 600, recipients: 'Paula Hall', dueDate: '2025-03-10', status: 'Sent' },
    { id: 10, type: 'Deposit', sentDate: '2025-02-15', name: 'Quinn Harris', amount: 1400, recipients: 'Ryan Harris', dueDate: '2025-03-15', status: 'Draft' },
  ];


  return (
    <div className="bg-white py-10 px-10 rounded-xl">
      <h1 className="text-black text-xl font-semibold text-left">
        Recurring Investments
      </h1>
      <div className='flex items-end w-full justify-end'>
        <div className='flex items-center justify-between gap-3'>
            <div className='flex items-start gap-3 px-2 py-2 border rounded-md'>
                <Image src='/search.png' alt='icon' width={20} height={20} />
                <input
                id='search'
                name='search'
                type='text'
                placeholder='Search'
                className='bg-transparent focus:outline-none'
                />

            </div>
            <div className='flex gap-3 px-2 py-2 border rounded-md'>
                <Image src='/filter.svg' alt='icon' width={20} height={20} />
                <button className='text-[#64748B]'>Filters</button>

            </div>
            <div className='flex gap-3 px-2 py-2 border rounded-md'>
                <Image src='/send.svg' alt='icon' width={20} height={20} />
                <button className='text-[#64748B]'>Send a Bill</button>

            </div>

        </div>

      </div>

      <div className="overflow-x-auto mt-10 border rounded-xl border-[#64748B]">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-100 shadow-md border-b border-gray-200 w-full text-[#64748B] text-lg">
              <th className="px-8 py-6 text-left">Type</th>
              <th className="px-8 py-6 text-left">Sent Date</th>
              <th className="px-8 py-6 text-left">Name</th>
              <th className="px-8 py-6 text-left">Amount</th>
              <th className="px-8 py-6 text-left">Recipients</th>
              <th className="px-8 py-6 text-left">Due Date</th>
              <th className="px-8 py-6 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="px-8 py-6">{item.type}</td>
                <td className="px-8 py-6">{item.sentDate}</td>
                <td className="px-8 py-6">{item.name}</td>
                <td className="px-8 py-6">${item.amount}</td>
                <td className="px-8 py-6">{item.recipients}</td>
                <td className="px-8 py-6">{item.dueDate}</td>
                <td className="px-8 py-6">
                  <span
                    className={`px-4 py-1 font-semibold rounded-r-full rounded-l-full ${
                      item.status === "Paid"
                        ? "bg-[#DBEFE2] text-[#26AF4A]"
                        : item.status === "Sent"
                          ? "bg-[#E5EBFD] text-[#162176]"
                          : item.status === "Rejected"
                            ? "bg-gray-50 text-black"
                            : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Page;

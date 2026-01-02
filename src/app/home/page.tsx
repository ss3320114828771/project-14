import React from 'react'

const page = () => {
  return (
    <div>
        <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/aaa.jpg" alt="" width="384" height="512"/><section className="bg-gray-50 p-10">
  <h2 className="text-2xl font-bold text-center mb-6">
    Rules & Regulations
  </h2>

  <ul className="max-w-xl mx-auto space-y-3 text-gray-700">
    <li className="bg-white p-3 rounded shadow">
      Students must arrive on time.
    </li>
    <li className="bg-white p-3 rounded shadow">
      Proper uniform is mandatory.
    </li>
    <li className="bg-white p-3 rounded shadow">
      Respect teachers and staff.
    </li>
    <li className="bg-white p-3 rounded shadow">
      Mobile phones are not allowed in class.
    </li>
    <li className="bg-white p-3 rounded shadow">
      Maintain discipline and cleanliness.
    </li>
  </ul>
</section>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        
        Rules and Regulations of an Institution – 
Rules and regulations are essential for maintaining discipline, order, and a positive learning environment in an institution. They guide students and staff to behave responsibly, respect each other, follow schedules, and protect institutional values. Proper rules help ensure fairness, safety, and smooth functioning of the institution.
        
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Sajid syed
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, 
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page
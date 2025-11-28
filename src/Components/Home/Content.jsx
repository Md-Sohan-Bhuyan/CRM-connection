import React from "react";
import { FaChartLine, FaUsers, FaClock, FaCogs } from "react-icons/fa";
import { motion } from "framer-motion";

const features = [
  {
    icon: <FaChartLine size={24} className="text-blue-600" />,
    title: "Real-time Analytics",
    description: "Track your sales and leads in real-time with powerful analytics dashboards.",
  },
  {
    icon: <FaUsers size={24} className="text-blue-600" />,
    title: "Team Collaboration",
    description: "Collaborate with your team effortlessly, assign tasks, and manage workflows.",
  },
  {
    icon: <FaClock size={24} className="text-blue-600" />,
    title: "Automated Reminders",
    description: "Set automated reminders and notifications to stay on top of every opportunity.",
  },
  {
    icon: <FaCogs size={24} className="text-blue-600" />,
    title: "Customizable Workflows",
    description: "Create workflows that fit your business processes and improve efficiency.",
  },
];

const Content = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6"
        >
          Why Choose CRM Pro?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-600 max-w-2xl mx-auto mb-12"
        >
          CRM Pro is designed to help businesses grow by providing an intuitive, feature-rich platform for sales, marketing, and customer management.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 mb-4 bg-blue-100 rounded-full mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Content;

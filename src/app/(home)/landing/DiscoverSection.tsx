"use client";

import React from "react";
import { motion } from "framer-motion";

import {
  MinimalCard,
  MinimalCardDescription,
  MinimalCardImage,
  MinimalCardTitle,
} from "@/components/ui/minimal-card";



const discoverCardData = [
  {
    imageSrc: "https://images.pexels.com/photos/5789953/pexels-photo-5789953.jpeg",
    // imageSrc: "/landing-icon-wand.png",
    title: "Search for Properties",
    description:
      "Browse through our extensive collection of rental properties in your desired location.",
  },
  {
    imageSrc: "https://images.pexels.com/photos/7415057/pexels-photo-7415057.jpeg",
    // imageSrc: "/landing-icon-calendar.png",
    title: "Book Your Rental",
    description:
      "Once you've found the perfect rental property, easily book it online with just a few clicks.",
  },
  {
    imageSrc: "https://images.pexels.com/photos/7579131/pexels-photo-7579131.jpeg",
    // imageSrc: "/landing-icon-heart.png",
    title: "Enjoy your New Home",
    description:
      "Move into your new rental property and start enjoying your dream home.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function DiscoverSection() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      variants={containerVariants}
      className="py-12 bg-background mb-16"
    >
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <motion.div variants={itemVariants} className="my-12 text-center">
          <h2 className="text-3xl font-semibold leading-tight text-gray-800 font-mono tracking-tighter">
            Ease Your Rental Search with Our Discover Feature
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Find your Dream Rental Property Today!
          </p>
          <p className="mt-2 text-gray-500 max-w-3xl mx-auto">
            Searching for your dream rental property has never been easier. With
            our user-friendly search feature, you can quickly find the perfect
            home that meets all your needs. Start your search today and discover
            your dream rental property!
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 xl:gap-16 text-center">
          {discoverCardData.map((card, index) => (
            <motion.div key={index} variants={itemVariants}>
              <DiscoverCard {...card} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}


interface DiscoverCardProps {
  imageSrc: string;
  title: string;
  description: string;
}
const DiscoverCard = ({ imageSrc, title, description }: DiscoverCardProps) => (
  <MinimalCard>
    <MinimalCardImage src={imageSrc} alt={title} />
    <MinimalCardTitle>{title}</MinimalCardTitle>
    <MinimalCardDescription>{description}</MinimalCardDescription>
  </MinimalCard>
);

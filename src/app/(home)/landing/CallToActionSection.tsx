"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CallToActionSection = () => {
  return (
    <div className="relative py-24">
      <Image
        src="https://images.pexels.com/photos/137572/pexels-photo-137572.jpeg"
        // src="/landing-call-to-action.jpg"
        alt="CozyCorner Search Section Background"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/50 bg-opacity-60"></div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-4xl xl:max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 py-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 md:mr-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-white font-bebas tracking-widest text-center md:text-left">
              Ready to find your perfect rental property?
            </h2>
          </div>
          <div>
            <p className="text-white mb-3 text-center md:text-left font-medium ">
              Start your search with CozyCorner today!
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <Button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="w-full h-12"
              >
                Search
              </Button>
              <Link
                href="/signup"
                className={cn(buttonVariants({ variant: "secondary", className: "w-full h-12" }))}
                scroll={false}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CallToActionSection;

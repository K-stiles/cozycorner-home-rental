"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { setFilters } from "@/state";
import { toast } from "sonner";

type SearchFormData = {
  location: string;
};

const HeroSection = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<SearchFormData>();

  const onSubmit = async (data: SearchFormData) => {
    try {
      const trimmedQuery = data.location.trim();
      if (!trimmedQuery) return;

      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          trimmedQuery
        )}.json?access_token=${
          process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN
        }&fuzzyMatch=true`
      );
      const responseData = await response.json();
      if (responseData.features && responseData.features.length > 0) {
        const [lng, lat] = responseData.features[0].center;
        dispatch(
          setFilters({
            location: trimmedQuery,
            coordinates: [lat, lng],
          })
        );
        const params = new URLSearchParams({
          location: trimmedQuery,
          lat: lat.toString(),
          lng: lng.toString(),
        });
        router.push(`/search?${params.toString()}`);
      } else {
        toast.error("Location not found. Please try a different search.");
      }
    } catch (error) {
      console.error("error search location:", error);
      toast.error("Failed to search location. Please try again.");
    }
  };

  return (
    <div id="hero" className="relative h-screen w-full">
      <Image
        src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg"
        alt="Cozy Corner Platform Hero Section"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center w-full px-6 sm:px-12 -mt-[15%]"
        >
          <div className="max-w-4xl xl:max-w-6xl mx-auto">
            <h1 className="text-5xl xl:text-6xl text-white mb-4 font-bebas tracking-wider font-extrabold">
              Find Your Perfect Rental with <span className="text-primary">CozyCorner</span>, the Ultimate Rental
              Platform
            </h1>
            <p className="text-xl text-white mb-8">
              Explore our wide range of rental properties tailored to fit your
              lifestyle and needs!
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="flex justify-center">
              <Input
                type="text"
                {...register("location", {
                  required: "Please enter a location",
                  minLength: { value: 2, message: "Location must be at least 2 characters" }
                })}
                placeholder="Search by city, neighborhood or address"
                className=" bg-background h-16  rounded-r-none pl-8 border-r-0 !text-lg"
              />
              <Button
                type="submit"
                className="h-16 w-1/5 rounded-l-none"
              >
                Search
              </Button>
            </form>
            {errors.location && (
              <p className="text-red-400 text-sm mt-2">{errors.location.message}</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;

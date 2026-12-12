import Entry from "@/components/home/Entry";
import Hero from "@/components/home/Hero";
import Statement from "@/components/home/Statement";
import Curated from "@/components/home/Curated";
import Objects from "@/components/home/Objects";
import ImageWall from "@/components/home/ImageWall";
import ArchiveIndex from "@/components/archive/ArchiveIndex";
import FeaturedObject from "@/components/home/FeaturedObject";
import MotionSection from "@/components/home/MotionSection";
import Categories from "@/components/home/Categories";
import About from "@/components/home/About";

import { indexRange, pickArchive, selections } from "@/data/archive";
import { site } from "@/data/site";

/**
 * The homepage is a sequence, not a stack of blocks: paper, image, statement,
 * selection, black, objects, density, register, object, motion, categories,
 * one sentence. Each screen is its own component; this file is only the order.
 */
export default function HomePage() {
  return (
    <>
      <Entry />
      <Hero />
      <Statement text={site.statement} />
      <Curated />
      <Objects />
      <ImageWall />
      <ArchiveIndex items={pickArchive(selections.index)} range={`${indexRange.from}—${indexRange.to}`} />
      <FeaturedObject />
      <MotionSection />
      <Categories />
      <About />
    </>
  );
}

"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import useDistributorGetData from "@/hooks/DistributorHooks/useDistributorGetData";
import Autoplay from "embla-carousel-autoplay";
import React from "react";
import { TruncatedDescription } from "@/components/TruncatedDescription";
import NoData from "../_DistComponents/nodata/NoData";

export function NewsPart() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false }) // Auto-scroll every 3 seconds
  );

  const { allData } = useDistributorGetData({
    URL: "admin_hub/master/announcement/",
    payload: { is_retailer: true },
  });
  return (
    <>
      <div className="border border-grayBorder w-full h-full lg:h-full p-2 my-3 lg:my-0 shadow-lg drop-shadow-lg">
        <div className="p-2 text-font16 font-semibold uppercase text-textColor">
          important Announcement
        </div>
        {allData.length > 0 ? (
          <Carousel
            opts={{
              align: "start",
            }}
            orientation="vertical"
            plugins={[plugin.current]}
            className="min-w-full max-w-xs "
          >
            <CarouselContent className="-mt-1 h-[400px]">
              {allData.map(
                (
                  item: { an_title: string; an_desc: string; an_link: string },
                  index: number
                ) => {
                  return (
                    <CarouselItem
                      key={index}
                      className="pt-1 basis-1/3 md:basis-1/4"
                    >
                      <div
                        className={`w-full border-b border-grayBorder shadow-md rounded-md p-2  group ${
                          item?.an_link ? "cursor-pointer" : ""
                        }`}
                        onClick={() => {
                          if (item?.an_link) {
                            window.open(item.an_link, "_blank");
                          } else {
                          }
                        }}
                      >
                        <p className="text-font16 font-semibold  py-[2px]">
                          {item.an_title}
                        </p>
                        <p
                          className="text-font14 font-normal text-textColor poppins dotted-list"
                          dangerouslySetInnerHTML={{
                            __html: TruncatedDescription(item.an_desc, 150),
                          }}
                        />
                      </div>
                    </CarouselItem>
                  );
                }
              )}
            </CarouselContent>
          </Carousel>
        ) : (
          <div className="flex justify-center items-center h-[400px]">
            <NoData />
          </div>
        )}
      </div>
    </>
  );
}

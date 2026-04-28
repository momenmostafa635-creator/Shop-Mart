import React from "react";
import { Card, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { getAllBrands } from "@/services/brands.services";
import { BrandI } from "@/interface/brands";

export default async function Brands() {
  const { data } = await getAllBrands();
  const brands: BrandI[] = data;
  console.log(data);

  return (
    <main>
      <div className="max-w-6xl mx-auto p-10">
        <div className="grid grid-cols-12 gap-5">
          {brands?.map((brand) => (
            <React.Fragment key={brand._id}>
              <div className="col-span-3">
                <Link href={`/brands/${brand._id}`}>
                <Card className="h-full p-4">
                    <Image
                      width={300}
                      height={300}
                      src={brand.image}
                      alt="brandImg"
                    />
                    <CardFooter className=" flex items-center justify-center gap-3">
                      <div className=" font-bold">{brand.name}</div>
                    </CardFooter>
                </Card>
                </Link>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </main>
  );
}

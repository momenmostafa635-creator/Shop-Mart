import React from "react";
import { Card, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { CategoryI } from "@/interface/categories";
import { getAllCategories } from "@/services/categories.services";

export default async function Categories() {
  const { data } = await getAllCategories();
  const categories: CategoryI[] = data;
  console.log(data);

  return (
    <main>
      <div className="max-w-6xl mx-auto p-10">
        <div className="grid grid-cols-12 gap-5">
          {categories?.map((category) => (
            <React.Fragment key={category._id}>
              <div className="col-span-3">
                <Card className="h-full ">
                  <Link href={`/brands/${category._id}`}>
                    <Image
                      width={300}
                      height={300}
                      src={category.image}
                      alt="brandImg"
                    />
                    <CardFooter className=" flex items-center justify-center gap-3">
                      <div className=" font-bold">{category.name}</div>
                    </CardFooter>
                  </Link>
                </Card>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </main>
  );
}

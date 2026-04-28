import { BrandI } from "@/interface/brands";
import { ProductI } from "@/interface/product";
import { getSpecificBrand } from "@/services/brands.services";
import { getAllProducts } from "@/services/products.services";
import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { Star } from "lucide-react";
import Link from "next/link";

import AddCartButton from "@/components/products/addToCartBtn";
import AddWishlistButton from "@/components/products/addToWishlistBtn";
import { CategoryI } from "@/interface/categories";

interface CategoryIdType {
  categoryId: string;
}

export default async function CategoryDetails({
  params,
}: {
  params: Promise<CategoryIdType>;
}) {
  const { categoryId } = await params;
  const  response  = await getSpecificBrand(categoryId);
  const category: CategoryI = response;

  const { data } = await getAllProducts();
  const products: ProductI[] = data;
  console.log(data);

  const filteredProducts = products.filter(
    (product) => product.category._id === categoryId,
  );

  return (
    <>
      <main>
        <div className="max-w-6xl mx-auto p-10">
          <div className="grid grid-cols-12 gap-5">
            {filteredProducts?.map((prod) => (
              <React.Fragment key={prod._id}>
                <div className="col-span-3">
                  <Card className="h-full">
                    <Link href={`/products/${prod._id}`}>
                      <Image
                        width={300}
                        height={300}
                        src={prod.imageCover}
                        alt="productImg"
                      />
                    </Link>
                    <CardHeader>
                      <CardDescription>{prod.brand.name}</CardDescription>
                      <CardTitle>{prod.title}</CardTitle>
                      <CardDescription>{prod.category.name}</CardDescription>
                    </CardHeader>
                    <CardContent className=" flex ">
                      {[0, 1, 2, 3, 4].map((star, index) => {
                        const filledStar =
                          star < Math.round(prod.ratingsAverage);
                        return (
                          <React.Fragment key={index}>
                            <Star
                              className={`size-6 ${filledStar ? "text-yellow-500 fill-yellow-500" : "text-gray-500 fill-gray-500"}`}
                            />
                          </React.Fragment>
                        );
                      })}{" "}
                      <p className="mx-1">{prod.ratingsAverage}</p>
                    </CardContent>
                    <CardContent>
                      <p className="font-medium">
                        Price: <strong>{prod.price}</strong> EGP
                      </p>
                    </CardContent>
                    <CardFooter className=" flex items-center gap-3 mb-3  ">
                      <span className="font-semibold">Add to :</span>
                      <AddCartButton prodId={prod._id} />
                      <AddWishlistButton prodId2={prod._id} />
                    </CardFooter>
                  </Card>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

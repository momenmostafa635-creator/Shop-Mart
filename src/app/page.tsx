import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center ">
        <div className="text-center max-w-2xl ">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Welcome to ShopMart
          </h1>

          <p className="text-muted-foreground text-lg mb-8">
            Discover the latest technology, fashion, and lifestyle products.
            Quality guaranteed with fast shipping and excellent customer
            service.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Button size="lg" className="p-6">
              Shop Now
            </Button>

            <Button
              size="lg"
              variant="outline"
              className=" hover:bg-black hover:text-white  border border-black p-6"
            >
              Browse Categories
            </Button>
          </div>
        </div>
      </main>
    </>
  );
}

import { useAppContext } from "@/context/AllContext";
import type { comm, commImg } from "@/types/appTypes";
import { AxiosError } from "axios";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loading from "../Loading";

const Community = () => {
  const [images, setImages] = useState<comm[] | []>([]);
  const [loading, setloading] = useState(true);
  const { chatAPI } = useAppContext();

  const fetchImagesFn = async () => {
    try {
      const { data } = await chatAPI.get<commImg>("/user/published");
      if (!data.error && data.images[0]) {
        setImages(data.images);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error.message);
      } else {
        console.log("an unknown error occured");
      }
    } finally {
      setloading(false);
    }
  };

  const fetchImages = useCallback(fetchImagesFn, [chatAPI]);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="p-4 pt-12 xl:px-20 w-full mx-auto h-full overflow-y-scroll flex flex-col items-center">
      <h2 className="text-lg font-semibold mb-6 text-accent-foreground">
        Community images
      </h2>
      <div className="w-full flex-1">
        {images.length > 0 ? (
          <div className="grid grid-cols-12 gap-4 flex-1">
            {images.map((image, index) => {
              return (
                <a
                  href={image.imageUrl}
                  key={index}
                  target="_blank"
                  className="col-span-6 lg:col-span-4 xl:col-span-3 lg:row-span-1 group relative block overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={image.imageUrl}
                    alt=""
                    className="w-full h-auto  object-cover group-hover:scale-105 transition-all duration-300 ease"
                  />
                  <p className="absolute bottom-0 right-0 text-sm bg-accent backdrop-blur-md px-4 py-1 rounded-tl-xl opacity-0 group-hover:opacity-100 transition duration-300">
                    Created by {image.userName}
                  </p>
                </a>
              );
            })}
          </div>
        ) : (
          <p className=" flex justify-center items-center">
            NO images published in the community
          </p>
        )}
      </div>
    </div>
  );
};

export default Community;

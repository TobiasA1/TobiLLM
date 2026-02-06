import { Code } from "lucide-react";
import { BsChatDots, BsImages } from "react-icons/bs";
import { FaImages } from "react-icons/fa";
import { MdMemory } from "react-icons/md";
import Globe from "./globe";

const features = [
  {
    icon: <BsChatDots className="h-6 w-6" />,
    title: "Natural Conversations",
    desc: "The model specializes on trying to be as human like as possible so you can have the most natural chats with it.",
  },
  {
    icon: <BsImages className="h-6 w-6" />,
    title: "Image Generation",
    desc: "This Chat Bot is perfectly capable of generating any image of your desire just from a text prompt,this is being achieved by utilizing HugginFaces AI models",
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: "Code Generation and suggestion",
    desc: "Very capable of teaching,writing and generating codes for you depending on your needs and this uses the latest google gemini 2.5 flash",
  },
  {
    icon: <FaImages className="h-6 w-6" />,
    title: "Full Access to Community images",
    desc: "If you Have an Account with us you will be priviledged to publish any of your generated images to the community where every user can see your artistry",
  },
  {
    icon: <MdMemory className="h-6 w-6" />,
    title: "Extensive Memory",
    desc: "Using The power of our DataBase you can have access to more than two consecutive weeks of chat with the Bot without Worry.",
  },
];
export default function Feature1() {
  return (
    <section className="relative py-14">
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <div className="relative mx-auto max-w-2xl sm:text-center">
          {/* TEXT DESCRIPTION */}
          <div className="relative z-10">
            <h3 className="mt-4 text-3xl font-normal tracking-tighter sm:text-4xl md:text-5xl">
              Features
            </h3>
            <p className="text-foreground/60 mt-3">
              Listed below are the key features of TobiLLM.
            </p>
          </div>
          <div
            className="absolute inset-0 mx-auto h-44 max-w-xs blur-[118px]"
            style={{
              background:
                "linear-gradient(152.92deg, rgba(192, 15, 102, 0.2) 4.54%, rgba(192, 11, 109, 0.26) 34.2%, rgba(192, 15, 102, 0.1) 77.55%)",
            }}
          ></div>
        </div>
        <hr className="bg-foreground/30 mx-auto mt-5 h-px w-1/2" />

        {/* FEATURES MAP */}
        <div className="relative mt-12">
          <section className="grid gap-8 grid-cols-12 grid-flow-dense">
            <Globe
              className={`col-span-12 md:col-span-6 transform-gpu rounded-xl border p-2 row-span-2`}
            />
            {features.map((item, idx) => (
              <div
                key={idx}
                className="transform-gpu space-y-3 rounded-xl border bg-transparent p-4 shadow-md backdrop-blur-sm backdrop-filter col-span-12 md:col-span-6 lg:col-span-3"
              >
                <span className="block text-primary w-fit transform-gpu rounded-full border p-4 shadow-md">
                  {item.icon}
                </span>
                <h4 className="font-geist text-lg font-bold tracking-tighter">
                  {item.title}
                </h4>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </section>
  );
}

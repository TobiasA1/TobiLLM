import Earth from "@/components/ui/globe";
type globe = {
  className?: string;
};
export default function Globe({ className }: globe) {
  return (
    <>
        <div className={`bg-background/50 flex flex-col items-center justify-center overflow-hidden relative z-10 ${className} `}>
          <h1 className="text-7xl font-semibold text-center p-4">
            Available Globaly
          </h1>

          <Earth
            baseColor={[0.05, 0.25, 0.6]}
            markerColor={[0, 0, 0]}
            glowColor={[0.0, 0.65, 1]}
          />
        </div>
    </>
  );
}

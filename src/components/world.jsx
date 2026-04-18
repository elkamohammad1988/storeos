import Globe from "react-globe.gl";

export default function World() {
  return (
    <div
      className="
        flex items-center justify-center
        w-full h-[300px] md:h-[650px]
      "
    >
      <div
        className="
          overflow-hidden
          w-full h-full
          bg-white/5
          border border-white/10 rounded-3xl
          backdrop-blur-xl
        "
      >
        <Globe
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
          backgroundColor="rgba(0,0,0,0)"
          enableZoom={false}
        />
      </div>
    </div>
  );
}

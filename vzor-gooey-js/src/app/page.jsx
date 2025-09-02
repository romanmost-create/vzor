import { GooeyText } from "../components/GooeyText";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <GooeyText
        texts={[
          "A creative collective of Visionaries",
          "who sense the Zeitgeist,",
          "craft Original ideas,",
          "and create Resonance within culture.",
        ]}
        morphTime={1}
        cooldownTime={0.5}
        className="w-full"
        textClassName="font-semibold"
      />
    </main>
  );
}

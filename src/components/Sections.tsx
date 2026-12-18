import { copy } from "@/content/pt";
import { Reveal } from "./Reveal";
import { OpenLeadButton } from "./OpenLeadButton";
import { Rings } from "./Rings";

export function Closing({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative overflow-hidden border-t border-edge py-36 md:py-52">
      <Rings
        count={16}
        seed={23}
        className="absolute left-1/2 top-1/2 aspect-square w-[140vw] -translate-x-1/2 -translate-y-1/2 opacity-45 md:w-[48rem]"
      />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[18ch] text-[clamp(1.5rem,3vw,2.8rem)]">{title}</h2>
          <p className="mx-auto mt-6 max-w-[40ch] text-sand-soft">{text}</p>
          <div className="mt-10">
            <OpenLeadButton>{copy.buttons.specialist}</OpenLeadButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

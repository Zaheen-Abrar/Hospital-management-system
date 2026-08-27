import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "../components/ui/Icon";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-surface">
      <section className="mx-auto flex max-w-[1200px] px-4 py-16 lg:items-center md:px-6 lg:flex">
        <div className="lg:w-1/2">
          <h1 className="mt-4 text-h1 font-extrabold text-t1 sm:text-[42px] sm:leading-[1.2]">
            Best caring, <br />
            <span className="text-primary">better doctors</span>
          </h1>
          <p className="mt-6 max-w-lg text-lead leading-body text-t2">
              Experience world-class healthcare with our expert medical team. We provide
              24/7 emergency services and skilled professionals for your family&#8217;s
              needs.
            </p>

          <div className="mt-10 flex gap-4">
            <Link
              href="/registration"
              className="inline-flex h-12 items-center justify-center rounded-pill bg-primary px-8 font-medium text-primary-fg transition-colors hover:bg-primary-hover"
            >
              Get started
            </Link>
            <Link
              href="/about"
              className="inline-flex h-12 items-center justify-center rounded-pill border-2 border-primary px-8 font-medium text-primary transition-colors hover:bg-primary-tint"
            >
              Learn more
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="relative hidden lg:block lg:w-1/2">
          <div className="absolute -z-10 right-10 top-10 h-72 w-72 rounded-full bg-primary-tint opacity-70 blur-3xl"></div>
          <Image
            src="/images/doctorpic.png"
            alt="Medical professional"
            width={400}
            height={400}
            className="drop-shadow-2xl"
          />
        </div>
      </section>

      {/* Specialty Cards Section */}
      <section className="bg-page py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-6">
          <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-2 lg:grid-cols-4">
            <SpecialtyCard title="Orthopedic" icon="bone" />
            <SpecialtyCard title="Dentistry" icon="tooth" />
            <SpecialtyCard title="Neurology" icon="brain" />
            <SpecialtyCard title="Cardiology" icon="heart" />
          </div>
        </div>
      </section>
    </div>
  );
}

function SpecialtyCard({ title, icon }: { title: string; icon: IconName }) {
  return (
    <div className="group cursor-pointer rounded-lg border border-border border-b-4 border-b-primary bg-surface p-8 transition-colors hover:bg-surface-sunken">
      <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-tint text-primary transition-transform group-hover:scale-110">
        <Icon name={icon} size={26} />
      </div>
      <h3 className="text-h3 font-bold text-t1">{title} Department</h3>
      <p className="mt-2 font-medium text-primary">Learn more</p>
    </div>
  );
}
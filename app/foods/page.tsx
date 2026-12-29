import type { Metadata } from "next";
import Image from "next/image";
import { CardSources } from "@/components/CardSources";
import { foods } from "@/lib/foods";

export const metadata: Metadata = {
  title: "Nutrient-rich foods | Daily Dose",
  description:
    "Everyday foods that are rich in vitamins, minerals and other nutrients, and what those nutrients do for you.",
};

export default function FoodsPage() {
  return (
    <main id="main" className="page-section foods" tabIndex={-1}>
      <h1>Foods</h1>
      <p>
        Many of the nutrients sold as supplements are already in everyday foods. Here are some good
        places to find them.
      </p>

      <ul className="card-grid">
        {foods.map(({ id, name, image, description, nutrients, benefits, sources }, index) => (
          <li key={id}>
            <article className="food-card" aria-labelledby={`${id}-name`}>
              <Image
                src={image.src}
                alt={image.alt}
                width={1200}
                height={675}
                loading={index < 4 ? "eager" : "lazy"}
              />
              <div className="food-card-copy">
                <h2 id={`${id}-name`}>{name}</h2>
                <p>{description}</p>
                <h3>Key nutrients</h3>
                <ul className="food-nutrients">
                  {nutrients.map((nutrient) => (
                    <li key={nutrient} className="pill-label">
                      {nutrient}
                    </li>
                  ))}
                </ul>
                <h3>Health benefits</h3>
                <ul className="food-benefits">
                  {benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                <CardSources sources={sources} />
              </div>
            </article>
          </li>
        ))}
      </ul>

      <p>
        <strong>Taking warfarin?</strong> The vitamin K in leafy greens such as spinach can affect how
        it works. Talk to your prescriber before changing how much you eat.
      </p>
    </main>
  );
}

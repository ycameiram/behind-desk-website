"use client";

import { LinkField } from "@/components/sections/careers/application/link-field";
import type { ApplicationFieldsProps } from "@/components/sections/careers/application/types";
import { controlClass, Field } from "@/components/ui/field";
import { careersApplication as text } from "@/content/careers";
import { cn } from "@/lib/utils";

const areaClass = cn(
  controlClass,
  "field-sizing-content max-h-[28rem] min-h-36 resize-y leading-[1.55]",
);

/** Step 2: skills and experience, then links to the résumé, portfolio and introduction. */
export function ExperienceStep({ idPrefix, register, errors }: ApplicationFieldsProps) {
  const id = (name: string) => `${idPrefix}-${name}`;
  return (
    <div className="flex flex-col gap-5.5">
      <Field
        id={id("experience")}
        label={text.experience.label}
        hint={text.experience.hint}
        error={errors.experience?.message}
      >
        {(a11y) => <textarea {...a11y} className={areaClass} {...register("experience")} />}
      </Field>
      <LinkField
        id={id("resumeUrl")}
        label={text.resumeUrl.label}
        hint={text.resumeUrl.hint}
        error={errors.resumeUrl?.message}
        registration={register("resumeUrl")}
      />
      <LinkField
        id={id("portfolioUrl")}
        label={text.portfolioUrl.label}
        hint={text.portfolioUrl.hint}
        optional={text.optional}
        error={errors.portfolioUrl?.message}
        registration={register("portfolioUrl")}
      />
      <LinkField
        id={id("introUrl")}
        label={text.introUrl.label}
        hint={text.introUrl.hint}
        error={errors.introUrl?.message}
        registration={register("introUrl")}
      />
    </div>
  );
}
